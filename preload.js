(function () {
  'use strict';
  if (window.__xhhApiHook) return;
  window.__xhhApiHook = true;
  var store = window.__xhhApiData = window.__xhhApiData || { feed: [], tree: [], auth: [], sub: [], create: [], award: [], support: [], search: [], profile: [], profileEvents: [] };

  try {
    var electron = require('electron');
    if (electron.webFrame) {
      electron.webFrame.insertCSS(
        'html,body{background:#151515 !important;color-scheme:dark !important;}' +
        '#app{visibility:hidden !important;}'
      );
    }
    if (electron.ipcRenderer) {
      window.__xhhOpenLogin = function () {
        electron.ipcRenderer.send('xhh:open-login');
      };
      window.__xhhLoadMore = function () {
        electron.ipcRenderer.send('xhh:feed-more');
      };
      window.__xhhRefreshFeed = function () {
        electron.ipcRenderer.send('xhh:feed-refresh');
      };
      window.__xhhSearch = function (q) {
        electron.ipcRenderer.send('xhh:search', String(q || ''));
      };
      window.__xhhSearchReset = function () {
        electron.ipcRenderer.send('xhh:search-reset');
      };
      window.__xhhProfile = function (uid) {
        electron.ipcRenderer.send('xhh:profile', String(uid || ''));
      };
      electron.ipcRenderer.on('xhh:api', function (ev, payload) {
        if (!payload || !payload.kind || !payload.data) return;
        var bucket = store[payload.kind];
        if (bucket) {
          bucket.push({ url: String(payload.url || ''), data: payload.data, at: Date.now() });
          if (bucket.length > 30) bucket.shift();
        }
        try {
          window.dispatchEvent(new CustomEvent('xhh-api', {
            detail: { kind: payload.kind, url: String(payload.url || ''), data: payload.data },
          }));
        } catch (e) {}
      });
    }
  } catch (e) {}

  function apiKind(url) {
    var u = String(url || '');
    if (/\/bbs\/app\/feeds(?:[?#]|$)/.test(u)) return 'feed';
    if (/\/bbs\/app\/link\/tree(?:[?#]|$)/.test(u)) return 'tree';
    if (/\/account\/restore_login(?:[?#]|$)/.test(u)) return 'auth';
    if (/\/bbs\/app\/comment\/sub\/comments(?:[?#]|$)/.test(u)) return 'sub';
    if (/\/bbs\/app\/comment\/create(?:[?#]|$)/.test(u)) return 'create';
    if (/\/bbs\/app\/profile\/award\/link(?:[?#]|$)/.test(u)) return 'award';
    if (/\/bbs\/app\/comment\/support(?:[?#]|$)/.test(u)) return 'support';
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
    var bucket = store[kind];
    if (bucket) {
      bucket.push({ url: String(url || ''), data: data, at: now });
      if (bucket.length > 30) bucket.shift();
    }
    try {
      window.dispatchEvent(new CustomEvent('xhh-api', {
        detail: { kind: kind, url: String(url || ''), data: data },
      }));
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
})();
