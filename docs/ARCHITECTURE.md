# 小黑盒 × 飞书壳 · 架构与开发方案

> 版本：v0.20（草案，可执行）
> 更新：2026-12-10
> 适用工程：`xhh-desk`
> 维护约定：接口字段、视觉 token、交互规则变化时，必须同步更新本文对应章节和末尾「变更记录」。

---

## 0. 一句话结论

把现在的「在远端小黑盒页面里改样式」改成：

**可见的本地飞书渲染器（前端） + 隐藏的数据源窗口（采集） + 主进程本地 BFF（归一化/缓存/调度）**

小黑盒页面只负责发真实请求、处理登录和验证码；飞书界面完全由本地代码渲染。这样数据格式和 UI 样式彻底解耦，还原度才有办法持续逼近。

---

## 1. 背景与痛点

### 1.1 现状

- Electron 直接加载 `https://www.xiaoheihe.cn/app/bbs/home`。
- `preload.js` 拦截 `/bbs/app/feeds`、`/bbs/app/link/tree`。
- `skin.js` 把接口数据归一化后，仍在**站点页面里**插入仿飞书 DOM。
- `skin.css` 一边覆盖站点样式，一边画飞书界面。

### 1.2 两个根因

1. **数据没有真正分层**：早期直接拿站点 DOM 套样式，后来虽然接了接口，但列表、帖子、评论仍和站点页面共存，字段映射、空值、表情码、楼层结构都在渲染时临时处理。
2. **视觉还原靠补丁**：站点自带字号、行高、圆角、层叠上下文、固定定位、白色背景，靠 `!important` 一层层压，永远有漏网样式，也无法系统对照真飞书校准。

### 1.3 结论

- 不再以站点 DOM 作为 UI 基础。
- 数据源、领域模型、渲染器、样式 token 四层分离。
- 视觉还原必须有「基准截图 → token → 组件 → 截图对比」的闭环。

---

## 2. 目标与非目标

### 2.1 目标

- 首页消息列表、帖子详情、评论/楼中楼、加载态、登录/验证码，全部由本地渲染器绘制。
- 小黑盒接口变化时，只改数据适配器，不动 UI。
- 飞书样式变化时，只改 token/组件，不动数据层。
- 切换左侧分组、会话、帖子时，列表不重建、不闪、不跳位。
- 所有加载只在右侧内容区；列表内不出现登录入口。
- 建立可重复的视觉校准和回归流程。

### 2.2 非目标

- 不绕过腾讯验证码；验证码和登录都交给用户在数据源窗口中手动完成。
- 不做云端服务、不做多设备同步（本期）。
- 不追求 100% 像素级复制飞书全部功能，只覆盖「消息 / 会话 / 帖子 / 评论」这条主链路。
- 不修改小黑盒服务端，不重放/伪造签名参数。

---

## 3. 总体架构

```mermaid
flowchart LR
  U[用户] --> R

  subgraph Electron["Electron 应用（本地）"]
    R["可见渲染器<br/>Vue 3 + TS<br/>飞书 UI"]
    M["主进程 / 本地 BFF<br/>IPC Hub · 归一化 · 缓存 · 调度"]
    S["隐藏数据源窗口<br/>小黑盒页面 + 采集 Preload"]
    C[("本地缓存<br/>feed / post / comments")]
    R <-->|"IPC：命令 / 事件"| M
    M <-->|"IPC / executeJavaScript"| S
    M <--> C
  end

  S <-->|"真实请求 / Cookie / 验证码"| X[小黑盒站点与 API]
  U -. "登录 / 验证码时临时展示" .-> S
```

### 3.1 三个进程角色

| 角色 | 职责 | 不做什么 |
|---|---|---|
| 可见渲染器（前端） | 飞书布局、组件、交互、虚拟列表、状态展示 | 不直接访问小黑盒、不处理签名、不碰站点 DOM |
| 主进程 / 本地 BFF（后端） | 窗口生命周期、IPC、字段归一化、缓存、分页调度、错误码、验证码/登录编排 | 不做 UI 绘制、不直接解析页面 HTML |
| 隐藏数据源窗口 | 加载小黑盒、携带 Cookie、让页面自己发请求、滚动加载、触发路由、展示登录/验证码 | 不做样式改造、不渲染飞书界面 |

### 3.2 为什么保留「隐藏窗口」而不是直接调 API

小黑盒请求带 `hkey`、`nonce`、`_rnd` 等签名参数，且依赖登录 Cookie 和验证码。签名由页面脚本生成，**不要尝试自己重算**。正确做法是让页面自己发请求，我们在网络层截获响应。

### 3.3 为什么不再注入站点 DOM

- 站点 CSS、层叠上下文、固定定位会持续污染飞书样式。
- 站点重新渲染会造成列表闪烁、错位、选中态丢失。
- 本地渲染器可测试、可截图对比、可独立热更新。
- 数据源窗口可以隐藏/重载，不影响用户看到的界面。

---

## 4. 关键数据流

### 4.1 首页列表

```mermaid
sequenceDiagram
  participant R as 渲染器
  participant M as 主进程 BFF
  participant S as 数据源窗口
  participant X as 小黑盒

  S->>X: 打开 /app/bbs/home
  X-->>S: /bbs/app/feeds 响应
  S->>M: source:feed(raw)
  M->>M: normalizeFeed + merge + cache
  M-->>R: feed:snapshot(items, cursor)
  R->>R: 虚拟列表渲染第一屏

  R->>M: feed:load-more
  M->>S: scrollToBottom()
  X-->>S: 下一页 /bbs/app/feeds
  S->>M: source:feed(raw, offset)
  M-->>R: feed:page(items, hasMore)
  R->>R: 追加行，不重建列表
```

### 4.2 打开帖子

```mermaid
sequenceDiagram
  participant R as 渲染器
  participant M as 主进程 BFF
  participant S as 数据源窗口
  participant X as 小黑盒

  R->>M: post:open(linkId)
  M->>R: post:loading(linkId)
  M->>S: navigate(/app/bbs/link/{id})
  X-->>S: /bbs/app/link/tree 响应
  S->>M: source:tree(raw)
  M->>M: normalizePost + normalizeComments
  M-->>R: post:data(post, floors, cursor)
  R->>R: 右栏渲染标题/正文/评论
```

### 4.3 验证码 / 登录

```mermaid
sequenceDiagram
  participant R as 渲染器
  participant M as 主进程 BFF
  participant S as 数据源窗口
  participant X as 小黑盒
  participant U as 用户

  X-->>S: status = show_captcha / login
  S->>M: source:status(captcha|login)
  M-->>R: source:status
  R->>R: 右栏显示「需要安全验证/登录」
  U->>R: 点击「显示验证页面」
  M->>S: show + focus
  U->>S: 手动完成验证/登录
  S->>M: source:status(ok)
  M->>S: refresh current page
  M-->>R: post:data / feed:snapshot
  M->>S: hide
```

原则：验证码只展示、不代过；登录只提供入口，不采集密码。

### 4.4 站内搜索

```mermaid
sequenceDiagram
  participant R as 渲染器
  participant M as 主进程 BFF
  participant S as 隐藏数据源
  participant X as 小黑盒

  R->>R: 输入关键词，先渲染本地缓存匹配（次要）
  R->>M: xhh:search(q)（400ms 防抖）
  M->>S: xhh:source-search(q)
  S->>S: 不在搜索页则 router push /app/search；已在搜索页则写入站点输入框并点搜索
  X-->>S: /bbs/app/api/general/search/v1（站点签名）
  S->>M: xhh:source-api(kind=search)
  M-->>R: xhh:api(kind=search)
  R->>R: 归一化 link 项，按 q 缓存并渲染「站内搜索」
```

- 同一 query 的结果在渲染器内缓存，重复搜索秒出；站点自身缓存导致不再发请求时也不会卡在 loading。
- 本地缓存结果降级为「本地缓存」分组，仅作即时补充；站内结果为主。
- 关闭面板时让隐藏数据源回到首页，恢复 feed 翻页能力。

---

## 5. 工程结构（目标）

```text
xhh-desk/
├─ docs/
│  └─ ARCHITECTURE.md          # 本文
├─ design/
│  ├─ tokens.json              # 颜色/字号/尺寸 token
│  └─ measurements.md          # 真飞书截图采样与校准记录
├─ src/
│  ├─ main/
│  │  ├─ main.ts               # app 生命周期
│  │  ├─ windows/visible.ts    # 可见渲染器窗口
│  │  ├─ windows/source.ts     # 隐藏数据源窗口
│  │  ├─ ipc/hub.ts            # IPC 路由与事件
│  │  ├─ source/controller.ts  # 导航 / 滚动 / 刷新 / 验证码编排
│  │  ├─ domain/               # 归一化（纯函数，可单测）
│  │  │  ├─ feed.ts
│  │  │  ├─ post.ts
│  │  │  ├─ comment.ts
│  │  │  ├─ identity.ts
│  │  │  └─ time.ts
│  │  ├─ cache/store.ts        # 内存 LRU + userData JSON 持久化
│  │  └─ security/policy.ts
│  ├─ preload/
│  │  ├─ renderer.ts           # contextBridge，白名单 API
│  │  └─ source.ts             # 在页面世界注入 fetch/XHR 钩子
│  ├─ shared/
│  │  ├─ contracts.ts          # IPC 通道与 payload 类型
│  │  ├─ model.ts              # FeedItem/Post/Comment/Status
│  │  └─ schema-version.ts
│  └─ renderer/
│     ├─ index.html
│     ├─ main.ts
│     ├─ App.vue
│     ├─ stores/
│     │  ├─ feed.ts
│     │  ├─ post.ts
│     │  └─ ui.ts
│     ├─ components/
│     │  ├─ AppShell.vue
│     │  ├─ RailNav.vue
│     │  ├─ GroupNav.vue
│     │  ├─ ConversationList.vue
│     │  ├─ ConversationRow.vue
│     │  ├─ Avatar.vue
│     │  ├─ UnreadBadge.vue
│     │  ├─ ChatHeader.vue
│     │  ├─ MessageList.vue
│     │  ├─ MessageItem.vue
│     │  ├─ CommentThread.vue
│     │  ├─ ReplyQuote.vue
│     │  ├─ Composer.vue
│     │  ├─ LoadingPane.vue
│     │  ├─ CaptchaPane.vue
│     │  └─ LoginPrompt.vue
│     └─ styles/
│        ├─ tokens.css
│        └─ app.css
└─ tests/
   ├─ fixtures/
   │  ├─ feed.sample.json
   │  └─ tree.sample.json
   ├─ unit/
   ├─ e2e/
   └─ visual/
```

### 5.1 当前文件 → 目标文件

| 当前 | 目标 | 说明 |
|---|---|---|
| `main.js` | `src/main/*` | 拆出窗口、IPC、缓存、策略 |
| `preload.js` | `src/preload/source.ts` | 只采集，不渲染 |
| `skin.js` | `src/main/domain/*` + `src/renderer/*` | 归一化进主进程，UI 进渲染器 |
| `skin.css` | `design/tokens.json` + `src/renderer/styles/*` | 站点覆盖样式全部废弃 |
| `sessionStorage` 缓存 | `src/main/cache/store.ts` | 渲染器重载不丢数据 |

---

## 6. 数据契约

### 6.1 领域模型

```ts
type ID = string;

interface Author {
  id: ID;
  displayName: string;      // 生成名，稳定映射
  color: string;            // 头像底色
  avatarUrl?: string;       // 预留；当前模式可关闭图片
}

interface FeedItem {
  id: ID;
  href: string;             // 永远由 id 生成 /app/bbs/link/{id}
  title: string;
  excerpt: string;
  topic?: string;
  author: Author;
  publishedAt: number;      // Unix 秒
  timeLabel: string;        // 展示用：HH:mm / 昨天 / 周一 / M月D日
  commentCount: number;
  unread: number;           // 合成字段，必须有注释说明
  synthetic: { unread: true; time: false };
}

interface Post {
  id: ID;
  title: string;
  paragraphs: string[];
  topic?: string;
  author: Author;
  publishedAt: number;
  ipLocation?: string;
  likeCount: number;
  commentCount: number;
  status: 'ok';
}

interface Comment {
  id: ID;
  author: Author;
  content: string;
  createdAt: number;
  ipLocation?: string;
  likeCount: number;
  isAuthor: boolean;
  floor: number;
}

interface CommentFloor {
  main: Comment;
  replies: Comment[];
  replyCount: number;
  hasMore: boolean;
}

interface Page<T> {
  items: T[];
  cursor?: string;
  hasMore: boolean;
}

type SourceStatus =
  | { kind: 'ok' }
  | { kind: 'login_required' }
  | { kind: 'captcha_required' }
  | { kind: 'rate_limited'; retryAfterMs: number }
  | { kind: 'schema_drift'; url: string }
  | { kind: 'error'; message: string };
```

### 6.2 字段映射规则

| 小黑盒字段 | 归一化 | 飞书展示 |
|---|---|---|
| `linkid` | `id` | 行 / 帖子主键 |
| `share_url` | **丢弃** | 永远用 `/app/bbs/link/{id}`，避免误跳分享页 |
| `title` 为空 | 用 `description` 前 40 字 | 会话标题 |
| `description` | 去 HTML/表情码/压缩空白 | 会话摘要、正文兜底 |
| `user.username` | 不直接展示 | 用 `identityFor('user:'+userid)` 生成两字名 |
| `create_at` | `publishedAt` | 按「今天/昨天/周X/日期」格式化 |
| `comment_num` | `commentCount` | 头部副标题、评论区分隔 |
| `topics[0].name` | `topic` | 常用条标签、正文话题 chip |
| `comments[].comment[]` | `CommentFloor` | 首条主评论 + 预览回复 |
| `has_more/child_num` | `hasMore/replyCount` | 「全部 N 条回复」 |

### 6.3 处理规则（必须在主进程统一做）

- 文本：去标签、反转义、去 `[cube_xxx]` 表情码、合并空行。
- 身份：`identityFor(scope:id)` 稳定生成颜色 + 两字名，禁止用展示名二次哈希。
- 时间：统一函数，禁止各组件自己 `new Date()`。
- 去重：feed 按 `id`，评论按 `commentid`，楼层按 `floor_num`。
- 版本：`schemaVersion = 'raw.v1'`；遇到未知结构不崩溃，标记 `schema_drift`。
- 合成字段：`unread` 是生成值，模型里显式标注 `synthetic`，避免误当真实数据。

---

## 7. 本地后端（主进程 BFF）设计

### 7.1 模块职责

| 模块 | 职责 |
|---|---|
| `windows/source.ts` | 创建隐藏窗口、共享 partition、`backgroundThrottling:false`、异常重建 |
| `source/controller.ts` | 打开首页、打开帖子、滚动加载、刷新、显示/隐藏验证码 |
| `domain/*` | 纯函数归一化，输入 raw JSON，输出领域模型 |
| `cache/store.ts` | feed 合并、post 缓存、评论楼层合并、TTL、LRU |
| `ipc/hub.ts` | 通道注册、参数校验、错误码、事件广播 |
| `security/policy.ts` | 导航白名单、窗口打开策略、权限申请拒绝 |

### 7.2 隐藏窗口生命周期

1. 应用启动即创建，`show:false`，加载首页。
2. 与可见窗口共用 `persist:xhh-desk` partition，登录态只维护一份。
3. 空闲 5 分钟暂停轮询；有命令时唤醒。
4. 验证码/登录时 `show()` + `focus()`，完成后 `hide()`。
5. 崩溃或空白页自动重建一次，仍失败则向渲染器发 `source:status(error)`。

### 7.3 IPC 通道

| 通道 | 方向 | Payload |
|---|---|---|
| `feed:snapshot` | M→R | `{ items: FeedItem[]; cursor?: string; hasMore: boolean }` |
| `feed:page` | M→R | `{ items: FeedItem[]; cursor?: string; hasMore: boolean }` |
| `feed:load-more` | R→M | `void` |
| `post:open` | R→M | `{ id: string }` |
| `post:loading` | M→R | `{ id: string }` |
| `post:data` | M→R | `{ post: Post; floors: CommentFloor[]; hasMore: boolean }` |
| `post:comments-more` | R→M | `{ id: string }` |
| `source:status` | M→R | `SourceStatus` |
| `source:show-verification` | R→M | `void` |
| `cache:invalidate` | R→M | `{ scope: 'feed' | 'post'; id?: string }` |
| `xhh:feed-more` | R→M | 请求下一页 feed（转发给隐藏源窗口） |
| `xhh:feed-refresh` | R→M | 手动刷新：重载隐藏源窗口首页，等待新的 feed 响应 |
| `xhh:search` | R→M | `{ q }`：站内搜索请求 |
| `xhh:search-reset` | R→M | 关闭搜索面板，让隐藏源窗口回到首页 |
| `xhh:source-search` | M→S | 隐藏源窗口执行站内搜索 |
| `xhh:source-home` | M→S | 隐藏源窗口回到首页 |
| `xhh:source-scroll` | M→S | 隐藏源窗口滚到列表底部 |
| `xhh:source-api` | S→M | 隐藏源窗口上报 feed/tree/auth/search 原始响应 |
| `xhh:api` | M→R | 主进程转发原始响应（`feed` / `tree` / `auth` / `sub` / `create` / `award` / `support` / `search`） |

约束：命令用 `invoke/handle`，事件用 `webContents.send`；payload 全部有 TS 类型和运行时校验。

### 7.4 缓存策略

- feed：内存 LRU 300 条 + `userData/cache/feed.json`；TTL 5 分钟，先展示旧数据再后台刷新。
- post：按 id 缓存，TTL 30 分钟；正文和评论分开存。
- 评论：按楼层合并，保留 `replyCount/hasMore`，不重复请求已加载页。
- 启动时先读缓存渲染骨架，再等数据源回填，避免白屏/闪烁。
- 缓存只存归一化后的模型，不存原始 HTML。

### 7.5 安全边界

- 渲染器：`contextIsolation:true`、`sandbox:true`、只暴露白名单 IPC。
- 数据源窗口：远程内容，不暴露 Node；preload 通过 `webFrame.executeJavaScript` 在页面世界装钩子，隔离世界只负责转发。
- 导航：只允许 `xiaoheihe.cn` / `max-c.com` / `static.max-c.com`，其余外链交给系统浏览器。
- 不记录账号密码、不持久化验证码、不重放签名 URL。

---

## 8. 前端（可见渲染器）设计

### 8.1 技术选型

- Vue 3 + TypeScript + Vite + Pinia。
- 不用重型 UI 组件库，避免二次覆盖；用 CSS Variables + 作用域样式保证像素可控。
- 长列表用虚拟滚动（`@tanstack/vue-virtual`），首屏 20 条，缓存 300 条不卡。
- 路由只需两态：`home` / `post/:id`，用内存状态而非 URL 驱动，避免站点路由干扰。

### 8.2 组件树

```text
AppShell
├─ RailNav                 # 功能栏：消息/豆包工作/日历...
├─ GroupNav                # 分组列：消息/未读/标记/...，可收起
├─ ConversationList        # 自绘会话列表
│  ├─ ListHeader           # 「消息」标题；分组栏收起时显示展开图标
│  ├─ FavoriteStrip        # 顶部常用头像
│  └─ ConversationRow × N  # Avatar + 标题/摘要/时间（未读红点暂停）
├─ Splitter × 3            # 栏间拖拽分隔条（rail|nav、nav|list、list|content）
└─ ContentPane
   ├─ ChatHeader
   ├─ MessageList
   │  ├─ SystemLine
   │  ├─ MessageItem       # 作者/正文/话题
   │  ├─ CommentDivider
   │  └─ CommentThread × N # 主评论 + ReplyQuote
   ├─ Composer
   ├─ LoadingPane
   ├─ CaptchaPane
   └─ LoginPrompt
```

### 8.3 状态

```ts
// stores/feed.ts
state = {
  items: FeedItem[],
  byId: Record<ID, FeedItem>,
  selectedId?: ID,
  cursor?: string,
  hasMore: boolean,
  status: 'idle' | 'loading' | 'done' | 'login_required',
}

// stores/post.ts
state = {
  currentId?: ID,
  posts: Record<ID, Post>,
  floors: Record<ID, CommentFloor[]>,
  status: 'idle' | 'loading' | 'ok' | 'captcha' | 'error',
}

// stores/ui.ts
state = { nav: string, rightPane: 'chat' | 'loading' | 'empty' | 'captcha', panic: boolean }
```

### 8.4 交互规则（硬约束）

1. 左侧导航切换**不触发页面导航**，只切换右栏状态；列表 DOM 和滚动位置保持。
2. 所有 loading 只在右栏；列表不出现 spinner、不出现登录行。
3. 列表分页由隐藏数据源窗口承接（滚动 `document.scrollingElement`），不依赖当前可见页面停在哪；访客到达上限时，右栏显示登录提示。
4. 选中行由 `selectedId` 驱动；从帖子返回首页时保留选中并滚到可见区域。
5. 切换会话先渲染本地预览（标题/摘要/卡片），再用站点 Vue Router `push` 复用 SPA 路由；禁止 `location.href` 整页刷新。帖子数据回来后再替换预览；无缓存才显示右栏 loading。
6. 验证码/登录只提供入口，不在应用内代填/代过。
7. 搜索 `⌘K` 以站内搜索为主：输入后 400ms 防抖，经主进程转发给隐藏数据源，由站点自己发 `/bbs/app/api/general/search/v1`；结果归一化后渲染。本地缓存匹配只作为「本地缓存」分组补充；同一 query 结果在渲染器内缓存，重复搜索秒出。
8. 手动刷新 `⌘⇧R` 或标题栏刷新按钮：重载隐藏数据源窗口，新条目先进入 `pendingNew`，顶部显示「N 条新内容」胶囊；点击后才并入列表并滚到顶部，避免列表跳动。
9. 楼中楼「查看全部 N 条回复」不在应用内拼签名请求：定位隐藏站点 DOM 中对应 `data-comment-id` 的 `.comment-children__load-all` 并触发点击，由站点自己发 `sub/comments` 请求；preload 回传后按 `root_comment_id` 合并、原地替换该楼层，保留滚动位置。
10. 打开过的帖子进入列表顶部横向「置顶队列」，按最近打开时间倒序，最多 20 个；队列固定展示「1 行完整（头像+标签）+ 1 行仅头像」，第三行起不渲染，不裁切、不内部滚动，宽度变化时按实际换行重算行归属。头像文字取帖子标题后两个字符（无标题回退姓名），下方标签仍是话题/姓名。左侧会话列表始终保持 feed 原顺序，不移动、不删除、不滚动。置顶项是快捷入口，也可以同时出现在下方列表中。置顶 id 存 `sessionStorage`，与列表缓存同生命周期。
11. 左侧列表滚到顶部后继续向上滚（滚轮累计约 80px）触发刷新：列表顶部出现加载圈；数据源重载首页，返回后用新一批条目**替换列表开头的一批**并停在顶部，不向上追加内容，因此不能继续往上滚。滚动接近底部仍会自动加载旧内容。
12. 发评论只复用站点编辑器：先展开隐藏站点评论框，把文本写入 ProseMirror（临时移出屏幕并 `visibility:visible` 以获得焦点），再点击站点「发送」；`/comment/create` 响应回传后把新楼层插入列表并更新计数。不做签名伪造。
13. 帖子点赞与评论点赞同样点击隐藏站点的对应按钮，触发 `/profile/award/link` 与 `/comment/support`；界面先乐观更新，再以接口 `status` 回滚/确认。未登录时拦截并打开登录窗口。
14. 站点会在运行时覆盖 `window.fetch` 与 `XMLHttpRequest.prototype`，preload 必须周期性重新挂钩；同一 URL 120ms 内的重复响应做去重。
15. 四栏布局统一用 CSS 变量（`--fs-rail-w` / `--fs-nav-w` / `--fs-list-w`）驱动左偏移与宽度；三条分隔条拖拽只改变量，落盘 `localStorage`。分组栏收起即把 `--fs-nav-w` 置 0，列表头出现展开图标；所有绝对定位面板都得随变量移动，禁止写死像素。
16. 会话行悬停 220ms 显示悬浮预览卡：完整标题 + 作者/时间/评论数 + 3 行摘要 + 帖子首图（来自 feed `imgs[0]`）；卡片只读、不拦截鼠标。右下角调试按钮打开悬浮面板，可切换「悬浮预览」与「无图模式」，配置存 `localStorage`。未读红点暂停展示，`unread` 仍是合成值。
17. 内容区图片（消息预览图、帖子正文图）默认隐藏：显示 160px 高模糊占位条，中间是「点击此处展示隐藏图片」按钮；点击后展示原图，右上角眼睛按钮可再次隐藏。帖子正文图来自 tree `link.text` 的 img 块与 `link.imgs`，仅接受 http(s) 地址，回退到 feed 首图。「无图模式」开启时整组内容图片不显示。
18. 个人主页：点击内容区头像（帖子作者、评论者、消息作者）跳 `/app/user/profile/{uid}`；归一化 `/bbs/app/profile/user/profile`（用户名/头像/签名/等级/粉丝/帖子数）与 `/bbs/app/profile/events`（moments）数据，用评论行样式渲染同一人的发言，条目标题可点回帖子；主页隐藏输入框，返回后恢复。
19. 内容区菜单键映射：群公告 = 后退，云文档 = 刷新（主页先重放已捕获数据，无缓存再请求），Pin = 前进；「消息」在主页时执行返回。刷新帖子时重绘当前缓存内容。
20. 四个栏的顶部空白区域都可拖动窗口：rail 整栏、分组题头、消息题头、聊天题头（标题区）为 drag；按钮、工具、列表等交互元素保持 no-drag。
21. 点击评论进入回复模式：定位隐藏站点对应 `data-comment-id` 的 `.comment-item__content` 并触发点击，让站点编辑器带上回复目标；底部同一个输入框占位改为「回复给 {名字}：」，Esc 取消并收起站点编辑器。发送复用站点编辑器；`/comment/create` 回传后按 `root_comment_id / replyid / 点击目标` 匹配楼层，把新回复并进楼中楼并更新楼数与总评论数。

### 8.5 原站防闪 / 防跳（必须遵守）

原站页面绝不能在主窗口里露出来，除非用户主动进入验证码/登录模式。实现分五层：

1. **文档开始即隐藏**：数据源 preload 在 document-start 注入 `#app { visibility:hidden }`，先于首帧生效，避免加载瞬间闪原站。
2. **全屏底垫**：主窗口常驻 `#fs-cover`（飞书底色，z-index 低于自绘面板），任何没被面板覆盖的缝隙也不会露出原站。
3. **页面级点击拦截**：捕获阶段拦截所有 `<a>`；只有 `/app/bbs/` 路由放行，用户主页、搜索、设置等一律 `preventDefault` 并 toast 提示。
4. **主进程导航拦截**：`will-navigate` 和 `setWindowOpenHandler` 只允许 `/app/bbs/`；其他站内地址直接阻止，并向渲染器发 `xhh-blocked`。
5. **登录独立窗口**：点左上角「我」只弹本地账号浮层，不跳转；登录/切换账号打开独立 `BrowserWindow`（同 partition），关窗后刷新主窗口。验证码模式通过 `fs-show-site` 临时显示原站，完成后点「返回飞书视图」。

验收标准：

- 登录后点左上角「我」：只出现账号浮层，URL 不变，原站不出现。
- 点击帖子里的作者/头像/用户主页链接：URL 不变，只提示「已拦截」。
- 直接访问 `/app/user/...` 或站内其他路径：主窗口显示「已拦截原页面」，原站不可见。
- 只有验证码/登录模式可以看到原站，且退出后立即恢复飞书界面。


---

## 9. 视觉还原规范

### 9.1 采样方法

1. 用真飞书在同一窗口尺寸（1440×900）截图（可直接用本机已登录的飞书窗口）。
2. 取列边界、行高、圆角、字号、字重、颜色；记录到 `design/measurements.md`。
3. 颜色用像素采样，字号/行高用截图比例反推，再用浏览器 computed style 校准。
4. 每次调整后做「首页 / 帖子 / 选中 / 未读 / loading / 验证码」六态截图对比。
5. 本文 token 表与 `design/tokens.json` 必须同步。

> 基准截图只保存在本机 `design/` 或临时目录，不提交到公开仓库；截图里可能包含真实工作内容。

### 9.2 颜色 token（按参考截图采样）

| Token | 值 | 用途 |
|---|---|---|
| `--fs-rail` | `#2c3038` | 最左栏 |
| `--fs-nav` | `#1b1c1f` | 分组列 |
| `--fs-bg` | `#151515` | 列表 / 内容区 |
| `--fs-selected` | `#25324c` | 选中会话 / 导航 |
| `--fs-card` | `#292929` | 卡片 / 回复块 |
| `--fs-border` | `#2a2c31` | 分割线 |
| `--fs-text` | `#ececec` | 主文字 |
| `--fs-text-2` | `#8f959e` | 摘要 / 时间 |
| `--fs-text-3` | `#6f6f77` | 次级说明 |
| `--fs-brand` | `#2f6eff` | 品牌蓝 / 链接 |
| `--fs-red` | `#d13133` | 未读角标 |

### 9.3 尺寸与排版

| 项 | 值 |
|---|---|
| 左栏 / 分组列 / 列表 / 内容区 | `185 / 154 / 430 / 自适应`（按 1440 宽校准） |
| 栏宽调整 | 三条分隔条可拖拽：功能栏 `150–260`、分组栏 `120–300`、列表 `300–680`，内容区至少 `360`；宽度存 `localStorage` |
| 分组栏收起 | 宽度动画收至 `0`，分组列标题旁按钮收起；收起后列表头显示展开图标 |
| 会话行高 | `64px`，左右内边距 `10px`，行间距 `2px` |
| 会话头像 | `40×40`，正圆（`border-radius:50%`） |
| 人物头像 | `36×36`，正圆（消息/评论） |
| 未读角标 | `18px` 高，圆角 `9px`，2px 背景描边，压头像右上角（当前暂停展示，unread 为合成值） |
| 内容头 / Tab / 输入区 | `52 / 36 / 64px` |
| 导航字号 | `14px`，选中 `500` |
| 会话标题 | `14px / 500` |
| 会话摘要 / 时间 | `12px / 400` |
| 内容标题 | `15px / 500` |
| 消息正文 | `14px / 1.75` |
| 评论正文 | `13.5px / 1.7` |

### 9.4 组件验收清单

- 头像形状：列表、内容头、消息、评论、常用条统一正圆；不再使用圆角方形。
- 未读角标中心与头像右上角对齐；选中行描边颜色跟随行背景。
- 标题单行省略、摘要单行省略、时间右上角不压字。
- 选中行背景只覆盖行内，不出现整列色块。
- 列表顶部常用头像条为圆形，标签 10px，超长省略。
- 帖子评论：作者标签、楼层回复左侧蓝线、点赞数右对齐。
- 空态/加载/验证码都只占右栏，不遮挡列表。

---

## 10. 异常与验证码策略

| 场景 | 处理 |
|---|---|
| 首页 feed 为空 | 列表骨架 + 右栏空态；10 秒后重试一次 |
| 接口返回 `show_captcha` | 右栏显示验证提示；点击后显示数据源窗口，手动完成；不做任何自动识别 |
| 未登录 / 登录过期 | 右栏登录提示；点击打开独立登录窗口（同 partition）；关闭后刷新主窗口 |
| 签名接口 4xx | 标记 `schema_drift`，展示「需要更新适配器」，保留旧缓存 |
| 数据源窗口崩溃 | 重建一次；仍失败提示重启，不静默循环 |
| 网络离线 | 使用缓存；顶部显示离线状态；恢复后自动刷新 |

---

## 11. 迭代计划

### P0（已完成，作为基线）

- [x] Electron 壳 + 注入式飞书皮肤
- [x] 拦截 feed / tree 接口并归一化
- [x] 自绘列表、帖子、评论（未读红点暂停展示）
- [x] 右侧 loading、列表分页、登录提示移出列表
- [x] 验证码手动入口
- [x] 原站防闪/防跳：document-start 隐藏、兜底层、链接拦截、导航拦截、独立登录窗口
- [x] 会话切换不整页刷新：本地预览 + Vue Router push，连续快速切换不丢选中
- [x] 本地搜索 `⌘K`：标题/摘要/作者/话题，键盘选择与回车打开
- [x] 手动刷新 + 「N 条新内容」胶囊：新内容先暂存，点击后并入列表
- [x] 楼中楼分页：隐藏站点 DOM 触发 `sub/comments`，按楼层原地合并
- [x] 看过的帖子置顶：顶部横向队列按最近打开倒序、最多 20 个；左侧列表保持原顺序
- [x] 滚到列表顶部继续上滚即刷新：顶部加载圈、新一批替换开头一批、停在顶部无法继续上滚
- [x] 四栏可调宽、分组栏可收起，收起后列表头显示展开入口；宽度持久化
- [x] 发评论、帖子点赞、评论点赞：复用隐藏站点交互，乐观更新 + 接口回滚
- [x] 预加载钩子抗覆盖：fetch / XHR 周期性重挂钩，create/award/support 响应可回传
- [x] 站内搜索接入：隐藏源窗口驱动站点搜索，结果按 query 缓存；本地缓存降级为补充

### P1：数据与契约固化

- [ ] 把归一化逻辑抽到 `src/main/domain`，补 fixture 和单测
- [ ] 建 `contracts.ts`，主进程与渲染器共用类型
- [ ] 主进程缓存替代 `sessionStorage`
- [ ] 验收：断网/空数据/验证码/登录态四种 fixture 都能稳定渲染

### P2：双窗口拆分

- [ ] 可见窗口改加载本地 `renderer/index.html`
- [x] 隐藏数据源窗口接管首页 feed 采集与翻页（滚动 `document.scrollingElement`）
- [ ] 隐藏数据源窗口接管帖子 tree 采集，可见页面不再承担数据请求
- [ ] 首页列表 + 选中 + 分页跑通
- [ ] 验收：站点 CSS 完全不参与渲染；切换导航无重载、无闪烁

### P3：帖子与视觉校准

- [ ] 帖子/评论/楼中楼/作者标签/点赞接入
- [ ] 虚拟列表
- [ ] 按第 9 节六态截图校准
- [ ] 验收：首页、帖子两态与真飞书截图对比，列宽/字号/颜色差异可解释

### P4：打包与回归

- [ ] Playwright Electron E2E
- [ ] 视觉回归脚本
- [ ] 崩溃恢复 / 离线 / 验证码流程
- [ ] 打包、签名、图标、版本号

---

## 12. 测试与验收

### 12.1 单元测试

- `normalizeFeed`：空标题、纯文字、带话题、带图、字段缺失。
- `normalizePost`：`text` 为 JSON 数组、为 HTML、为空。
- `normalizeComments`：楼层、预览回复、`has_more`、作者评论。
- `identityFor`：同一 id 稳定、不同作用域不串。
- `fmtTime`：今天/昨天/本周/跨月/跨年。

### 12.2 E2E

- 启动 → 首页 20 条 → 滚动加载 → 访客上限提示。
- 点击会话 → 右栏 loading → 帖子渲染 → 返回列表选中保留。
- 切分组再切回消息 → 列表不重建、滚动不跳。
- 验证码：显示提示 → 打开数据源窗口 → 手动完成 → 数据刷新（测试环境 mock）。
- 网络断开 → 缓存渲染 → 恢复刷新。

### 12.3 视觉回归

- 固定 1440×900、深色、100% 缩放。
- 对首页/帖子/选中/未读/loading/验证码六态截图。
- 与基准图做像素 diff，超过阈值人工确认；token 改动必须更新基准。

---

## 13. 风险与决策

| 风险 | 影响 | 对策 |
|---|---|---|
| 小黑盒接口字段变化 | 列表/帖子空白 | `schemaVersion` + fixture + 适配器兜底 + 旧缓存 |
| 站点签名无法复用 | 不能脱离页面调 API | 保留数据源窗口，让页面自己发请求 |
| 验证码频繁 | 帖子打不开 | 手动验证入口；不自动绕过；提示清晰 |
| 双窗口资源占用 | 内存升高 | 单例隐藏窗口、空闲降频、离屏不显示 |
| 视觉持续漂移 | 越改越不像 | token + 六态基线 + 每次变更记录 |
| ToS / 合规 | 账号风险 | 仅本地个人使用，不公开分发、不抓取非必要数据 |

---

## 14. 变更记录

| 日期 | 版本 | 内容 |
|---|---|---|
| 2026-12-10 | v0.1 | 初版：确定「可见渲染器 + 隐藏数据源 + 主进程 BFF」架构；补齐数据契约、IPC、视觉 token、验证码策略和 P0–P4 迭代计划。 |
| 2026-12-10 | v0.2 | 增加 8.5「原站防闪 / 防跳」：document-start 隐藏 `#app`、全屏底垫、链接与导航拦截、账号浮层、独立登录窗口；验证码模式才允许展示原站。 |
| 2026-12-10 | v0.3 | 头像统一正圆（50%），覆盖列表、内容头、消息、评论和常用条；同步视觉规范。 |
| 2026-12-10 | v0.4 | 会话切换改为「本地预览 + Vue Router push」：不再整页刷新，连续切换无 loading 闪烁；同步交互规则与验收项。 |
| 2026-12-10 | v0.5 | 增加隐藏数据源窗口负责 feed 翻页：列表滚到底触发 `xhh:feed-more`，源窗口滚动 `document.scrollingElement` 并回传下一页；修复帖子页停留时无法滚动加载的问题。 |
| 2026-12-10 | v0.6 | 增加本地搜索 `⌘K`、手动刷新 `⌘⇧R` 与「N 条新内容」胶囊；新增 `sub/comments` 归一化与楼中楼原地加载；同步 IPC 通道与交互规则。 |
| 2026-12-10 | v0.7 | 看过的帖子改为置顶：最近打开倒序、最多 20 条，移动已有行而非重复插入；置顶 id 与列表缓存同生命周期。 |
| 2026-12-10 | v0.8 | 增加发评论、帖子点赞、评论点赞：复用隐藏站点编辑器与点赞按钮，新增 create/award/support 响应回传与乐观回滚；preload 增加周期性重挂钩，抵抗站点对 fetch/XHR 的覆盖。 |
| 2026-12-10 | v0.9 | `⌘K` 改为站内搜索：经隐藏源窗口调用站点搜索接口，结果归一化并按 query 缓存；本地缓存降级为补充分组；关闭面板后源窗口回首页恢复翻页。 |
| 2026-12-10 | v0.10 | 置顶改为顶部横向队列：只调整队列顺序，左侧列表始终按 feed 原顺序；移除点击会话后的自动滚动；列表底部新增固定「加载更多会话」。 |
| 2026-12-11 | v0.11 | 取消底部固定加载按钮：改为滚到顶部继续上滚触发刷新，顶部显示加载圈，返回后用新一批替换列表开头并在顶部停住，不再向上追加内容；修正交互规则编号。 |
| 2026-12-11 | v0.12 | 四栏布局：功能栏 / 分组栏 / 消息栏 / 内容栏之间加三条可拖拽分隔条（宽度持久化）；分组栏可收起，收起后消息栏头部显示展开图标；列表新增「消息」头。 |
| 2026-12-11 | v0.13 | 置顶队列高度限制为约 1.5 行（超出内部滚动）；队列头像文字改为帖子标题后两个字符，原姓名保留在下方标签，供对比决定保留哪种。 |
| 2026-12-11 | v0.14 | 暂停红色未读提示：列表红点、功能栏红色计数、导航「未读」计数全部停用；feed 归一化补充 `img`；会话行/置顶项悬停显示完整标题+摘要+首图预览卡；右下角调试悬浮面板可切换悬浮预览与无图模式（本地持久化）。 |
| 2026-12-11 | v0.15 | 主进程加单实例锁：重复启动只聚焦已有窗口，避免旧进程继续渲染过期 UI 造成「改动没生效」；changelog 记录。 |
| 2026-12-11 | v0.16 | 置顶队列改为「完整 1 行 + 仅头像的半行」：第二行隐藏标签、第三行起不渲染，去除裁切与内部滚动；列表宽度变化时自动重算行归属。 |
| 2026-12-11 | v0.17 | 内容区图片恢复但默认隐藏：模糊长条占位 + 居中「展示隐藏图片」按钮，点开显示原图、右上角眼睛可再次隐藏；帖子正文图从 tree 富文本 img 块提取（http/https），回退 feed 首图；无图模式联动隐藏。 |
| 2026-12-11 | v0.18 | 个人主页：内容区头像可点入 `/app/user/profile/{uid}`，profile/events 数据归一化后按评论样式展示同一人发言；菜单键映射为后退/刷新/前进；四栏顶部空白均可拖动窗口。 |
| 2026-12-11 | v0.19 | 点击评论进入回复：复用底部单一输入框，占位改「回复给 xxx：」，Esc 取消；通过隐藏站点编辑器带回复目标发送，create 回传后并入对应楼中楼。 |
| 2026-12-11 | v0.20 | 首次公开发布准备：应用名、Bundle、可执行文件与分区改为 XHH Desk，移除官方图标复制逻辑，补 README/LICENSE；软件层去商标化，功能不变。 |

---

## 15. 文档维护规则

1. 改接口字段：更新第 6 节映射表、fixtures、单测。
2. 改颜色/字号/尺寸：更新第 9 节和 `design/tokens.json`，并重跑视觉回归。
3. 改交互（loading 位置、导航行为、登录入口）：更新第 8.4 节和第 10 节。
4. 每个迭代完成：在第 11 节勾选，并在第 14 节追加一行。
5. 任何“临时补丁”必须写进第 13 节风险表，不能只留在代码注释里。
