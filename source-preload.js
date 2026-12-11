(function () {
  'use strict';
  if (window.__xhhSourceHook) return;
  window.__xhhSourceHook = true;

  var electron = require('electron');
  var ipcRenderer = electron.ipcRenderer;

  try {
    electron.webFrame.insertCSS('html,body{background:#151515 !important;}');
  } catch (e) {}

  function apiKind(url) {
    var u = String(url || '');
    if (/\/bbs\/app\/feeds(?:[?#]|$)/.test(u)) return 'feed';
    if (/\/bbs\/app\/link\/tree(?:[?#]|$)/.test(u)) return 'tree';
    if (/\/account\/restore_login(?:[?#]|$)/.test(u)) return 'auth';
    if (/\/bbs\/app\/api\/general\/search\/v1(?:\/web)?(?:[?#]|$)/.test(u)) return 'search';
    if (/\/bbs\/app\/profile\/user\/profile(?:[?#]|$)/.test(u)) return 'profile';
    if (/\/bbs\/app\/profile\/events(?:[?#]|$)/.test(u)) return 'profileEvents';
    return '';
  }

  var recentEmit = {};
  function emit(kind, url, data) {
    if (!kind || !data || typeof data !== 'object') return;
    var key = kind + '|' + String(url || '');
    var now = Date.now();
    if (recentEmit[key] && now - recentEmit[key] < 120) return;
    recentEmit[key] = now;
    try {
      ipcRenderer.send('xhh:source-api', {
        kind: kind,
        url: String(url || ''),
        data: data,
      });
    } catch (e) {}
  }

  function readXhr(xhr) {
    try {
      if (xhr.responseType === 'json') return xhr.response;
      return JSON.parse(xhr.responseText);
    } catch (e) { return null; }
  }

  function hookFetch() {
    var orig = window.fetch;
    if (typeof orig !== 'function' || orig.__xhhFetchHook) return;
    var wrapped = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var p = orig.apply(this, arguments);
      var kind = apiKind(url);
      if (kind) {
        p.then(function (res) {
          try {
            res.clone().json().then(function (data) {
              emit(kind, url, data);
            }).catch(function () {});
          } catch (e) {}
        }).catch(function () {});
      }
      return p;
    };
    wrapped.__xhhFetchHook = true;
    window.fetch = wrapped;
  }

  function hookXhr() {
    var XHR = window.XMLHttpRequest;
    var proto = XHR && XHR.prototype;
    if (!proto || proto.send.__xhhSendHook) return;
    var origSend = proto.send;
    proto.send = function () {
      var xhr = this;
      xhr.addEventListener('load', function () {
        var url = xhr.responseURL || xhr.__xhhUrl || '';
        var kind = apiKind(url);
        if (!kind) return;
        var data = readXhr(xhr);
        if (data) emit(kind, url, data);
      });
      return origSend.apply(this, arguments);
    };
    proto.send.__xhhSendHook = true;
  }

  hookFetch();
  hookXhr();
  setInterval(function () { hookFetch(); hookXhr(); }, 800);

  function nudge() {
    try {
      var sc = document.querySelector('.hb-cpt__scroll-list.hb-bbs-home');
      if (sc && sc.scrollHeight > sc.clientHeight) {
        sc.scrollTop = sc.scrollHeight;
        sc.dispatchEvent(new Event('scroll', { bubbles: true }));
      }
      var se = document.scrollingElement || document.documentElement;
      if (se) {
        se.scrollTop = se.scrollHeight;
        se.dispatchEvent(new Event('scroll', { bubbles: true }));
      }
      var body = document.body;
      body.scrollTop = Math.max(0, body.scrollHeight - window.innerHeight);
      body.dispatchEvent(new Event('scroll', { bubbles: true }));
      window.dispatchEvent(new Event('scroll'));
    } catch (e) {}
  }

  function routerPush(path) {
    try {
      var appEl = document.getElementById('app');
      var app = appEl && appEl.__vue_app__;
      var router = app && app.config && app.config.globalProperties && app.config.globalProperties.$router;
      if (router && typeof router.push === 'function') {
        var ret = router.push(path);
        if (ret && typeof ret.catch === 'function') ret.catch(function () {});
        return true;
      }
    } catch (e) {}
    return false;
  }

  function goHome() {
    if (!routerPush('/app/bbs/home')) {
      location.href = 'https://www.xiaoheihe.cn/app/bbs/home';
    }
  }

  var searchToken = 0;
  function siteSearch(q) {
    q = String(q || '').trim();
    if (!q) { goHome(); return; }
    if (!/\/app\/search/.test(location.pathname)) {
      if (!routerPush('/app/search?q=' + encodeURIComponent(q))) {
        location.href = 'https://www.xiaoheihe.cn/app/search?q=' + encodeURIComponent(q);
      }
      return;
    }
    var input = document.querySelector('input.el-input__inner');
    var btn = document.querySelector('.search-input__action--search');
    if (!input || !btn) {
      routerPush('/app/search?q=' + encodeURIComponent(q));
      return;
    }
    var token = ++searchToken;
    input.focus();
    var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (desc && desc.set) desc.set.call(input, q);
    else input.value = q;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    setTimeout(function () {
      if (token !== searchToken) return;
      var now = document.querySelector('.search-input__action--search');
      if (now) now.click();
    }, 550);
  }

  ipcRenderer.on('xhh:source-search', function (ev, q) {
    siteSearch(q);
  });

  ipcRenderer.on('xhh:source-home', function () {
    searchToken++;
    goHome();
  });

  ipcRenderer.on('xhh:source-profile', function (ev, uid) {
    uid = String(uid || '');
    if (!uid) return;
    var path = '/app/user/profile/' + uid;
    if (!routerPush(path)) {
      location.href = 'https://www.xiaoheihe.cn' + path;
    }
  });

  ipcRenderer.on('xhh:source-scroll', function () {
    nudge();
    setTimeout(nudge, 350);
    setTimeout(nudge, 1100);
  });
})();
