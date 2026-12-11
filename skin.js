(function () {
  'use strict';
  if (window.__xhhFeishuApp) return;
  window.__xhhFeishuApp = true;

  var ICONS = {
    chat: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.7-.8L4 21l1.8-4.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18.5 15l.9 2.1L21.5 18l-2.1.9-.9 2.1-.9-2.1L15.5 18l2.1-.9z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3z"/></svg>',
    work: '<svg viewBox="0 0 24 24"><path d="M4 7h16v12H4z"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 12h16"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="8.5" r="2.5"/><path d="M16 13.5a5 5 0 0 1 5.5 5"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 5h11l-1.5 3L16 11H5"/></svg>',
    at: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
    tag: '<svg viewBox="0 0 24 24"><path d="M20 13l-7 7-9-9V4h7z"/><circle cx="8" cy="8" r="1.2"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    topic: '<svg viewBox="0 0 24 24"><path d="M10 3L8 21M16 3l-2 18M4 9h16M3 15h16"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z"/></svg>',
    clip: '<svg viewBox="0 0 24 24"><path d="M20 11l-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1.5-1.5"/></svg>',
    like: '<svg viewBox="0 0 24 24"><path d="M7 10v10H3V10z"/><path d="M7 10l4-7 1.5 1a3 3 0 0 1 1 3V9h4.5a2 2 0 0 1 2 2.3l-1.3 7A2.5 2.5 0 0 1 16.2 20H7"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 4v7h-7"/></svg>',
    collapse: '<svg viewBox="0 0 24 24"><path d="M4 6.5h16M4 17.5h16M4 12h5"/><path d="M17.5 8.5v7L13 12z" fill="currentColor" stroke="none"/></svg>',
    expand: '<svg viewBox="0 0 24 24"><path d="M8 6.5h12M8 12h12M8 17.5h12"/><path d="M3 8.5v7l4.5-3.5z" fill="currentColor" stroke="none"/></svg>',
    sliders: '<svg viewBox="0 0 24 24"><path d="M4 7h8M16 7h4M4 17h4M12 17h8"/><circle cx="14" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
  };

  var SHOW_IMAGES = false;
  var AVATAR_COLORS = ['#3370ff', '#f54a45', '#ff8800', '#34c724', '#7f3bf5', '#14c0ff',
    '#f01d94', '#de7802', '#0fbf8f', '#5c6fd6', '#e0557b', '#12b3a8'];
  var SURNAMES = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '蒋', '沈', '韩', '杨', '朱', '许', '何', '吕', '张', '孔'];
  var GIVEN = ['梦', '婷', '宇', '轩', '涵', '浩', '然', '欣', '怡', '嘉', '琪', '雨', '泽', '思', '远', '诗', '俊', '杰', '梓', '萱', '一', '诺', '清', '越'];

  var state = {
    feed: [],
    byId: {},
    post: null,
    comments: [],
    current: null,
    nav: '消息',
    needLogin: false,
    moreBusy: false,
    pullBusy: false,
    pullDelta: 0,
    pullTimer: 0,
    homeKey: '',
    postKey: '',
    emptyKey: '',
    loadingKey: '',
    captchaId: '',
    selKey: '',
    authed: false,
    authKnown: false,
    previewId: '',
    pendingNew: [],
    refreshing: false,
    searchIndex: 0,
    searchResults: [],
    searchQuery: '',
    siteSearch: { q: '', items: [], loading: false, error: '' },
    searchCache: {},
    searchTimer: 0,
    viewedIds: [],
    postLikeBusy: false,
    pendingPostLike: null,
    postLikeTimer: 0,
    commentLikeBusy: false,
    pendingCommentLike: null,
    commentLikeTimer: 0,
    commentBusy: false,
    commentTimer: 0,
    profileUid: '',
    profile: null,
    profilePosts: [],
    profileLastval: '',
    profileLoading: '',
    profileTimer: 0,
    profileKey: '',
    wasProfile: false,
    replyTarget: null,
    pendingComment: '',
    pendingPostId: '',
    composerPostId: '',
  };
  var observer = null;
  var lastPath = '';
  var loadingReplies = {};
  var VIEWED_MAX = 20;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function hashStr(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
  }

  function identityFor(key) {
    var h = hashStr(String(key || 'x'));
    return {
      color: AVATAR_COLORS[h % AVATAR_COLORS.length],
      name: SURNAMES[(h >>> 3) % SURNAMES.length] + GIVEN[(h >>> 9) % GIVEN.length],
    };
  }

  function avatarNode(identity, cls) {
    var node = el('span', cls, identity.name);
    node.style.background = identity.color;
    return node;
  }

  function plainText(value) {
    return String(value == null ? '' : value)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\[[a-z]+_[^\]]*\]/gi, '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{2,}/g, '\n')
      .trim();
  }

  function richText(value) {
    if (!value) return '';
    try {
      var blocks = JSON.parse(value);
      if (Array.isArray(blocks)) {
        return blocks.filter(function (b) { return b && b.type === 'text' && b.text; })
          .map(function (b) { return plainText(b.text); })
          .join('\n\n');
      }
    } catch (e) {}
    return plainText(value);
  }

  function richImageUrls(value) {
    var out = [];
    try {
      var blocks = JSON.parse(value);
      if (Array.isArray(blocks)) {
        blocks.forEach(function (b) {
          if (b && b.type === 'img' && b.text) out.push(String(b.text));
        });
      }
    } catch (e) {}
    return out;
  }

  function eyeIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>';
  }

  function buildHiddenImage(src, extraCls) {
    var wrap = el('div', 'fs-himg fs-himg-hidden' + (extraCls ? ' ' + extraCls : ''));
    var bar = el('div', 'fs-himg-bar');
    var blur = el('div', 'fs-himg-blur');
    blur.style.backgroundImage = 'url("' + String(src).replace(/"/g, '%22') + '")';
    bar.appendChild(blur);
    var showBtn = el('button', 'fs-himg-show', '点击此处展示隐藏图片');
    bar.appendChild(showBtn);
    var img = el('img', 'fs-himg-img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    var eye = el('button', 'fs-himg-eye');
    eye.innerHTML = eyeIcon();
    eye.title = '隐藏图片';
    eye.setAttribute('aria-label', '隐藏图片');
    wrap.appendChild(bar);
    wrap.appendChild(img);
    wrap.appendChild(eye);
    showBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      wrap.classList.remove('fs-himg-hidden');
    });
    eye.addEventListener('click', function (e) {
      e.stopPropagation();
      wrap.classList.add('fs-himg-hidden');
    });
    return wrap;
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function fmtTime(ts) {
    var n = Number(ts) || 0;
    if (!n) return '';
    var d = new Date(n * 1000);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var diff = Math.round((today - day) / 86400000);
    if (diff === 0) return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    if (diff === 1) return '昨天';
    if (diff > 1 && diff < 7) return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()];
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function unreadFor(id) {
    var h = hashStr('unread|' + id);
    return h % 10 < 4 ? 0 : (h % 68) + 1;
  }

  function normalizeLink(link) {
    var id = String(link.linkid || '');
    if (!id) return null;
    var desc = plainText(link.description || '');
    var title = plainText(link.title || '') || desc.slice(0, 40) || '未命名内容';
    var topic = (link.topics && link.topics[0] && link.topics[0].name) || '';
    var identity = identityFor('link|' + id);
    var href = '/app/bbs/link/' + id;
    return {
      id: id,
      href: href,
      title: title,
      preview: desc || title,
      topic: topic,
      img: (link.imgs && link.imgs[0]) || '',
      authorName: plainText((link.user && link.user.username) || ''),
      uid: String(link.userid || (link.user && link.user.userid) || ''),
      comments: Number(link.comment_num || 0),
      created: Number(link.create_at || 0),
      time: fmtTime(link.create_at),
      unread: unreadFor(id),
      name: identity.name,
      color: identity.color,
    };
  }

  function normalizeComment(item, isMain) {
    var uid = String(item.userid || (item.user && item.user.userid) || '');
    var identity = identityFor('user|' + uid);
    return {
      id: String(item.commentid || ''),
      uid: uid,
      text: plainText(item.text || ''),
      time: fmtTime(item.create_at),
      ip: plainText(item.ip_location || ''),
      up: Number(item.up || 0),
      author: !!item.is_link_owner,
      floor: Number(item.floor_num || 0),
      childNum: Number(item.child_num || 0),
      hasMore: !!item.has_more,
      liked: Number(item.is_support) === 1,
      isMain: !!isMain,
      name: identity.name,
      color: identity.color,
    };
  }

  function ingestFeed(json) {
    var links = json && json.result && json.result.links;
    if (!links || !links.length) return;
    var incoming = [];
    links.forEach(function (raw) {
      var item = normalizeLink(raw);
      if (item) incoming.push(item);
    });
    if (state.pullBusy) {
      finishPullRefresh(incoming);
      return;
    }
    if (state.refreshing) {
      state.refreshing = false;
      var fresh = incoming.filter(function (item) {
        return !state.byId[item.id] && !state.pendingNew.some(function (x) { return x.id === item.id; });
      });
      fresh.forEach(function (item) { state.byId[item.id] = item; });
      if (fresh.length) {
        state.pendingNew = fresh.concat(state.pendingNew);
        showNewPill();
        toast('发现 ' + fresh.length + ' 条新内容');
      } else {
        toast('已是最新');
        if (!state.pendingNew.length) hideNewPill();
      }
      return;
    }
    var added = 0;
    incoming.forEach(function (item) {
      if (!item || state.byId[item.id]) return;
      state.byId[item.id] = item;
      state.feed.push(item);
      added++;
    });
    if (!added) return;
    saveFeedCache();
    ensureList();
    addFeedRows();
    renderFavorites();
    updateNavCounts();
    if (!state.current && state.feed.length) {
      state.current = state.feed[0];
      if (state.nav === '消息') renderHomeChat(state.current, true);
    }
    if (state.nav === '消息' && location.pathname.indexOf('/app/bbs/link/') < 0) {
      renderHomeChat(state.current || state.feed[0], true);
    }
    updateSelected();
  }

  function saveFeedCache() {
    try { sessionStorage.setItem('fs-feed-v2', JSON.stringify(state.feed)); } catch (e) {}
  }

  function loadFeedCache() {
    try {
      var raw = sessionStorage.getItem('fs-feed-v2');
      if (!raw) return;
      JSON.parse(raw).forEach(function (item) {
        if (!item || !item.id || state.byId[item.id]) return;
        if (!item.href || item.href.indexOf('/web/share') >= 0) item.href = '/app/bbs/link/' + item.id;
        if (item.created) item.time = fmtTime(item.created);
        state.byId[item.id] = item;
        state.feed.push(item);
      });
    } catch (e) {}
  }

  function currentPostId() {
    var m = location.pathname.match(/\/app\/bbs\/link\/(\d+)/);
    return m ? m[1] : '';
  }

  function ingestTree(json) {
    var status = String((json && json.status) || '');
    if (/captcha/i.test(status)) {
      if (currentPostId()) renderCaptcha();
      return;
    }
    var r = json && json.result;
    if (!r || !r.link) return;
    var link = r.link;
    var id = String(link.linkid || '');
    if (!id) return;
    var cached = state.byId[id] || {};
    var topic = (link.topics && link.topics[0] && link.topics[0].name) || '';
    var identity = identityFor('post|' + id);
    var images = [];
    var seenImg = {};
    function addImg(u) {
      u = String(u || '');
      if (!/^https?:\/\//.test(u) || seenImg[u]) return;
      seenImg[u] = 1;
      images.push(u);
    }
    richImageUrls(link.text).forEach(addImg);
    (Array.isArray(link.imgs) ? link.imgs : []).forEach(addImg);
    if (cached.img) addImg(cached.img);
    state.post = {
      id: id,
      title: plainText(link.title || '') || cached.title || '未命名内容',
      text: richText(link.text) || plainText(link.description || '') || cached.preview || '',
      images: images,
      topic: topic,
      uid: String(link.userid || (link.user && link.user.userid) || ''),
      created: Number(link.create_at || 0),
      time: fmtTime(link.create_at),
      ip: plainText(link.ip_location || ''),
      up: Number(link.up || 0),
      comments: Number(link.comment_num || 0),
      awardUp: Number(link.link_award_num || 0),
      awardLiked: Number(link.is_award_link) === 1,
      name: identity.name,
      color: identity.color,
    };
    state.comments = (r.comments || []).map(function (floor, index) {
      var list = (floor && floor.comment) || [];
      var main = list[0] || {};
      return {
        index: index,
        main: normalizeComment(main, true),
        replies: list.slice(1).map(function (c) { return normalizeComment(c, false); }),
        childNum: Number(main.child_num || 0),
        hasMore: !!main.has_more,
      };
    }).filter(function (f) { return f.main.text; });
    if (currentPostId() === id && state.nav === '消息') renderPost(true);
  }

  function ingestSub(json, url) {
    var rootId = '';
    try { rootId = new URL(url, location.origin).searchParams.get('root_comment_id') || ''; } catch (e) {}
    var r = json && json.result;
    if (!rootId || !r) return;
    var floor = null;
    for (var i = 0; i < state.comments.length; i++) {
      if (state.comments[i].main.id === rootId) { floor = state.comments[i]; break; }
    }
    if (!floor) return;
    var seen = {};
    floor.replies.forEach(function (x) { if (x.id) seen[x.id] = true; });
    (r.comments || []).forEach(function (raw) {
      var item = normalizeComment(raw, false);
      if (!item.id || seen[item.id]) return;
      seen[item.id] = true;
      floor.replies.push(item);
    });
    floor.hasMore = !!r.has_more;
    floor.childNum = floor.hasMore ? Math.max(floor.childNum || 0, floor.replies.length) : floor.replies.length;
    clearTimeout(loadingReplies[rootId]);
    delete loadingReplies[rootId];
    var node = document.querySelector('.fs-comment[data-floor-id="' + rootId + '"]');
    var next = buildComment(floor);
    if (node && node.parentNode) node.parentNode.replaceChild(next, node);
  }

  /* ── 左栏 / 分组列 ───────────────── */

  function iconBtn(iconName, title) {
    var b = document.createElement('button');
    b.className = 'fs-item';
    b.title = title || '';
    b.innerHTML = ICONS[iconName] || ICONS.more;
    b.appendChild(el('span', null, title || ''));
    return b;
  }

  /* ── 四栏布局：拖拽分隔条 + 分组栏收起 ── */

  var LAYOUT_KEY = 'fs-layout-v1';
  var layout = { railW: 185, navW: 154, listW: 430, navCollapsed: false };

  function layoutClamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function listMaxWidth() {
    var nav = layout.navCollapsed ? 0 : layout.navW;
    return Math.max(300, Math.min(680, window.innerWidth - layout.railW - nav - 360));
  }

  function loadLayout() {
    try {
      var d = JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null');
      if (!d || typeof d !== 'object') return;
      if (isFinite(d.railW)) layout.railW = layoutClamp(d.railW, 150, 260);
      if (isFinite(d.navW)) layout.navW = layoutClamp(d.navW, 120, 300);
      if (isFinite(d.listW)) layout.listW = layoutClamp(d.listW, 300, 680);
      layout.navCollapsed = !!d.navCollapsed;
    } catch (e) {}
  }

  function saveLayout() {
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout)); } catch (e) {}
  }

  function applyLayout() {
    layout.listW = layoutClamp(layout.listW, 300, listMaxWidth());
    var s = document.documentElement.style;
    s.setProperty('--fs-rail-w', layout.railW + 'px');
    s.setProperty('--fs-nav-w', (layout.navCollapsed ? 0 : layout.navW) + 'px');
    s.setProperty('--fs-list-w', layout.listW + 'px');
    document.documentElement.classList.toggle('fs-nav-collapsed', layout.navCollapsed);
    layoutFavRows();
  }

  function setNavCollapsed(v) {
    layout.navCollapsed = !!v;
    applyLayout();
    saveLayout();
    setTimeout(layoutFavRows, 200);
  }

  function startSplit(kind, ev) {
    ev.preventDefault();
    var startX = ev.clientX;
    var startW = kind === 'rail' ? layout.railW : kind === 'nav' ? layout.navW : layout.listW;
    document.documentElement.classList.add('fs-resizing');
    var handle = document.getElementById('fs-split-' + kind);
    if (handle) {
      handle.classList.add('fs-drag');
      try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
    }
    function move(e) {
      if (!(e.buttons & 1)) { up(); return; }
      var w = startW + (e.clientX - startX);
      if (kind === 'rail') layout.railW = layoutClamp(w, 150, 260);
      else if (kind === 'nav') layout.navW = layoutClamp(w, 120, 300);
      else layout.listW = layoutClamp(w, 300, listMaxWidth());
      applyLayout();
    }
    function up() {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      document.documentElement.classList.remove('fs-resizing');
      if (handle) handle.classList.remove('fs-drag');
      saveLayout();
    }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  function ensureSplitters() {
    if (document.getElementById('fs-split-list') || !document.body) return;
    ['rail', 'nav', 'list'].forEach(function (kind) {
      var h = el('div', 'fs-split');
      h.id = 'fs-split-' + kind;
      h.title = '拖动调整栏宽';
      h.addEventListener('pointerdown', function (e) { startSplit(kind, e); });
      document.body.appendChild(h);
    });
  }

  function buildRail() {
    if (document.getElementById('fs-rail') || !document.body) return;
    var rail = el('div');
    rail.id = 'fs-rail';

    var top = el('div', 'fs-rail-top');
    var avatar = el('div', 'fs-avatar', '我');
    avatar.title = '账号';
    avatar.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleProfile();
    });
    top.appendChild(avatar);
    top.appendChild(el('button', 'fs-add', '+'));
    rail.appendChild(top);

    var search = el('div', 'fs-search');
    search.innerHTML = ICONS.search + '<span>搜索（⌘+K）</span>';
    search.addEventListener('click', openSearch);
    rail.appendChild(search);

    var items = el('div', 'fs-items');
    var defs = [
      ['chat', '消息'],
      ['ai', '豆包工作'],
      ['calendar', '日历'],
      ['doc', '云文档'],
      ['grid', '多维表格'],
      ['video', '视频会议'],
      ['work', '工作台'],
      ['users', '通讯录'],
      ['more', '更多'],
      ['check', '审批'],
    ];
    defs.forEach(function (d, idx) {
      var b = iconBtn(d[0], d[1]);
      if (idx === 0) b.classList.add('fs-active');
      b.addEventListener('click', function () {
        document.querySelectorAll('#fs-rail .fs-item').forEach(function (x) { x.classList.remove('fs-active'); });
        b.classList.add('fs-active');
        if (d[1] === '消息') {
          if (/\/app\/bbs\//.test(location.pathname)) selectNav('消息');
          else location.href = '/app/bbs/home';
        } else {
          renderNavEmpty(d[1]);
        }
      });
      items.appendChild(b);
    });
    rail.appendChild(items);

    var bottom = el('div', 'fs-rail-bottom');
    bottom.innerHTML = '<div class="fs-app blue">✦</div><div class="fs-app">＋</div>';
    rail.appendChild(bottom);
    document.body.appendChild(rail);
  }

  function buildNav() {
    if (document.getElementById('fs-nav') || !document.body) return;
    var nav = el('div');
    nav.id = 'fs-nav';
    var head = el('div', 'fs-nav-head');
    head.innerHTML = '<span>分组</span><span class="fs-nav-tools"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></span>';
    var collapseBtn = el('button', 'fs-nav-collapse');
    collapseBtn.innerHTML = ICONS.collapse;
    collapseBtn.title = '收起分组栏';
    collapseBtn.addEventListener('click', function () { setNavCollapsed(true); });
    head.querySelector('.fs-nav-tools').appendChild(collapseBtn);
    nav.appendChild(head);
    nav.appendChild(head);

    var defs = [
      ['chat', '消息', 'community'],
      ['', '未读', 'unread'],
      ['flag', '标记', 'flag'],
      ['at', '@我', 'at'],
      ['tag', '标签', 'tag'],
      ['user', '单聊', 'dm'],
      ['users', '群组', 'group'],
      ['doc', '云文档', 'doc'],
      ['topic', '话题', 'topic'],
      ['check', '已完成', 'done'],
    ];
    defs.forEach(function (d) {
      var b = document.createElement('button');
      b.className = 'fs-nav-item' + (d[1] === '单聊' || d[1] === '群组' || d[1] === '云文档' || d[1] === '话题' || d[1] === '已完成' ? ' fs-nav-sub' : '');
      b.dataset.label = d[1];
      b.innerHTML = (d[0] ? ICONS[d[0]] : '<svg viewBox="0 0 24 24"></svg>') + '<span></span><em></em>';
      b.querySelector('span').textContent = d[1];
      b.addEventListener('click', function () { selectNav(d[1]); });
      nav.appendChild(b);
    });
    if (!document.querySelector('#fs-nav .fs-nav-item.fs-active')) {
      var first = document.querySelector('#fs-nav .fs-nav-item[data-label="消息"]');
      if (first) first.classList.add('fs-active');
    }
    document.body.appendChild(nav);
    updateNavCounts();
  }

  function updateNavCounts() {
    var counts = {
      '消息': String(state.feed.length || ''),
    };
    document.querySelectorAll('#fs-nav .fs-nav-item').forEach(function (b) {
      var label = b.dataset.label;
      var em = b.querySelector('em');
      if (em) em.textContent = counts[label] || '';
    });
    var railBadge = document.querySelector('#fs-rail .fs-item .fs-count');
    if (railBadge) railBadge.remove();
  }

  function selectNav(label) {
    state.nav = label;
    document.querySelectorAll('#fs-nav .fs-nav-item').forEach(function (x) {
      x.classList.toggle('fs-active', x.dataset.label === label);
    });
    var railChat = document.querySelector('#fs-rail .fs-item');
    if (railChat) {
      document.querySelectorAll('#fs-rail .fs-item').forEach(function (x) { x.classList.remove('fs-active'); });
      railChat.classList.add('fs-active');
    }
    if (label === '消息') {
      if (/\/app\/bbs\/link\//.test(location.pathname)) {
        if (state.post && state.post.id === currentPostId()) renderPost(true);
        else showRightLoading(state.current);
      } else if (state.current) {
        renderHomeChat(state.current, true);
      } else if (state.feed[0]) {
        state.current = state.feed[0];
        renderHomeChat(state.current, true);
      } else {
        showRightLoading(null);
      }
    } else {
      renderNavEmpty(label);
    }
  }

  /* ── 左列表（自绘） ───────────────── */

  function ensureList() {
    if (document.getElementById('fs-list') || !document.body) return;
    var list = el('div');
    list.id = 'fs-list';
    var head = el('div', 'fs-list-head');
    var expandBtn = el('button', 'fs-list-expand');
    expandBtn.innerHTML = ICONS.expand;
    expandBtn.title = '展开分组栏';
    expandBtn.addEventListener('click', function () { setNavCollapsed(false); });
    head.appendChild(expandBtn);
    head.appendChild(el('span', 'fs-list-title', '消息'));
    var fav = el('div', 'fs-fav');
    fav.id = 'fs-fav';
    var scroll = el('div', 'fs-conv-scroll');
    scroll.id = 'fs-conv-scroll';
    scroll.addEventListener('scroll', onListScroll, { passive: true });
    scroll.addEventListener('wheel', onListWheel, { passive: true });
    list.appendChild(head);
    list.appendChild(fav);
    list.appendChild(scroll);
    document.body.appendChild(list);
    addFeedRows();
    renderFavorites();
    updateSelected();
  }

  function addFeedRows() {
    var scroll = document.getElementById('fs-conv-scroll');
    if (!scroll) return;
    var have = {};
    scroll.querySelectorAll('.fs-row').forEach(function (row) { have[row.dataset.id] = true; });
    state.feed.forEach(function (item) {
      if (have[item.id]) return;
      scroll.appendChild(buildRow(item));
    });
  }

  function saveViewed() {
    try { sessionStorage.setItem('fs-viewed-v1', JSON.stringify(state.viewedIds)); } catch (e) {}
  }

  function loadViewed() {
    try {
      var arr = JSON.parse(sessionStorage.getItem('fs-viewed-v1') || '[]');
      if (Array.isArray(arr)) {
        state.viewedIds = arr.filter(function (x) { return typeof x === 'string'; }).slice(0, VIEWED_MAX);
      }
    } catch (e) {}
  }

  function markViewed(id) {
    if (!id) return;
    state.viewedIds = [id].concat(state.viewedIds.filter(function (x) { return x !== id; })).slice(0, VIEWED_MAX);
    saveViewed();
    renderFavorites();
  }

  function buildRow(item) {
    var row = el('div', 'fs-row');
    row.dataset.id = item.id;
    var wrap = el('div', 'fs-row-avatar-wrap');
    wrap.appendChild(avatarNode({ name: item.name, color: item.color }, 'fs-row-avatar'));
    row.appendChild(wrap);
    var main = el('div', 'fs-row-main');
    main.appendChild(el('div', 'fs-row-title', item.title));
    main.appendChild(el('div', 'fs-row-preview', item.preview));
    row.appendChild(main);
    row.appendChild(el('div', 'fs-row-time', item.time));
    row.addEventListener('click', function () { selectItem(item, true); });
    row.addEventListener('mouseenter', function () { scheduleHoverCard(item, row); });
    row.addEventListener('mouseleave', cancelHoverCard);
    return row;
  }

  function pinText(item) {
    var title = String(item.title || '').replace(/\s+/g, '');
    if (title.length >= 2) return title.slice(-2);
    return item.name;
  }

  function renderFavorites() {
    var box = document.getElementById('fs-fav');
    if (!box) return;
    var pinned = [];
    var pinnedSet = {};
    state.viewedIds.forEach(function (id) {
      var item = state.byId[id];
      if (!item || pinnedSet[id]) return;
      pinnedSet[id] = true;
      pinned.push(item);
    });
    var rest = state.feed.filter(function (item) { return !pinnedSet[item.id]; });
    var items = pinned.concat(rest).slice(0, 20);
    var signature = items.map(function (item) { return item.id; }).join(',');
    if (box.dataset.count === signature) return;
    box.dataset.count = signature;
    box.innerHTML = '';
    if (!items.length) {
      box.classList.add('fs-fav-empty');
      return;
    }
    box.classList.remove('fs-fav-empty');
    items.forEach(function (item, index) {
      var cell = el('div', 'fs-fav-item' + (index < pinned.length ? ' fs-fav-pinned' : ''));
      cell.title = item.title;
      cell.appendChild(avatarNode({ name: pinText(item), color: item.color }, 'fs-fav-avatar'));
      cell.appendChild(el('span', 'fs-fav-label', item.topic || item.name));
      cell.addEventListener('click', function () { selectItem(item, true); });
      cell.addEventListener('mouseenter', function () { scheduleHoverCard(item, cell); });
      cell.addEventListener('mouseleave', cancelHoverCard);
      box.appendChild(cell);
    });
    layoutFavRows();
  }

  function layoutFavRows() {
    var box = document.getElementById('fs-fav');
    if (!box) return;
    var cells = [].slice.call(box.querySelectorAll('.fs-fav-item'));
    if (!cells.length) return;
    cells.forEach(function (c) {
      c.style.display = '';
      c.classList.remove('fs-fav-half');
    });
    var tops = [];
    var rowOf = [];
    cells.forEach(function (c) {
      var top = c.offsetTop;
      var idx = tops.indexOf(top);
      if (idx < 0) { idx = tops.length; tops.push(top); }
      rowOf.push(idx);
    });
    cells.forEach(function (c, i) {
      if (rowOf[i] >= 2) c.style.display = 'none';
      else if (rowOf[i] === 1) c.classList.add('fs-fav-half');
    });
  }

  /* ── 悬浮预览 + 调试开关 ── */

  var DEBUG_KEY = 'fs-debug-v1';
  var debugSettings = { hoverPreview: true, noImage: false };
  var hoverTimer = 0;

  function loadDebugSettings() {
    try {
      var d = JSON.parse(localStorage.getItem(DEBUG_KEY) || 'null');
      if (!d || typeof d !== 'object') return;
      if (typeof d.hoverPreview === 'boolean') debugSettings.hoverPreview = d.hoverPreview;
      if (typeof d.noImage === 'boolean') debugSettings.noImage = d.noImage;
    } catch (e) {}
  }

  function saveDebugSettings() {
    try { localStorage.setItem(DEBUG_KEY, JSON.stringify(debugSettings)); } catch (e) {}
  }

  function ensureHoverCard() {
    var card = document.getElementById('fs-hover-card');
    if (card) return card;
    card = el('div');
    card.id = 'fs-hover-card';
    document.body.appendChild(card);
    return card;
  }

  function scheduleHoverCard(item, anchor) {
    if (!debugSettings.hoverPreview) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(function () { showHoverCard(item, anchor); }, 220);
  }

  function cancelHoverCard() {
    clearTimeout(hoverTimer);
    hideHoverCard();
  }

  function hideHoverCard() {
    var card = document.getElementById('fs-hover-card');
    if (card) card.classList.remove('fs-show');
  }

  function showHoverCard(item, anchor) {
    if (!item || !debugSettings.hoverPreview || !document.body) return;
    var card = ensureHoverCard();
    card.innerHTML = '';
    if (!debugSettings.noImage && item.img) {
      var img = el('img', 'fs-hc-img');
      img.src = item.img;
      img.alt = '';
      card.appendChild(img);
    }
    card.appendChild(el('div', 'fs-hc-title', item.title || ''));
    var meta = [];
    if (item.topic) meta.push(item.topic);
    if (item.authorName) meta.push(item.authorName);
    if (item.time) meta.push(item.time);
    if (item.comments) meta.push(item.comments + ' 条评论');
    if (meta.length) card.appendChild(el('div', 'fs-hc-meta', meta.join(' · ')));
    if (item.preview && item.preview !== item.title) {
      card.appendChild(el('div', 'fs-hc-desc', item.preview));
    }
    card.classList.add('fs-show');
    var r = anchor.getBoundingClientRect();
    var cw = card.offsetWidth || 280;
    var ch = card.offsetHeight || 200;
    var gap = 12;
    var left = r.right + gap;
    if (left + cw > window.innerWidth - 12) left = r.left - cw - gap;
    if (left < 12) left = Math.max(12, window.innerWidth - cw - 12);
    var top = Math.max(12, Math.min(window.innerHeight - ch - 12, r.top - 6));
    card.style.left = Math.round(left) + 'px';
    card.style.top = Math.round(top) + 'px';
  }

  function syncDebugUI() {
    var h = document.getElementById('fs-dbg-hover');
    if (h) h.checked = !!debugSettings.hoverPreview;
    var n = document.getElementById('fs-dbg-noimg');
    if (n) n.checked = !!debugSettings.noImage;
    document.documentElement.classList.toggle('fs-content-noimg', !!debugSettings.noImage);
  }

  function ensureDebug() {
    if (document.getElementById('fs-debug-btn') || !document.body) return;
    var btn = el('button');
    btn.id = 'fs-debug-btn';
    btn.title = '调试选项';
    btn.innerHTML = ICONS.sliders;
    var panel = el('div');
    panel.id = 'fs-debug-panel';
    panel.innerHTML = [
      '<div class="fs-dbg-title">调试</div>',
      '<label class="fs-dbg-row"><span>悬浮预览</span><input type="checkbox" id="fs-dbg-hover"></label>',
      '<label class="fs-dbg-row"><span>无图模式</span><input type="checkbox" id="fs-dbg-noimg"></label>',
    ].join('');
    document.body.appendChild(panel);
    document.body.appendChild(btn);
    syncDebugUI();
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      panel.classList.toggle('fs-show');
      syncDebugUI();
    });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    panel.querySelector('#fs-dbg-hover').addEventListener('change', function () {
      debugSettings.hoverPreview = this.checked;
      if (!this.checked) hideHoverCard();
      saveDebugSettings();
    });
    panel.querySelector('#fs-dbg-noimg').addEventListener('change', function () {
      debugSettings.noImage = this.checked;
      hideHoverCard();
      syncDebugUI();
      saveDebugSettings();
    });
    document.addEventListener('click', function () { panel.classList.remove('fs-show'); });
  }

  function ensureNewPill() {
    var pill = document.getElementById('fs-new-pill');
    if (pill) return pill;
    pill = el('button', 'fs-new-pill');
    pill.id = 'fs-new-pill';
    pill.addEventListener('click', applyPendingNew);
    document.body.appendChild(pill);
    return pill;
  }

  function showNewPill() {
    if (!state.pendingNew.length) return hideNewPill();
    var pill = ensureNewPill();
    pill.textContent = state.pendingNew.length + ' 条新内容';
    pill.classList.add('fs-show');
  }

  function hideNewPill() {
    var pill = document.getElementById('fs-new-pill');
    if (pill) pill.classList.remove('fs-show');
  }

  function applyPendingNew() {
    var items = state.pendingNew.slice();
    state.pendingNew = [];
    hideNewPill();
    if (!items.length) return;
    var exists = {};
    state.feed.forEach(function (x) { exists[x.id] = 1; });
    var add = items.filter(function (x) { return !exists[x.id]; });
    state.feed = add.concat(state.feed);
    saveFeedCache();
    var scroll = document.getElementById('fs-conv-scroll');
    if (scroll) {
      scroll.innerHTML = '';
      addFeedRows();
      scroll.scrollTop = 0;
    }
    var fav = document.getElementById('fs-fav');
    if (fav) fav.dataset.count = '';
    renderFavorites();
    updateNavCounts();
    updateSelected();
    toast('已显示新内容');
  }

  function ensureSearch() {
    var palette = document.getElementById('fs-search-palette');
    if (palette) return palette;
    palette = el('div');
    palette.id = 'fs-search-palette';
    palette.innerHTML = [
      '<div class="fs-sp-card">',
      '<div class="fs-sp-head">' + ICONS.search + '<input id="fs-sp-input" type="text" placeholder="搜索消息、作者、话题…" autocomplete="off" spellcheck="false"><span class="fs-sp-hint">ESC</span></div>',
      '<div class="fs-sp-results" id="fs-sp-results"></div>',
      '<div class="fs-sp-foot" id="fs-sp-foot"></div>',
      '</div>',
    ].join('');
    document.body.appendChild(palette);
    palette.addEventListener('click', function (e) {
      if (e.target === palette) closeSearch();
    });
    var input = palette.querySelector('#fs-sp-input');
    input.addEventListener('input', onSearchInput);
    input.addEventListener('keydown', onSearchKey);
    return palette;
  }

  function openSearch() {
    var palette = ensureSearch();
    palette.classList.add('fs-show');
    var input = palette.querySelector('#fs-sp-input');
    input.value = '';
    state.searchQuery = '';
    state.searchIndex = 0;
    state.siteSearch = { q: '', items: [], loading: false, error: '' };
    renderSearch('');
    setTimeout(function () { input.focus(); }, 20);
  }

  function closeSearch() {
    var palette = document.getElementById('fs-search-palette');
    if (palette) palette.classList.remove('fs-show');
    clearTimeout(state.searchTimer);
    if (state.siteSearch && state.siteSearch.timeout) clearTimeout(state.siteSearch.timeout);
    state.searchQuery = '';
    state.siteSearch = { q: '', items: [], loading: false, error: '' };
    if (typeof window.__xhhSearchReset === 'function') window.__xhhSearchReset();
  }

  function searchMatches(query) {
    var q = String(query || '').trim().toLowerCase();
    var list = state.feed.slice();
    if (q) {
      list = list.filter(function (item) {
        var hay = [item.title, item.preview, item.topic, item.authorName, item.name].join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }
    return list.slice(0, 20);
  }

  function onSearchInput() {
    var input = document.getElementById('fs-sp-input');
    if (!input) return;
    var q = input.value.trim();
    state.searchQuery = q;
    state.searchIndex = 0;
    scheduleSiteSearch(q);
    renderSearch(input.value);
  }

  function scheduleSiteSearch(q) {
    clearTimeout(state.searchTimer);
    if (state.siteSearch && state.siteSearch.timeout) clearTimeout(state.siteSearch.timeout);
    if (!q) {
      state.siteSearch = { q: '', items: [], loading: false, error: '' };
      return;
    }
    var cached = state.searchCache[q];
    if (cached) {
      state.siteSearch = { q: q, items: cached, loading: false, error: '' };
    } else {
      state.siteSearch = { q: q, items: [], loading: true, error: '' };
    }
    state.searchTimer = setTimeout(function () {
      if (state.searchQuery !== q) return;
      if (typeof window.__xhhSearch === 'function') window.__xhhSearch(q);
      if (cached) return;
      state.siteSearch.timeout = setTimeout(function () {
        if (!state.siteSearch.loading || state.siteSearch.q !== q) return;
        state.siteSearch.loading = false;
        state.siteSearch.error = '站内搜索超时，可先用本地结果';
        renderSearch(state.searchQuery);
      }, 10000);
    }, 400);
  }

  function ingestSearch(json, url) {
    var q = '';
    try { q = new URL(url, location.origin).searchParams.get('q') || ''; } catch (e) {}
    if (!state.searchQuery || !q || q !== state.searchQuery) return;
    if (state.siteSearch && state.siteSearch.timeout) clearTimeout(state.siteSearch.timeout);
    var ok = !json || !json.status || json.status === 'ok';
    if (!ok) {
      state.siteSearch = { q: q, items: [], loading: false, error: (json && json.msg) || '站内搜索暂不可用' };
      renderSearch(state.searchQuery);
      return;
    }
    var r = json && json.result;
    var seen = {};
    var items = [];
    ((r && r.items) || []).forEach(function (row) {
      var info = row && row.info;
      if (!info || !info.linkid) return;
      var item = normalizeLink(info);
      if (!item || seen[item.id]) return;
      seen[item.id] = true;
      if (!state.byId[item.id]) state.byId[item.id] = item;
      items.push(item);
    });
    state.siteSearch = { q: q, items: items.slice(0, 20), loading: false, error: '' };
    state.searchCache[q] = state.siteSearch.items;
    var keys = Object.keys(state.searchCache);
    if (keys.length > 30) delete state.searchCache[keys[0]];
    renderSearch(state.searchQuery);
  }

  function searchRow(item, index, query) {
    var row = el('div', 'fs-sp-item' + (index === state.searchIndex ? ' fs-active' : ''));
    row.appendChild(avatarNode({ name: item.name, color: item.color }, 'fs-sp-avatar'));
    var main = el('div', 'fs-sp-main');
    main.appendChild(el('div', 'fs-sp-title', item.title));
    var meta = [item.authorName, item.topic, item.comments + ' 条评论'].filter(Boolean).join(' · ');
    main.appendChild(el('div', 'fs-sp-meta', meta));
    if (item.preview) main.appendChild(el('div', 'fs-sp-preview', item.preview));
    row.appendChild(main);
    row.appendChild(el('div', 'fs-sp-time', item.time || ''));
    row.addEventListener('click', function () {
      closeSearch();
      selectItem(item, true);
    });
    row.addEventListener('mousemove', function () {
      if (state.searchIndex === index) return;
      state.searchIndex = index;
      var input = document.getElementById('fs-sp-input');
      renderSearch(input ? input.value : query);
    });
    return row;
  }

  function renderSearch(query) {
    var box = document.getElementById('fs-sp-results');
    var foot = document.getElementById('fs-sp-foot');
    if (!box) return;
    var q = String(query || '').trim();
    var site = state.siteSearch || { q: '', items: [], loading: false, error: '' };
    var siteItems = q && site.q === q ? site.items : [];
    var siteIds = {};
    siteItems.forEach(function (it) { siteIds[it.id] = true; });
    var local = searchMatches(q).filter(function (it) { return !siteIds[it.id]; });
    var displayed = [];
    var cursor = 0;
    box.innerHTML = '';
    function addSection(text) { box.appendChild(el('div', 'fs-sp-section', text)); }
    function addRow(item) {
      var index = cursor++;
      displayed.push(item);
      box.appendChild(searchRow(item, index, query));
    }
    if (!q) {
      addSection('最近会话');
      local.forEach(addRow);
      if (!local.length) box.appendChild(el('div', 'fs-sp-empty', '暂无本地会话'));
    } else {
      addSection('站内搜索');
      if (site.q === q && site.loading) {
        box.appendChild(el('div', 'fs-sp-status', '正在搜索站内…'));
      } else if (site.q === q && site.error) {
        box.appendChild(el('div', 'fs-sp-status', site.error));
      } else if (siteItems.length) {
        siteItems.forEach(addRow);
      } else if (site.q === q) {
        box.appendChild(el('div', 'fs-sp-status', '站内没有找到相关内容'));
      }
      if (local.length) {
        addSection('本地缓存');
        local.forEach(addRow);
      }
    }
    state.searchResults = displayed;
    if (state.searchIndex >= displayed.length) state.searchIndex = 0;
    if (foot) {
      if (!q) foot.textContent = '本地缓存 · ' + state.feed.length + ' 条会话';
      else if (site.q === q && site.loading) foot.textContent = '站内搜索中… · 本地 ' + local.length + ' 条';
      else foot.textContent = '站内 ' + siteItems.length + ' 条 · 本地 ' + local.length + ' 条';
    }
  }

  function onSearchKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearch();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      var items = state.searchResults;
      if (!items.length) return;
      state.searchIndex = (state.searchIndex + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      renderSearch(document.getElementById('fs-sp-input').value);
      var active = document.querySelector('#fs-sp-results .fs-sp-item.fs-active');
      if (active) active.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      var item = state.searchResults[state.searchIndex];
      if (item) {
        closeSearch();
        selectItem(item, true);
      }
    }
  }

  function refreshFeed() {
    if (state.refreshing) return;
    state.refreshing = true;
    toast('正在刷新…');
    if (typeof window.__xhhRefreshFeed === 'function') window.__xhhRefreshFeed();
    else if (typeof window.__xhhLoadMore === 'function') window.__xhhLoadMore();
    clearTimeout(state.refreshTimer);
    state.refreshTimer = setTimeout(function () {
      if (!state.refreshing) return;
      state.refreshing = false;
      toast('刷新超时，请重试');
    }, 9000);
  }

  function updateSelected() {
    var path = location.pathname;
    var currentId = state.current ? state.current.id : '';
    document.querySelectorAll('#fs-conv-scroll .fs-row').forEach(function (row) {
      var id = row.dataset.id;
      var selected = path.indexOf('/app/bbs/link/') >= 0 ? (path.indexOf(id) >= 0) : (id === currentId);
      row.classList.toggle('fs-selected', !!selected);
    });
  }

  function selectItem(item, navigate) {
    if (!item) return;
    hideHoverCard();
    state.current = item;
    state.needLogin = false;
    updateSelected();
    if (navigate) go(item);
    else renderHomeChat(item, true);
  }

  function go(item) {
    state.current = item;
    markViewed(item.id);
    state.previewId = item.id;
    renderHomeChat(item, true);
    state.previewId = item.id;
    if (currentPostId() === item.id) return;
    if (!pushPostByRouter(item.href)) location.href = item.href;
  }

  function pushPostByRouter(href) {
    try {
      var appEl = document.getElementById('app');
      var app = appEl && appEl.__vue_app__;
      var router = app && app.config && app.config.globalProperties && app.config.globalProperties.$router;
      if (router && typeof router.push === 'function') {
        var ret = router.push(href);
        if (ret && typeof ret.catch === 'function') {
          ret.catch(function () {});
        }
        return true;
      }
    } catch (e) {}
    return false;
  }

  function onListScroll() {
    var box = document.getElementById('fs-conv-scroll');
    if (!box) return;
    hideHoverCard();
    if (box.scrollTop > 0) state.pullDelta = 0;
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 240) siteMore();
  }

  function siteMore() {
    if (state.moreBusy || state.needLogin) return;
    state.moreBusy = true;
    var before = state.feed.length;
    if (typeof window.__xhhLoadMore === 'function') {
      window.__xhhLoadMore();
    } else {
      try {
        var sc = document.querySelector('.hb-cpt__scroll-list.hb-bbs-home');
        if (sc) {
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
    clearTimeout(state.moreTimer);
    state.moreTimer = setTimeout(function () {
      state.moreBusy = false;
      if (state.feed.length > before) return;
      if (document.querySelector('.scroll-list__to-login') || document.querySelector('.login-btn')) {
        state.needLogin = true;
        if (state.nav === '消息') renderHomeChat(state.current, true);
      }
    }, 3500);
  }

  function onListWheel(e) {
    var scroll = document.getElementById('fs-conv-scroll');
    if (!scroll) return;
    if (e.deltaY < 0 && scroll.scrollTop <= 0) {
      if (state.pullBusy) return;
      state.pullDelta += -e.deltaY;
      if (state.pullDelta >= 80) {
        state.pullDelta = 0;
        pullLoad();
      }
    } else if (e.deltaY > 0) {
      state.pullDelta = 0;
    }
  }

  function showPullHint() {
    var scroll = document.getElementById('fs-conv-scroll');
    if (!scroll) return;
    hidePullHint();
    var hint = el('div', 'fs-pull-hint');
    hint.id = 'fs-pull-hint';
    hint.appendChild(el('span', 'fs-pull-spinner'));
    hint.appendChild(el('span', null, '加载中…'));
    scroll.insertBefore(hint, scroll.firstChild);
  }

  function hidePullHint() {
    var hint = document.getElementById('fs-pull-hint');
    if (hint && hint.parentNode) hint.parentNode.removeChild(hint);
  }

  function pullLoad() {
    if (state.pullBusy) return;
    if (state.needLogin) {
      toast('登录后可刷新');
      if (typeof window.__xhhOpenLogin === 'function') window.__xhhOpenLogin();
      return;
    }
    state.pullBusy = true;
    showPullHint();
    if (typeof window.__xhhRefreshFeed === 'function') window.__xhhRefreshFeed();
    clearTimeout(state.pullTimer);
    state.pullTimer = setTimeout(function () {
      if (!state.pullBusy) return;
      state.pullBusy = false;
      hidePullHint();
      toast('刷新超时，请重试');
    }, 12000);
  }

  function finishPullRefresh(incoming) {
    clearTimeout(state.pullTimer);
    state.pullBusy = false;
    state.pullDelta = 0;
    state.refreshing = false;
    clearTimeout(state.refreshTimer);
    hidePullHint();
    state.pendingNew = [];
    hideNewPill();
    var seen = {};
    var head = [];
    incoming.forEach(function (item) {
      if (!item || seen[item.id]) return;
      seen[item.id] = 1;
      state.byId[item.id] = item;
      head.push(item);
    });
    if (!head.length) return;
    state.feed = head.concat(state.feed.filter(function (item) { return !seen[item.id]; }));
    saveFeedCache();
    var scroll = document.getElementById('fs-conv-scroll');
    if (scroll) {
      scroll.innerHTML = '';
      addFeedRows();
      scroll.scrollTop = 0;
    }
    var fav = document.getElementById('fs-fav');
    if (fav) fav.dataset.count = '';
    renderFavorites();
    updateNavCounts();
    updateSelected();
    toast('已刷新');
  }

  /* ── 右栏 ───────────────── */

  function ensureChat() {
    var chat = document.getElementById('fs-chat');
    if (chat) return chat;
    if (!document.body) return null;
    chat = el('div');
    chat.id = 'fs-chat';
    chat.innerHTML = [
      '<div class="fs-chat-head">',
      '<span class="fs-chat-avatar"></span>',
      '<div class="fs-chat-title-wrap"><div class="fs-chat-title"></div><div class="fs-chat-sub"></div></div>',
      '<div class="fs-chat-tools"><span class="fs-tool fs-tool-refresh" title="刷新内容（⌘⇧R）">' + ICONS.refresh + '</span>', '<span class="fs-tool fs-tool-search" title="搜索（⌘K）">' + ICONS.search + '</span>', ICONS.phone, ICONS.video, ICONS.more, '</div>',
      '</div>',
      '<div class="fs-chat-tabs"><button class="fs-on" data-tab="msg">消息</button><button data-tab="back" title="后退">群公告</button><button data-tab="refresh" title="刷新">云文档</button><button data-tab="forward" title="前进">Pin</button></div>',
      '<div class="fs-chat-body"></div>',
      '<div class="fs-composer">',
      '<input class="fs-composer-input" type="text">',
      '<div class="fs-composer-tools">',
      '<span class="fs-aa">Aa</span><span>☺</span><span>@</span>' + ICONS.clip + ICONS.link,
      '</div>',
      '<button class="fs-send" title="发送">' + ICONS.send + '</button>',
      '</div>',
    ].join('');
    document.body.appendChild(chat);
    var refreshBtn = chat.querySelector('.fs-tool-refresh');
    if (refreshBtn) refreshBtn.addEventListener('click', refreshFeed);
    var searchBtn = chat.querySelector('.fs-tool-search');
    if (searchBtn) searchBtn.addEventListener('click', openSearch);
    chat.querySelector('.fs-chat-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var act = btn.dataset.tab;
      if (act === 'back') history.back();
      else if (act === 'forward') history.forward();
      else if (act === 'refresh') refreshCurrentView();
      else if (act === 'msg' && /\/app\/user\/profile\//.test(location.pathname)) history.back();
    });
    return chat;
  }

  function chatHeader(identity, title, sub, square) {
    var chat = ensureChat();
    if (!chat) return;
    var avatar = chat.querySelector('.fs-chat-avatar');
    avatar.textContent = identity.name;
    avatar.style.background = identity.color;
    avatar.classList.toggle('fs-square', !!square);
    chat.querySelector('.fs-chat-title').textContent = title || '';
    chat.querySelector('.fs-chat-sub').textContent = sub || '';
  }

  function setComposer(chat, placeholder, onSend) {
    var input = chat.querySelector('.fs-composer-input');
    input.placeholder = placeholder || '';
    input.onkeydown = function (e) {
      if (e.key === 'Enter' && onSend) onSend();
      else if (e.key === 'Escape' && state.replyTarget) clearReplyTarget(true);
    };
    var send = chat.querySelector('.fs-send');
    send.disabled = false;
    send.onclick = onSend || null;
  }

  function composerPlaceholder() {
    if (state.replyTarget) return '回复给 ' + state.replyTarget.name + '：';
    return state.post ? '评论（已有 ' + state.post.comments + ' 条评论）' : '';
  }

  function startReply(floor) {
    if (!floor || !floor.main || !/\/app\/bbs\/link\//.test(location.pathname)) return;
    var item = document.querySelector('.link-comment__comment-item[data-comment-id="' + floor.main.id + '"]');
    var content = item && item.querySelector('.comment-item__content');
    if (!content) {
      toast('暂时无法回复该评论');
      return;
    }
    content.click();
    state.replyTarget = {
      id: floor.main.id,
      name: floor.main.name,
      postId: state.post ? state.post.id : '',
    };
    var input = document.querySelector('#fs-chat .fs-composer-input');
    if (input) {
      input.placeholder = '回复给 ' + floor.main.name + '：';
      input.focus();
    }
  }

  function clearReplyTarget(collapse) {
    if (!state.replyTarget) return;
    state.replyTarget = null;
    var input = document.querySelector('#fs-chat .fs-composer-input');
    if (input) {
      input.placeholder = state.post ? '评论（已有 ' + state.post.comments + ' 条评论）' : '';
    }
    if (collapse) cleanupSiteComposer();
  }

  function setComposerSending(sending) {
    var chat = document.getElementById('fs-chat');
    if (!chat) return;
    var send = chat.querySelector('.fs-send');
    if (send) send.disabled = !!sending;
    var input = chat.querySelector('.fs-composer-input');
    if (input) input.placeholder = sending ? '正在发布…' : composerPlaceholder();
  }

  function cleanupSiteComposer() {
    var wrap = document.querySelector('.link-reply');
    if (wrap) {
      var editor = wrap.querySelector('.ProseMirror.hb-editor');
      if (editor && editor.style) {
        editor.style.removeProperty('position');
        editor.style.removeProperty('left');
        editor.style.removeProperty('top');
        editor.style.removeProperty('visibility');
      }
      if (!wrap.classList.contains('collapse')) {
        var cancel = wrap.querySelector('.link-reply__menu-btn.hb-color__btn--cancel');
        if (cancel) cancel.click();
      }
    }
    clearReplyTarget(false);
  }

  function finishCommentSend(restore) {
    state.commentBusy = false;
    clearTimeout(state.commentTimer);
    state.commentTimer = 0;
    setComposerSending(false);
    if (!restore) return;
    if (state.pendingPostId && currentPostId() === state.pendingPostId) {
      var input = document.querySelector('#fs-chat .fs-composer-input');
      if (input && !input.value && state.pendingComment) input.value = state.pendingComment;
    }
  }

  function sendComment() {
    if (state.commentBusy) return;
    var input = document.querySelector('#fs-chat .fs-composer-input');
    var text = input ? input.value.trim() : '';
    if (!text) {
      toast('请输入评论内容');
      if (input) input.focus();
      return;
    }
    if (!requireAuth()) return;
    var wrap = document.querySelector('.link-reply');
    if (!wrap) {
      toast('评论组件未就绪，请稍后重试');
      return;
    }
    state.commentBusy = true;
    state.pendingComment = text;
    state.pendingPostId = state.post ? state.post.id : '';
    if (input) input.value = '';
    setComposerSending(true);
    if (wrap.classList.contains('collapse')) {
      var ph = wrap.querySelector('.link-reply__placeholder');
      if (ph) ph.click();
    }
    setTimeout(function () {
      var editor = document.querySelector('.link-reply .ProseMirror.hb-editor');
      if (!editor) {
        finishCommentSend(true);
        cleanupSiteComposer();
        toast('评论组件未就绪，请稍后重试');
        return;
      }
      editor.style.setProperty('position', 'fixed', 'important');
      editor.style.setProperty('left', '-9999px', 'important');
      editor.style.setProperty('top', '0', 'important');
      editor.style.setProperty('visibility', 'visible', 'important');
      editor.focus();
      if (document.activeElement !== editor) editor.focus();
      document.execCommand('selectAll');
      document.execCommand('delete');
      document.execCommand('insertText', false, text);
      setTimeout(function () {
        if (!editor.textContent || !editor.textContent.trim()) {
          finishCommentSend(true);
          cleanupSiteComposer();
          toast('评论文本写入失败，请重试');
          return;
        }
        var sendBtn = document.querySelector('.link-reply__menu-btn.hb-color__btn--confirm');
        if (!sendBtn) {
          finishCommentSend(true);
          cleanupSiteComposer();
          toast('发送失败，请稍后重试');
          return;
        }
        sendBtn.click();
        clearTimeout(state.commentTimer);
        state.commentTimer = setTimeout(function () {
          finishCommentSend(true);
          cleanupSiteComposer();
          toast('评论发送超时，请重试');
        }, 12000);
      }, 200);
    }, 140);
  }

  function ingestCreate(json) {
    if (!state.commentBusy && !state.pendingComment) return;
    var replyTarget = state.replyTarget;
    var ok = !json || !json.status || json.status === 'ok';
    if (!ok) {
      cleanupSiteComposer();
      finishCommentSend(true);
      toast((json && json.msg) || '评论失败，请稍后重试');
      return;
    }
    var r = json && json.result;
    var raw = null;
    if (r) {
      if (Array.isArray(r.comment)) raw = r.comment[0];
      else if (r.comment && Array.isArray(r.comment.comment)) raw = r.comment.comment[0];
      else if (r.comment && r.comment.comment && typeof r.comment.comment === 'object') raw = r.comment.comment;
      else if (r.comment && r.comment.commentid) raw = r.comment;
    }
    var text = state.pendingComment;
    var postId = state.pendingPostId;
    state.pendingComment = '';
    finishCommentSend(false);
    cleanupSiteComposer();
    if (!raw) {
      toast('评论已提交');
      var input0 = document.querySelector('#fs-chat .fs-composer-input');
      if (input0) input0.value = '';
      return;
    }
    if (postId && currentPostId() !== postId) {
      toast('评论已发布');
      return;
    }
    var inputEl = document.querySelector('#fs-chat .fs-composer-input');
    if (inputEl) inputEl.value = '';
    var floor = {
      index: 0,
      main: normalizeComment(raw, true),
      replies: [],
      childNum: Number(raw.child_num || 0),
      hasMore: !!raw.has_more,
    };
    if (!floor.main.text) floor.main.text = text || '';

    var rootId = String(raw.root_comment_id || raw.replyid || raw.reply_comment_id || (replyTarget && replyTarget.id) || '');
    var targetFloor = null;
    if (rootId) {
      for (var fi = 0; fi < state.comments.length; fi++) {
        var f = state.comments[fi];
        if (f.main.id === rootId) { targetFloor = f; break; }
        var hasReply = (f.replies || []).some(function (r) { return r.id === rootId; });
        if (hasReply) { targetFloor = f; break; }
      }
    }
    if (targetFloor) {
      targetFloor.replies = targetFloor.replies || [];
      targetFloor.replies.push(floor.main);
      targetFloor.childNum = Number(raw.child_num || targetFloor.childNum + 1);
      targetFloor.hasMore = false;
      if (state.post) state.post.comments = (state.post.comments || 0) + 1;
      renderPost(true);
      var node1 = document.querySelector('.fs-comment[data-floor-id="' + targetFloor.main.id + '"]');
      if (node1) node1.scrollIntoView({ block: 'center' });
      toast('回复已发送');
      return;
    }

    state.comments.unshift(floor);
    state.comments.forEach(function (f, i) { f.index = i; });
    if (state.post) state.post.comments = (state.post.comments || 0) + 1;
    renderPost(true);
    var node = document.querySelector('.fs-comment[data-floor-id="' + floor.main.id + '"]');
    if (node) node.scrollIntoView({ block: 'center' });
    toast('评论已发布');
  }

  function appendLoginHint(body) {
    if (!state.needLogin) return;
    var hint = el('div', 'fs-login-hint');
    hint.innerHTML = '<span>登录后可加载更多内容</span><button>去登录</button>';
    hint.querySelector('button').addEventListener('click', function () {
      var btn = document.querySelector('.login-btn');
      if (btn) btn.click();
      else location.href = '/';
    });
    body.appendChild(hint);
  }

  function renderHomeChat(item, force) {
    var chat = ensureChat();
    if (!chat || !item) return;
    state.replyTarget = null;
    state.previewId = '';
    var key = 'home|' + item.id + '|' + (state.needLogin ? '1' : '0');
    if (!force && state.homeKey === key) {
      chatHeader({ name: item.name, color: item.color }, item.title, (item.topic ? item.topic + ' · ' : '') + item.comments + ' 条评论', true);
      return;
    }
    state.homeKey = key;
    state.postKey = '';
    state.emptyKey = '';
    state.loadingKey = '';
    state.captchaId = '';
    chatHeader({ name: item.name, color: item.color }, item.title, (item.topic ? item.topic + ' · ' : '') + item.comments + ' 条评论', true);

    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    body.appendChild(el('div', 'fs-system', '以下是群成员分享的内容'));

    var author = identityFor('user|' + (item.uid || item.id));
    var msg = el('div', 'fs-msg');
    var authorAvatar = avatarNode(author, 'fs-msg-avatar');
    authorAvatar.title = '查看主页';
    authorAvatar.addEventListener('click', function (e) {
      e.stopPropagation();
      openProfile(item.uid);
    });
    msg.appendChild(authorAvatar);
    var main = el('div', 'fs-msg-main');
    var name = el('div', 'fs-msg-name');
    name.appendChild(el('b', null, author.name));
    name.appendChild(el('time', null, item.time || ''));
    main.appendChild(name);
    main.appendChild(el('div', 'fs-msg-text', item.preview || item.title));
    if (item.img) main.appendChild(buildHiddenImage(item.img, 'fs-himg-preview'));
    var card = el('a', 'fs-link-card');
    card.href = item.href;
    card.innerHTML = '<div class="fs-lc-title"></div><div class="fs-lc-sub">小黑盒 · 帖子详情</div>';
    card.querySelector('.fs-lc-title').textContent = item.title;
    card.addEventListener('click', function (e) {
      e.preventDefault();
      selectItem(item, true);
    });
    main.appendChild(card);
    msg.appendChild(main);
    body.appendChild(msg);
    appendLoginHint(body);
    body.scrollTop = 0;

    setComposer(chat, '发送给 ' + item.title, function () { selectItem(item, true); });
  }

  function showRightLoading(item) {
    var chat = ensureChat();
    if (!chat) return;
    state.captchaId = '';
    state.previewId = '';
    var key = 'load|' + (item ? item.id : 'none');
    if (state.loadingKey === key) return;
    state.loadingKey = key;
    state.homeKey = '';
    state.postKey = '';
    state.emptyKey = '';
    if (item) {
      chatHeader({ name: item.name, color: item.color }, item.title, (item.topic ? item.topic + ' · ' : '') + item.comments + ' 条评论', true);
      setComposer(chat, '发送给 ' + item.title, function () { selectItem(item, true); });
    } else {
      chatHeader(identityFor('loading'), '加载中', '', true);
      setComposer(chat, '', null);
    }
    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    var box = el('div', 'fs-right-loading');
    box.innerHTML = '<span class="fs-spinner"></span><span>加载中…</span>';
    body.appendChild(box);
  }

  function renderNavEmpty(label) {
    var chat = ensureChat();
    if (!chat) return;
    var key = 'empty|' + label;
    if (state.emptyKey === key) return;
    state.emptyKey = key;
    state.captchaId = '';
    state.previewId = '';
    state.homeKey = '';
    state.postKey = '';
    state.loadingKey = '';
    var identity = identityFor('nav|' + label);
    chatHeader(identity, label, 'XHH Desk · ' + label, true);
    setComposer(chat, '', null);
    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    var empty = el('div', 'fs-empty');
    empty.innerHTML = '<div class="fs-empty-icon">' + (ICONS.chat || '') + '</div>';
    empty.appendChild(el('div', 'fs-empty-title', label));
    empty.appendChild(el('div', 'fs-empty-sub', '这里暂时没有内容'));
    body.appendChild(empty);
  }

  function renderCaptcha() {
    var chat = ensureChat();
    if (!chat) return;
    if (state.emptyKey === 'captcha') return;
    state.emptyKey = 'captcha';
    state.captchaId = currentPostId();
    state.previewId = '';
    state.homeKey = '';
    state.postKey = '';
    state.loadingKey = '';
    chatHeader(identityFor('captcha'), '需要安全验证', '小黑盒', true);
    setComposer(chat, '', null);
    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    var box = el('div', 'fs-empty');
    box.innerHTML = '<div class="fs-empty-icon">' + ICONS.check + '</div>';
    box.appendChild(el('div', 'fs-empty-title', '这篇内容需要先完成验证'));
    box.appendChild(el('div', 'fs-empty-sub', '验证需要在原页面手动完成'));
    var btn = el('button', 'fs-captcha-btn', '显示验证页面');
    btn.addEventListener('click', function () {
      document.body.classList.add('fs-show-site');
    });
    box.appendChild(btn);
    var again = el('button', 'fs-captcha-btn fs-ghost', '已完成，重新加载');
    again.addEventListener('click', function () { location.reload(); });
    box.appendChild(again);
    body.appendChild(box);
  }

  function requireAuth() {
    if (!state.authKnown || state.authed) return true;
    toast('请先登录');
    if (typeof window.__xhhOpenLogin === 'function') window.__xhhOpenLogin();
    return false;
  }

  function sitePostLikeButton() {
    var box = document.querySelector('.link-reply__operation-box');
    if (!box) return null;
    var btns = box.querySelectorAll('.link-reply__operation-item');
    for (var i = 0; i < btns.length; i++) {
      var use = btns[i].querySelector('svg use');
      if (use && /thumbs-up/.test(use.getAttribute('xlink:href') || '')) return btns[i];
    }
    return btns[0] || null;
  }

  function ensureSiteComposerCollapsed(cb) {
    var wrap = document.querySelector('.link-reply');
    if (!wrap || wrap.classList.contains('collapse')) { cb(); return; }
    var cancel = wrap.querySelector('.link-reply__menu-btn.hb-color__btn--cancel');
    if (cancel) cancel.click();
    setTimeout(cb, 160);
  }

  function updatePostLikeUI() {
    var post = state.post;
    var btn = document.querySelector('#fs-chat .fs-post-like');
    if (!post || !btn) return;
    btn.classList.toggle('fs-liked', !!post.awardLiked);
    var span = btn.querySelector('span');
    if (span) span.textContent = post.awardUp > 0 ? String(post.awardUp) : '点赞';
  }

  function togglePostLike() {
    var post = state.post;
    if (!post || state.postLikeBusy) return;
    if (!requireAuth()) return;
    state.postLikeBusy = true;
    ensureSiteComposerCollapsed(function () {
      if (state.post !== post) { state.postLikeBusy = false; return; }
      var siteBtn = sitePostLikeButton();
      if (!siteBtn) {
        state.postLikeBusy = false;
        toast('点赞组件未就绪，请稍后重试');
        return;
      }
      var wasLiked = !!post.awardLiked;
      var oldUp = Number(post.awardUp || 0);
      state.pendingPostLike = { post: post, wasLiked: wasLiked, up: oldUp };
      post.awardLiked = !wasLiked;
      post.awardUp = Math.max(0, oldUp + (wasLiked ? -1 : 1));
      updatePostLikeUI();
      siteBtn.click();
      clearTimeout(state.postLikeTimer);
      state.postLikeTimer = setTimeout(function () {
        if (!state.pendingPostLike) return;
        var p = state.pendingPostLike;
        state.pendingPostLike = null;
        state.postLikeBusy = false;
        p.post.awardLiked = p.wasLiked;
        p.post.awardUp = p.up;
        if (state.post === p.post) updatePostLikeUI();
        toast('点赞超时，请重试');
      }, 8000);
    });
  }

  function ingestAward(json) {
    var p = state.pendingPostLike;
    if (!p) return;
    state.pendingPostLike = null;
    clearTimeout(state.postLikeTimer);
    state.postLikeBusy = false;
    var ok = !json || !json.status || json.status === 'ok';
    if (ok) {
      if (state.post === p.post) updatePostLikeUI();
      return;
    }
    p.post.awardLiked = p.wasLiked;
    p.post.awardUp = p.up;
    if (state.post === p.post) updatePostLikeUI();
    toast((json && json.msg) || '点赞失败，请先登录');
  }

  function renderPost(force) {
    var post = state.post;
    if (!post) return;
    var chat = ensureChat();
    if (!chat) return;
    var key = 'post|' + post.id + '|' + state.comments.length;
    if (!force && state.postKey === key) return;
    state.postKey = key;
    state.captchaId = '';
    state.previewId = '';
    state.homeKey = '';
    state.emptyKey = '';
    state.loadingKey = '';
    if (state.replyTarget && state.replyTarget.postId !== post.id) state.replyTarget = null;
    chatHeader({ name: post.name, color: post.color }, post.title, (post.topic ? post.topic + ' · ' : '') + post.comments + ' 条评论', true);
    setComposer(chat, composerPlaceholder(), sendComment);
    var composerInput = chat.querySelector('.fs-composer-input');
    if (composerInput && state.composerPostId !== post.id) {
      composerInput.value = '';
      state.composerPostId = post.id;
    }

    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    if (post.created) body.appendChild(el('div', 'fs-system', fmtTime(post.created) + ' · 来自小黑盒'));

    var author = identityFor('user|' + post.uid);
    var msg = el('div', 'fs-msg');
    var postAvatar = avatarNode(author, 'fs-msg-avatar');
    postAvatar.title = '查看主页';
    postAvatar.addEventListener('click', function (e) {
      e.stopPropagation();
      openProfile(post.uid);
    });
    msg.appendChild(postAvatar);
    var main = el('div', 'fs-msg-main');
    var name = el('div', 'fs-msg-name');
    name.appendChild(el('b', null, author.name));
    if (post.ip) name.appendChild(el('span', 'fs-ip', post.ip));
    name.appendChild(el('time', null, post.time || ''));
    main.appendChild(name);
    var text = el('div', 'fs-msg-text');
    (post.text || post.title).split('\n').forEach(function (line) {
      if (line.trim()) text.appendChild(el('p', null, line));
    });
    main.appendChild(text);
    (post.images || []).forEach(function (src) {
      main.appendChild(buildHiddenImage(src));
    });
    if (post.topic) {
      var chip = el('span', 'fs-topic', post.topic);
      main.appendChild(chip);
    }
    var actions = el('div', 'fs-post-actions');
    var likeBtn = el('button', 'fs-post-like' + (post.awardLiked ? ' fs-liked' : ''));
    likeBtn.innerHTML = ICONS.like + '<span>' + (post.awardUp > 0 ? post.awardUp : '点赞') + '</span>';
    likeBtn.addEventListener('click', togglePostLike);
    actions.appendChild(likeBtn);
    main.appendChild(actions);
    msg.appendChild(main);
    body.appendChild(msg);

    body.appendChild(el('div', 'fs-divider', '全部评论 ' + post.comments));
    if (!state.comments.length) {
      body.appendChild(el('div', 'fs-system', '还没有评论'));
    } else {
      state.comments.forEach(function (floor) {
        body.appendChild(buildComment(floor));
      });
    }
    body.scrollTop = 0;
  }

  /* ── 个人主页 ── */

  function fmtCount(n) {
    n = Number(n) || 0;
    if (n >= 10000) {
      var v = n / 10000;
      return (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + '万';
    }
    return String(n);
  }

  function openProfile(uid) {
    uid = String(uid || '');
    if (!uid) return;
    var href = '/app/user/profile/' + uid;
    if (!pushPostByRouter(href)) location.href = href;
  }

  function personaAvatar(p, cls) {
    var node = avatarNode(p.identity || identityFor('user|' + p.uid), cls);
    if (p.avatar) {
      node.textContent = '';
      node.style.background = '#333 url("' + String(p.avatar).replace(/"/g, '%22') + '") center/cover no-repeat';
    }
    return node;
  }

  function ingestProfileInfo(json) {
    var r = json && json.result;
    var a = r && r.account_detail;
    if (!a) return;
    var uid = String(a.userid || '');
    if (!uid || (state.profileUid && uid !== state.profileUid)) return;
    var bbs = a.bbs_info || {};
    state.profile = {
      uid: uid,
      name: plainText(a.username || '') || identityFor('user|' + uid).name,
      avatar: a.avatar || '',
      signature: plainText(a.signature || ''),
      ip: plainText(a.ip_location || ''),
      level: Number((a.level_info && a.level_info.level) || 0),
      fans: Number(bbs.fan_num || 0),
      follow: Number(bbs.follow_num || 0),
      posts: Number(bbs.post_link_num || 0),
      identity: identityFor('user|' + uid),
    };
    state.profileLoading = '';
    clearTimeout(state.profileTimer);
    renderProfile();
  }

  function ingestProfileEvents(json) {
    var r = json && json.result;
    var moments = r && r.moments;
    if (!moments) return;
    var list = Array.isArray(moments)
      ? moments
      : Object.keys(moments).sort(function (a, b) { return Number(a) - Number(b); }).map(function (k) { return moments[k]; });
    var posts = [];
    list.forEach(function (raw) {
      var uid = String((raw && raw.userid) || '');
      if (state.profileUid && uid && uid !== state.profileUid) return;
      var item = normalizeLink(raw);
      if (!item) return;
      state.byId[item.id] = item;
      posts.push(item);
    });
    state.profilePosts = posts;
    state.profileLastval = String(r.lastval || '');
    state.profileKey = '';
    renderProfile();
  }

  function replayProfile() {
    var store = window.__xhhApiData || {};
    (store.profile || []).forEach(function (x) { ingestProfileInfo(x.data); });
    (store.profileEvents || []).forEach(function (x) { ingestProfileEvents(x.data); });
  }

  function requestProfile(uid, immediate) {
    uid = String(uid || '');
    if (!uid) return false;
    if (state.profileLoading === uid && !immediate) return false;
    state.profileLoading = uid;
    clearTimeout(state.profileTimer);
    replayProfile();
    if (state.profile && state.profile.uid === uid) {
      state.profileLoading = '';
      return true;
    }
    if (immediate && typeof window.__xhhProfile === 'function') window.__xhhProfile(uid);
    state.profileTimer = setTimeout(function () {
      if (state.profileLoading !== uid) return;
      if (typeof window.__xhhProfile === 'function') window.__xhhProfile(uid);
    }, 2500);
    return false;
  }

  function renderProfile() {
    if (!/\/app\/user\/profile\//.test(location.pathname)) return;
    var chat = ensureChat();
    if (!chat) return;
    state.replyTarget = null;
    var p = state.profile;
    if (!p) {
      showRightLoading(null);
      return;
    }
    var key = 'profile|' + p.uid + '|' + state.profilePosts.length;
    if (state.profileKey === key) return;
    state.profileKey = key;
    state.homeKey = '';
    state.postKey = '';
    state.emptyKey = '';
    state.loadingKey = '';
    state.captchaId = '';
    state.previewId = '';
    chatHeader(p.identity, p.name, 'Lv.' + (p.level || 1) + ' · 粉丝 ' + fmtCount(p.fans) + ' · 帖子 ' + fmtCount(p.posts), true);
    var av = chat.querySelector('.fs-chat-avatar');
    if (av) {
      if (p.avatar) {
        av.textContent = '';
        av.style.background = '#333 url("' + String(p.avatar).replace(/"/g, '%22') + '") center/cover no-repeat';
      } else {
        av.textContent = p.identity.name;
        av.style.background = p.identity.color;
      }
    }
    setComposer(chat, '', null);
    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    body.appendChild(el('div', 'fs-system', '个人主页'));
    if (p.signature) body.appendChild(el('div', 'fs-profile-bio', p.signature));
    body.appendChild(el('div', 'fs-divider', 'TA 的帖子 ' + fmtCount(p.posts || state.profilePosts.length)));
    if (!state.profilePosts.length) {
      body.appendChild(el('div', 'fs-system', '还没有内容'));
    } else {
      state.profilePosts.forEach(function (item) {
        body.appendChild(buildProfileItem(p, item));
      });
    }
    body.scrollTop = 0;
  }

  function buildProfileItem(p, item) {
    var box = el('div', 'fs-comment fs-profile-item');
    var row = el('div', 'fs-comment-row');
    row.appendChild(personaAvatar(p, 'fs-comment-avatar'));
    var main = el('div', 'fs-comment-main');
    var head = el('div', 'fs-comment-head');
    head.appendChild(el('b', null, p.name));
    if (item.time) head.appendChild(el('time', null, item.time));
    if (item.topic) head.appendChild(el('span', 'fs-comment-ip', item.topic));
    main.appendChild(head);
    main.appendChild(el('div', 'fs-comment-text fs-profile-item-text', item.title || item.preview || ''));
    if (item.preview && item.preview !== item.title) {
      main.appendChild(el('div', 'fs-comment-text fs-profile-item-desc', item.preview));
    }
    if (item.comments) main.appendChild(el('div', 'fs-profile-item-meta', item.comments + ' 条评论'));
    row.appendChild(main);
    box.appendChild(row);
    box.addEventListener('click', function () { selectItem(item, true); });
    return box;
  }

  function refreshCurrentView() {
    var path = location.pathname;
    if (/\/app\/user\/profile\//.test(path)) {
      var uid = state.profileUid || (path.match(/\/app\/user\/profile\/(\d+)/) || [])[1];
      if (uid) {
        state.profile = null;
        state.profileKey = '';
        state.profileLoading = '';
        replayProfile();
        if (!state.profile) {
          requestProfile(uid, true);
          showRightLoading(null);
          toast('正在刷新主页…');
        } else {
          toast('已刷新');
        }
      }
      return;
    }
    if (/\/app\/bbs\/link\//.test(path)) {
      renderPost(true);
      toast('已刷新');
      return;
    }
    refreshFeed();
  }

  function paintCommentLike(btn, c) {
    if (!btn || !c) return;
    btn.classList.toggle('fs-liked', !!c.liked);
    var span = btn.querySelector('span');
    if (span) span.textContent = String(c.up || 0);
  }

  function toggleCommentLike(floor, btn) {
    var c = floor && floor.main;
    if (!c || state.commentLikeBusy) return;
    if (!requireAuth()) return;
    var siteBtn = document.querySelector('.link-comment__comment-item[data-comment-id="' + c.id + '"] .like-box');
    if (!siteBtn) {
      toast('点赞组件未就绪，请稍后重试');
      return;
    }
    state.commentLikeBusy = true;
    var wasLiked = !!c.liked;
    var oldUp = Number(c.up || 0);
    state.pendingCommentLike = { c: c, wasLiked: wasLiked, up: oldUp, id: c.id };
    c.liked = !wasLiked;
    c.up = Math.max(0, oldUp + (wasLiked ? -1 : 1));
    paintCommentLike(btn, c);
    siteBtn.click();
    clearTimeout(state.commentLikeTimer);
    state.commentLikeTimer = setTimeout(function () {
      if (!state.pendingCommentLike) return;
      var p = state.pendingCommentLike;
      state.pendingCommentLike = null;
      state.commentLikeBusy = false;
      p.c.liked = p.wasLiked;
      p.c.up = p.up;
      paintCommentLike(document.querySelector('.fs-comment[data-floor-id="' + p.id + '"] .fs-comment-like'), p.c);
      toast('点赞超时，请重试');
    }, 8000);
  }

  function ingestSupport(json) {
    var p = state.pendingCommentLike;
    if (!p) return;
    state.pendingCommentLike = null;
    clearTimeout(state.commentLikeTimer);
    state.commentLikeBusy = false;
    var ok = !json || !json.status || json.status === 'ok';
    if (ok) {
      paintCommentLike(document.querySelector('.fs-comment[data-floor-id="' + p.id + '"] .fs-comment-like'), p.c);
      return;
    }
    p.c.liked = p.wasLiked;
    p.c.up = p.up;
    paintCommentLike(document.querySelector('.fs-comment[data-floor-id="' + p.id + '"] .fs-comment-like'), p.c);
    toast((json && json.msg) || '点赞失败，请先登录');
  }

  function buildComment(floor) {
    var c = floor.main;
    var box = el('div', 'fs-comment');
    box.dataset.floorId = c.id;
    box.dataset.index = String(floor.index);
    var row = el('div', 'fs-comment-row');
    var cAvatar = avatarNode({ name: c.name, color: c.color }, 'fs-comment-avatar');
    cAvatar.title = '查看主页';
    cAvatar.addEventListener('click', function (e) {
      e.stopPropagation();
      openProfile(c.uid);
    });
    row.appendChild(cAvatar);
    var main = el('div', 'fs-comment-main');
    var head = el('div', 'fs-comment-head');
    head.appendChild(el('b', null, c.name));
    if (c.author) head.appendChild(el('span', 'fs-author-tag', '作者'));
    head.appendChild(el('time', null, c.time || ''));
    if (c.ip) head.appendChild(el('span', 'fs-comment-ip', c.ip));
    main.appendChild(head);
    main.appendChild(el('div', 'fs-comment-text', c.text));
    var like = el('button', 'fs-comment-like' + (c.liked ? ' fs-liked' : ''));
    like.innerHTML = ICONS.like + '<span>' + (c.up || 0) + '</span>';
    like.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleCommentLike(floor, like);
    });
    row.appendChild(like);
    row.appendChild(main);
    box.appendChild(row);

    if (floor.replies.length || floor.hasMore) {
      var sub = el('div', 'fs-replies');
      floor.replies.forEach(function (r) {
        var line = el('div', 'fs-reply');
        line.appendChild(el('b', null, r.name));
        if (r.author) line.appendChild(el('span', 'fs-author-tag', '作者'));
        line.appendChild(el('span', 'fs-reply-text', r.text));
        sub.appendChild(line);
      });
      if (floor.hasMore || floor.childNum > floor.replies.length) {
        var more = el('button', 'fs-reply-more', '查看全部 ' + (floor.childNum || floor.replies.length) + ' 条回复');
        more.addEventListener('click', function () { loadMoreReplies(floor, more); });
        sub.appendChild(more);
      }
      box.appendChild(sub);
    }
    box.addEventListener('click', function (e) {
      if (e.target.closest('.fs-comment-like, .fs-comment-avatar, .fs-replies')) return;
      startReply(floor);
    });
    return box;
  }

  function loadMoreReplies(floor, btn) {
    var rootId = floor.main.id;
    if (!rootId || loadingReplies[rootId]) return;
    var tries = 0;
    btn.disabled = true;
    btn.textContent = '加载中…';
    loadingReplies[rootId] = setTimeout(function () {
      delete loadingReplies[rootId];
      btn.disabled = false;
      btn.textContent = '查看全部 ' + (floor.childNum || floor.replies.length) + ' 条回复';
      toast('回复加载超时，请重试');
    }, 9000);
    function attempt() {
      var siteItem = document.querySelector('.link-comment__comment-item[data-comment-id="' + rootId + '"]');
      var siteBtn = siteItem && siteItem.querySelector('.comment-children__load-all');
      if (siteBtn) {
        siteBtn.click();
        return;
      }
      tries++;
      if (tries < 10) setTimeout(attempt, 300);
    }
    attempt();
  }

  function buildPanic() {
    if (document.getElementById('fs-panic') || !document.body) return;
    var p = el('div');
    p.id = 'fs-panic';
    p.innerHTML = [
      '<div class="fs-panic-top"><span class="fs-dot"></span><span>XHH Desk · 云文档</span></div>',
      '<div class="fs-panic-wrap">',
      '<div class="fs-panic-side">',
      '<div class="fs-side-item fs-side-active">最近访问</div>',
      '<div class="fs-side-item">我的文档</div>',
      '<div class="fs-side-item">共享空间</div>',
      '<div class="fs-side-item">知识库</div>',
      '<div class="fs-side-title">产品中心</div>',
      '<div class="fs-side-item fs-side-active">2026 Q4 产品周报</div>',
      '<div class="fs-side-item">需求评审记录</div>',
      '<div class="fs-side-item">版本发布计划</div>',
      '</div>',
      '<div class="fs-panic-body"><div class="fs-panic-doc">',
      '<div class="fs-panic-crumb">云文档 / 产品中心 / 2026 Q4</div>',
      '<h1>2026 Q4 产品周报</h1>',
      '<div class="fs-panic-meta">李明 · 2026-12-10 10:24 · 12 人已读</div>',
      '<p>本周重点：完成 Q4 版本评审材料整理，推进核心链路的体验优化，并同步下周迭代排期。</p>',
      '<h2>一、本周进展</h2>',
      '<ul><li>完成需求评审 3 场，输出纪要并归档。</li><li>核心页面加载耗时下降 18%，灰度覆盖 40%。</li><li>与设计、后端对齐下个版本的接口与验收标准。</li></ul>',
      '<h2>二、风险与依赖</h2>',
      '<p>数据看板依赖的指标口径仍在确认中，预计周三前给出结论；灰度期间需关注异常率曲线。</p>',
      '<h2>三、下周计划</h2>',
      '<ul><li>完成灰度全量，补齐监控与告警。</li><li>启动下一轮需求收集与优先级评估。</li></ul>',
      '</div></div></div>',
      '<div class="fs-panic-hint">⌘⇧H 返回</div>',
    ].join('');
    document.body.appendChild(p);
  }

  function togglePanic(force) {
    if (!document.body) return;
    var on = typeof force === 'boolean' ? force : !document.body.classList.contains('fs-panic');
    document.body.classList.toggle('fs-panic', on);
  }

  function ensureSiteBack() {
    if (document.getElementById('fs-site-back')) return;
    var b = el('button', null, '返回应用视图');
    b.id = 'fs-site-back';
    b.addEventListener('click', function () {
      document.body.classList.remove('fs-show-site');
      location.reload();
    });
    document.body.appendChild(b);
  }

  function ensureCover() {
    if (document.getElementById('fs-cover') || !document.body) return;
    var cover = el('div');
    cover.id = 'fs-cover';
    document.body.appendChild(cover);
  }

  function ensureProfile() {
    if (document.getElementById('fs-profile') || !document.body) {
      updateProfile();
      return;
    }
    var box = el('div');
    box.id = 'fs-profile';
    box.innerHTML = [
      '<div class="fs-profile-head">',
      '<span class="fs-profile-avatar">我</span>',
      '<div class="fs-profile-meta"><b>我</b><small class="fs-profile-status"></small></div>',
      '</div>',
      '<button data-act="login">登录 / 切换账号</button>',
      '<button data-act="reload">刷新数据</button>',
      '<button data-act="close">关闭</button>',
    ].join('');
    box.addEventListener('click', function (e) {
      e.stopPropagation();
      var btn = e.target.closest('button');
      if (!btn) return;
      var act = btn.dataset.act;
      if (act === 'login') {
        box.classList.remove('fs-show');
        if (typeof window.__xhhOpenLogin === 'function') window.__xhhOpenLogin();
        else toast('登录窗口未就绪，请重启应用');
      } else if (act === 'reload') {
        location.reload();
      } else if (act === 'close') {
        box.classList.remove('fs-show');
      }
    });
    document.body.appendChild(box);
    document.addEventListener('click', function () { box.classList.remove('fs-show'); }, true);
    updateProfile();
  }

  function updateProfile() {
    var box = document.getElementById('fs-profile');
    if (!box) return;
    var status = box.querySelector('.fs-profile-status');
    if (status) status.textContent = state.authed ? '已登录 · 数据已同步' : '未登录 · 使用访客数据';
    var loginBtn = box.querySelector('button[data-act="login"]');
    if (loginBtn) loginBtn.textContent = state.authed ? '切换账号' : '登录小黑盒';
  }

  function toggleProfile(force) {
    ensureProfile();
    var box = document.getElementById('fs-profile');
    if (!box) return;
    var show = typeof force === 'boolean' ? force : !box.classList.contains('fs-show');
    box.classList.toggle('fs-show', show);
    if (show) updateProfile();
  }

  function toast(text) {
    var node = document.getElementById('fs-toast');
    if (!node) {
      node = el('div');
      node.id = 'fs-toast';
      document.body.appendChild(node);
    }
    node.textContent = text;
    node.classList.add('fs-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { node.classList.remove('fs-show'); }, 1800);
  }

  function renderBlocked(path, reason) {
    var chat = ensureChat();
    if (!chat) return;
    var key = 'blocked|' + path;
    if (state.emptyKey === key) return;
    state.emptyKey = key;
    state.captchaId = '';
    state.previewId = '';
    state.homeKey = '';
    state.postKey = '';
    state.loadingKey = '';
    chatHeader(identityFor('blocked'), '已拦截原页面', reason || '不在适配范围', true);
    setComposer(chat, '', null);
    var body = chat.querySelector('.fs-chat-body');
    body.innerHTML = '';
    var box = el('div', 'fs-empty');
    box.innerHTML = '<div class="fs-empty-icon">' + ICONS.check + '</div>';
    box.appendChild(el('div', 'fs-empty-title', '这个页面暂未适配'));
    box.appendChild(el('div', 'fs-empty-sub', path || ''));
    var btn = el('button', 'fs-captcha-btn', '返回消息');
    btn.addEventListener('click', function () { location.href = '/app/bbs/home'; });
    box.appendChild(btn);
    body.appendChild(box);
  }

  /* ── 路由 / 观察 ───────────────── */

  function route() {
    if (!document.body) return;
    document.documentElement.classList.add('fs-skin');
    buildRail();
    buildNav();
    buildPanic();
    ensureSiteBack();
    ensureCover();
    ensureProfile();
    ensureList();
    ensureChat();
    ensureSplitters();
    ensureDebug();

    var path = location.pathname;
    var isPost = /\/app\/bbs\/link\//.test(path);
    var isProfile = /\/app\/user\/profile\/(\d+)/.test(path);
    var isCommunity = /\/app\/bbs\//.test(path) && !isPost;
    document.documentElement.classList.toggle('fs-community', isCommunity);
    document.documentElement.classList.toggle('fs-post', isPost);
    document.documentElement.classList.toggle('fs-profile', isProfile);
    document.documentElement.classList.toggle('fs-blocked', !isPost && !isCommunity && !isProfile);

    if (state.wasProfile && !isProfile && typeof window.__xhhSearchReset === 'function') {
      window.__xhhSearchReset();
    }
    state.wasProfile = isProfile;

    if (!isPost && !isCommunity && !isProfile) {
      renderBlocked(path, '站内其他页面已被拦截');
      updateSelected();
      if (document.title !== 'XHH Desk') document.title = 'XHH Desk';
      return;
    }

    if (isProfile) {
      var puid = (path.match(/\/app\/user\/profile\/(\d+)/) || [])[1] || '';
      if (puid && puid !== state.profileUid) {
        state.profileUid = puid;
        state.profile = null;
        state.profilePosts = [];
        state.profileKey = '';
        state.profileLoading = '';
      }
      if (state.profile && state.profile.uid === state.profileUid) {
        renderProfile();
      } else {
        if (!requestProfile(state.profileUid)) showRightLoading(null);
      }
      updateSelected();
      if (document.title !== 'XHH Desk') document.title = 'XHH Desk';
      return;
    }

    if (isPost && state.captchaId && state.captchaId === currentPostId()) {
      updateSelected();
      if (document.title !== 'XHH Desk') document.title = 'XHH Desk';
      return;
    }

    if (state.nav === '消息') {
      if (isPost) {
        var id = currentPostId();
        if (state.post && state.post.id === id) {
          renderPost(false);
        } else if (state.previewId === id) {
          // 先保留当前会话的本地预览，等 tree 接口回来再替换，避免白屏/闪动
        } else {
          var cached = state.byId[id];
          if (cached) {
            state.current = cached;
            renderHomeChat(cached, true);
            state.previewId = id;
          } else {
            showRightLoading(state.current);
          }
        }
      } else if (isCommunity) {
        var item = state.current || state.feed[0];
        if (item) {
          state.current = item;
          renderHomeChat(item, false);
        } else {
          showRightLoading(null);
        }
      }
    }
    updateSelected();
    if (document.title !== 'XHH Desk') document.title = 'XHH Desk';
  }

  function apply() {
    if (!document.body) return;
    document.documentElement.classList.toggle('fs-noimg', !SHOW_IMAGES);
    route();
    lastPath = location.pathname;
  }

  function schedule() {
    clearTimeout(schedule._t);
    schedule._t = setTimeout(apply, 160);
  }

  function watch() {
    if (observer) return;
    observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setInterval(function () {
      if (location.pathname !== lastPath) apply();
    }, 900);
  }

  window.addEventListener('xhh-api', function (ev) {
    var d = ev.detail || {};
    if (d.kind === 'feed') ingestFeed(d.data);
    else if (d.kind === 'tree') ingestTree(d.data);
    else if (d.kind === 'sub') ingestSub(d.data, d.url);
    else if (d.kind === 'create') ingestCreate(d.data);
    else if (d.kind === 'award') ingestAward(d.data);
    else if (d.kind === 'support') ingestSupport(d.data);
    else if (d.kind === 'search') ingestSearch(d.data, d.url);
    else if (d.kind === 'profile') ingestProfileInfo(d.data);
    else if (d.kind === 'profileEvents') ingestProfileEvents(d.data);
    else if (d.kind === 'auth') {
      state.authKnown = true;
      state.authed = !!(d.data && d.data.status !== 'login');
      updateProfile();
    }
  });

  window.addEventListener('xhh-blocked', function (ev) {
    var url = (ev.detail && ev.detail.url) || '';
    var path = url;
    try { path = new URL(url, location.origin).pathname; } catch (e) {}
    toast('已拦截站内跳转：' + path);
  });

  function replayApi() {
    var store = window.__xhhApiData;
    if (!store) return;
    (store.feed || []).forEach(function (x) { ingestFeed(x.data); });
    (store.tree || []).forEach(function (x) { ingestTree(x.data); });
    (store.profile || []).forEach(function (x) { ingestProfileInfo(x.data); });
    (store.profileEvents || []).forEach(function (x) { ingestProfileEvents(x.data); });
    (store.auth || []).forEach(function (x) {
      state.authKnown = true;
      state.authed = !!(x.data && x.data.status !== 'login');
    });
    updateProfile();
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var a = target.closest('a[href]');
    if (!a) return;
    if (a.closest('#fs-rail, #fs-nav, #fs-list, #fs-chat, #fs-profile, #fs-panic, #fs-site-back')) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || /^javascript:/i.test(href)) return;
    var path = href;
    try { path = new URL(href, location.origin).pathname; } catch (err) { return; }
    if (path.indexOf('/app/bbs/') === 0) return;
    e.preventDefault();
    e.stopPropagation();
    toast('该页面已拦截，不跳出应用视图');
  }, true);

  window.addEventListener('keydown', function (e) {
    var mod = e.metaKey || e.ctrlKey;
    if (mod && !e.shiftKey && e.code === 'KeyK') {
      e.preventDefault();
      e.stopPropagation();
      var palette = document.getElementById('fs-search-palette');
      if (palette && palette.classList.contains('fs-show')) closeSearch();
      else openSearch();
    } else if (mod && e.shiftKey && e.code === 'KeyR') {
      e.preventDefault();
      e.stopPropagation();
      refreshFeed();
    } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === 'KeyH') {
      e.preventDefault();
      e.stopPropagation();
      togglePanic();
    } else if (e.key === 'Escape') {
      var sp = document.getElementById('fs-search-palette');
      if (sp && sp.classList.contains('fs-show')) {
        e.preventDefault();
        e.stopPropagation();
        closeSearch();
      } else if (document.body && document.body.classList.contains('fs-panic')) {
        togglePanic(false);
      }
    }
  }, true);

  loadLayout();
  applyLayout();
  loadDebugSettings();
  window.addEventListener('resize', applyLayout);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { loadFeedCache(); loadViewed(); replayApi(); apply(); watch(); });
  } else {
    loadFeedCache();
    loadViewed();
    replayApi();
    apply();
    watch();
  }
})();
