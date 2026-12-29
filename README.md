# PT Daily Reward Dashboard

> 多站点 PT 每日奖励控制面板 —— 一个 Tampermonkey 用户脚本，把几十个 PT 站的每日签到、转盘、活动礼物收进同一个面板里批量领取。

![version](https://img.shields.io/badge/version-11.0.38-blue)
![license](https://img.shields.io/badge/license-GPL--3.0-green)
![platform](https://img.shields.io/badge/platform-Tampermonkey-orange)

支持 **86 个站点**，覆盖 Unit3D 系活动页、以及二十余个有独立玩法的站点（转盘、签到、南瓜、抽奖、圣诞日历）。所有领取都在后台静默完成，不抢焦点、不打断你正在做的事。

---

## 特性

- **一键扫描全部**：并发探测所有站点的今日活动，只对真有可领内容的站点动手
- **后台静默领取**：标签页在后台打开，领取完自动关闭；能直接 POST 的站点走极速直领，连标签页都不开
- **多活动连续领取**：同一站点有多个活动时按顺序全部领完，不会领一个就走
- **特殊玩法适配**：转盘、签到、南瓜、抽奖等非标准活动页有独立处理器
- **时区感知**：按站点所在时区判断"今天"，避免跨时区把今日活动误判成已过期
- **自动降级 / 恢复**：连续 3 次探测失败的站点自动移出活跃列表，恢复后自动回来
- **维护暂停**：已知在维护的站点可以暂停扫描，不占扫描时间、不计失败
- **结构化诊断码**：需登录、404、429、503、CF 拦截、SSL 不兼容等状态在面板上有独立代码和中文含义，不再笼统显示「失败/超时」
- **每日自动流水线**：每天首次打开受控站点自动执行「重置今日 → 扫描全部 → 串行领取」，也可一键手动触发
- **悬浮球 Badge + 拖动**：页面上直接显示还有几个站没领，折叠球可拖到任意位置避免遮挡正文
- **单站日志**：每个站点独立日志，可一键导出排查

## 安装

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox 均可）
2. 安装脚本：

   ```
   https://raw.githubusercontent.com/linlikun/PT-Daily-Reward-Dashboard/main/PT-Daily-Reward-Dashboard.js
   ```

3. 用 Tampermonkey 打开上面的地址，点「安装」。`@require` 的 `pt-core.js` 和 `dist/` 下的资源文件会自动从 CDN 加载，不需要额外下载。
4. 在浏览器里登录你要用的 PT 站，然后打开任意一个受支持的站点。

> 脚本需要 `@connect *` 权限，用于跨站请求活动页；`@noframes` 保证不在内嵌框架里重复运行。

## 使用

### 打开面板

三种方式，任选一种：

- 页面上的**🎁 悬浮球**（默认在右下角，可按住拖到任意位置），点一下展开
- Tampermonkey 菜单 →「📊 打开奖励控制面板」
- 地址后加 `#pt-dashboard`

### 面板操作

| 按钮 | 作用 |
|---|---|
| 🔍 立即扫描全部 | 并发探测所有站点今日是否有可领活动 |
| ▶ 串行领取全部 | 逐个站点领取，稳但慢；适合站点多、怕触发风控时用 |
| ⚡ 并行领取全部 | 分批同时领取，快；每批之间留了间隔 |
| ↺ 重置今日 | 清空今日领取状态，重新扫描（**不会**恢复已下线的活动） |
| 📋 导出日志 | 导出全部站点日志为 txt，反馈问题时附上这个 |
| 🗑️ 清空日志 | 清空日志缓冲区 |
| 每日自动扫描 | 开关。打开后每天首次访问受支持站点时自动跑一轮 |

表格里的每个站点都能单独「检测」或「重试」，已降级的站点可以手动「恢复」。

### 状态说明

| 状态 | 含义 |
|---|---|
| ⏳ 待领取 | 已识别到今日活动，等待领取 |
| 🔄 领取中 | 正在提交 |
| ✅ 已领取 | 本次成功领取 |
| ℹ️ 今日已领 | 之前已领过，今天不用再领 |
| 🎁 检测到可领取 | 确认有可领内容 |
| 🎲 空礼物 | 领到了空奖励（转盘常见） |
| 🔒 需要登录 | 站点 cookie 失效，重新登录即可 |
| ⏰ 未到时间 | 活动有未来预告，今天还没开始 |
| 💤 无活动 | 该站当前没有活动页 |
| 🚧 维护中 | 站点维护，稍后再试 |
| ⌛ 超时 | 探测超时，连续 3 次会自动降级 |
| ❌ 失败 | 请求或解析失败，详情看日志 |
| ⚠️ 跳过 | 条件不满足（按钮禁用、结构变化等） |

### 菜单命令

Tampermonkey 菜单里还有几个排查用的开关：

- 📋 导出日志 / 🗑️ 清空日志
- 👁️ 只看有活动/已领站点
- 🌐 切换网络日志 hook（排查请求问题，会显著增加日志量，平时关着）
- 🐞 调试：不自动关领取标签页
- 🧹 清空本站 GM 缓存

## 支持的站点

按处理器分为 46 类，共 86 个站点：

| 处理器 | 站点数 | 说明 |
|---|---|---|
| `unit3d` | 39 | Unit3D 系标准活动页（`/events`） |
| `unit3dspin` | 2 | NordicBytes / Peergarden：Livewire 每日转盘（$wire 直调，DOM 点击兜底） |
| `ugiftform` | 2 | HomieHelpDesk / Luminarr：表单型礼物页 |
| `bitporndaily` | 1 | BitPorn：SvelteKit `/api/daily` 签到（服务端 claimed 为准） |
| `duadvent` | 1 | Dasunerwartete 德语 24 门乱序圣诞日历 |
| `majomadvent` | 1 | MajomParade 圣诞日历（固定 AJAX 协议，不开 tab） |
| `alaadvent` | 1 | Alabala 32 天日历 |
| `dbadvent` | 1 | DiabloTorrent da-door 日历 |
| `tlgift` | 1 | TorrentLeech 圣诞礼物日历（`/profile/<user>/gifts`，GMT 日界） |
| `hbadvent` | 1 | HeroBit 匈牙利 24 门圣诞日历（`/advent.php`，服务端当天门 + POST `day=N`） |
| `bbadvent` | 1 | Bitbazis 3D 日历 |
| `tmadvent` | 1 | TorrentMasters 日历 |
| `punckadvent` | 1 | Punck-Tracker 日历 |
| `bladvent` | 1 | BeLoad 匈牙利 24 门圣诞日历（`/adventinaptar.php`，服务端当天门 + POST `day=N`） |
| `bigcoreadvent` | 1 | BigCore 日历 |
| `meseadvent` | 1 | Mese-Vilag 日历 |
| `happypadvent` | 1 | HappyFappy 日历 |
| `c411calendar` | 1 | C411 日历 |
| `bhowedvent` | 1 | Bithorlo 圣诞日历 |
| `fipadvent` | 1 | FileiPlay 日历 |
| `gfadvent` | 1 | Generation-Free 圣诞日历 |
| `aftershockadvent` | 1 | Aftershock 圣诞日历（`/aven.php`，12/1–12/24） |
| `shadowgift` | 1 | ShadoW：每日礼物 + 降临节日历双任务 |
| `retrotoon` | 1 | RetroToon 每日签到（`/attendance.php`）+ 圣诞日历（`/advent.php`） |
| `seedcore` | 1 | SeedCore 气泡/日期玩法 |
| `czteam` | 1 | CZTeam 每日礼物 |
| `dirtybytes` | 1 | DirtyBytes 每日连续签到 |
| `digitalcore` | 1 | DigitalCore 积分签到 |
| `infinityhd` | 1 | InfinityHD 定制活动页 |
| `v3x` | 1 | V3X：签到 + 转盘直接调用 `api.v3x.club` |
| `spinwheel` | 1 | 0DayFiles：签到 + 转盘 + 圣诞倒数礼物三任务（12/1–12/27） |
| `yuscene_spinwheel` | 1 | YUSCENE：转盘 + 万圣节南瓜双任务 |
| `polishtorrent` | 1 | PolishTorrent 转盘 + 每日奖励 |
| `myfunzone` | 1 | MyFunZone 转盘 + 每日奖励 |
| `filelist` | 1 | FileList 转盘 |
| `docspediawheel` | 1 | Docspedia 转盘 |
| `pmrwheel` | 1 | TrackerPMR 转盘（UTC+4，again 累积机会） |
| `vmfspin` | 1 | Vietmedia 转盘 |
| `otwspin` | 1 | OldToons 每日奖励 + 转盘 |
| `cjadvent` | 1 | ClearJav 自制 31 天日历 |
| `htadvent` | 1 | HunTorrent 24 天 door 日历 |
| `hdtgift` | 1 | HDTurk 每日礼物盒 |
| `ztadvent` | 1 | ZTracker 匈牙利圣诞日历（`/aven.php`，12/1–12/25，Europe/Budapest） |
| `speedappdoors` | 1 | SpeedApp Christmas Week 礼物（JSON API doors，Bearer JWT 直领） |
| `retroflixdoors` | 1 | RetroFlix Christmas Week 礼物（同 SpeedApp 协议，共用 doors 工厂） |
| `seedfilegift` | 1 | SeedFile 每日礼物（htmx `POST /gift` + `_csrf`，24h 滚动窗口） |

<details>
<summary>展开完整站点列表</summary>

**Unit3D 系（39）**
3dvault.org · capybarabr.com · darkpeers.org · dreadvault.org · eiga.moi · emu-warez.com · f1carreras.xyz · gemini-tracker.org · hd-united.vn · hellenic-hd.cc · immortuos.life · itatorrents.xyz · jme-reunit3d.de · lat-team.com · malayabits.cc · midnightscene.cc · nirvana.li · nordicq.org · onlyencodes.cc · podzemlje.net · portugas.org · rastastugan.org · reelflix.cc · retro-movies.club · samaritano.cc · seedpool.org · sextorrent.myds.me · shareisland.org · skipthecommercials.xyz · thorhub.eu · torrent.desi · torrenteros.org · torrentland.li · tracker.milnueve.cc · tracker.teamflix.cc · turkseed.com · upload.cx · upscalevault.com · znth.cx

**独立玩法（47）**
0dayfiles.net · aftershock.hu · alabala.net · beload.org · bigcore.eu · bitbazis.net · bitporn.eu · c411.org · clearjav.com · czteam.me · dasunerwartete.biz · diablotorrent.net · digitalcore.club · dirtybytes.net · docspedia.world · fileiplay.org · filelist.io · generation-free.org · happyfappy.net · hdturk.club · herobit.info · homiehelpdesk.net · huntorrent.org · infinityhd.net · luminarr.me · majomparade.eu · mese-vilag.net · myfunzone.org · nordicbytes.org · oldtoons.world · peergarden.org · polishtorrent.top · punck-tracker.net · retroflix.net · retrotoon.world · seedcore.net · seedfile.io · shadow.vip3ra.org · speedapp.io · torrentleech.cc · torrentmasters.pro · trackerpmr.com · tracker.vietmediaf.store · v3x.club · yu-scene.net · ztracker.cc · bithorlo.hu

</details>

## 仓库结构

```
PT-Daily-Reward-Dashboard/
├── PT-Daily-Reward-Dashboard.js   # 主脚本（安装这个）
├── README.md
└── dist/                          # 通过 @resource / @require 加载的静态资源
    ├── pt-core.js                 # 公共工具库（@require 引入）
    ├── pt-config.js               # 站点配置外置（SITE_OVERRIDES / 时区 / 暂停）
    ├── dashboard.css              # 面板样式
    ├── dashboard.tpl              # 面板结构（HTML 片段）
    ├── sites.json                 # 站点表：域名 → 处理器
    ├── inactive.json              # 已下线/无活动站点
    └── timezone.json              # 站点时区表
```

`dist/` 下的文件通过 jsDelivr 加载，脚本里对 CSS / HTML / JSON 做了 fastly、unpkg 的兜底切换。改完这些文件推到 `main` 分支即可生效（jsDelivr 有缓存，通常几分钟内刷新）。

## 自定义

### 新增站点

在 `dist/sites.json` 里加一行即可，键是域名，值指定处理器：

```json
{
  "example-tracker.com": { "handler": "unit3d" }
}
```

Unit3D 系的站默认走 `/events`，如果活动页路径不同，加上 `rewardPath`：

```json
{
  "example-tracker.com": { "handler": "unit3d", "rewardPath": "/giveaways" }
}
```

站点改名时，脚本里的 `SITE_OVERRIDES` 可以在不改 `sites.json` 的情况下临时覆盖或下线旧域名。它已外置到 `dist/pt-config.js`：

```js
const SITE_OVERRIDES = {
    'old-domain.com': null,                                    // 旧域名下线
    'new-domain.com': { handler: 'unit3d', rewardPath: '/events' },
};
```

### 时区配置

`dist/timezone.json` 决定脚本如何判断站点的"今天"：

```json
{
  "digitalcore.club": "Europe/Berlin",
  "filelist.io": "Europe/Bucharest"
}
```

没配时区的站点会同时接受 UTC+8 和 UTC 两个日期，宁可多认一天也不错判。**不确定时区就别填**——填错会让"今天"整体偏一天，比留空更糟。

### 站点维护

已知在维护的站点，在 `dist/pt-config.js` 的 `SITE_PAUSED` 里加一行，暂停期内完全不探测：

```js
const SITE_PAUSED = {
    'example.org': { reason: '站点维护中', until: Date.parse('2026-11-30T00:00:00+08:00') },
};
```

到期后自动回到常规扫描，不需要手动改回来。

## 工作原理

1. **探测**：并发请求各站活动页，解析今日活动卡片（未领 / 已领 / 未来）
2. **直领**：能直接 POST 领取接口的站点，后台完成，不开标签页
3. **开页领取**：需要交互的站点，在后台标签页打开活动页执行领取，完成后自动关闭
4. **落定**：把结果写进 GM 存储，面板和悬浮球据此刷新

站点状态、失败计数、活动路径缓存都按域名分开存，互不干扰；跨标签页用任务锁保证同一时间只有一轮任务在跑。

## 常见问题

**一直显示「🔒 需要登录」？**
站点 cookie 过期了，重新登录该站，再点一次扫描。

**某个站一直「⌛ 超时」或「❌ 失败」？**
先确认浏览器里能正常打开该站。如果站点被 Cloudflare 拦截或 `GM_xhr` 被 CSP 挡住，可以改用标签页模式探测；连续 3 次失败后脚本会自动把它移出活跃列表，不再每轮白等。

**扫描时打开了很多标签页？**
需要交互的站点必须开页领取。标签页在后台静默打开、领完自动关闭。如果不想看到这个过程，优先用「▶ 串行领取全部」，或在菜单里关掉「每日自动扫描」，改成手动触发。

**日期判断不对，今天的活动被判成已过期？**
该站没配时区，或时区配错了。检查 `dist/timezone.json`。

**重置今日后，之前标记为已下线的活动又出现了？**
「↺ 重置今日」只清今日领取状态，不恢复已下线标记。如果你手动清过 GM 缓存，南瓜这类活动会重新尝试一次探测，属正常。

**日志太多？**
菜单里的「🌐 切换网络日志 hook」会把站点自身请求也记进来，排查完记得关掉，否则日志会被站点自身的轮询刷满。

## 更新日志

### 11.0.38
12/29 本地攒批的 3 项改动压缩为一个版本统一发版。站点数 **86**、处理器 **46 类**不变，仅主脚本改动。按主题归并：

**流水线抗卡死与自愈（1 项）**
- 阶段 1 并发探测加硬超时放行（`probeAllSitesParallel` 用 `Promise.race([allWorkers, 预算+15s])`），个别 worker 永不回调不再拖死整轮，挂起站补 `timeout`；新增 `pt_scan_progress_v1` 进度落盘（每完成一站写 `stage/done/total/remaining/ts`，兼心跳）与预算日志；`detectZombieScan()` / `recoverZombieScan()` 仅用 `Date.now()` 判定 6 分钟无进展，挂到后台 1 分钟轮询自愈，清理残留任务锁与当日流水线占位、可见页自动重跑，并把 `remaining` 未探测站优先重排续跑（已探测站由 TTL_RECHECK 跳过，不重复请求）。修复 12-29 02:22 执行标签页停摆后「当天不再自动重跑 + 手动扫描报已有任务在运行」的连带损害

**「需要登录」误报治理（2 项）**
- `homiehelpdesk.net` / `lumimarr.me` 共用 UG 通道：读日历页与提交回执触发 401/403/redirect 或登录特征时，先经 `ugSessionAlive()` 同源首页复核（Cloudflare 盾页不算会话过期），会话有效改判 `failed` 临时拦截并带诊断日志、可由自动重试恢复，不再 sticky `auth`
- 全站横切复核：`assertNoLogin` 弱证据分级（401/403 保持强证据；404/5xx 必须同时命中登录内容特征，修 `jme-reunit3d.de` HTTP 404 误报）；`setSiteStatus` 新增统一 auth 复核层，所有 handler 写入 `auth` 后异步同源复核，会话有效自动降级为 `failed/WAF_BLOCK（临时拦截，稍后自动重试）` 并刷新面板，5 分钟缓存避免重复请求

### 11.0.37
12/27–12/28 本地攒批的 5 项改动压缩为一个版本统一发版。站点数 **86**、处理器 **46 类**不变（社区域名 `shadow-hd.org` 作为别名域并入既有 `shadow.vip3ra.org` 站点，不新增站点）。按主题归并：

**活动季终休眠推广（2 项）**
- 圣诞日历季终休眠批量推广至 26 个「12 月开季、12 月内结束」站点（`ANNUAL_XMAS_ENDS`，结束日 24/25 日按站点时区）：季终 `skip` + UI「🎄 圣诞日历：— 本季已结束（明年 12 月再开）」，不再显示「⏰ 未到时间 / 待领取」、不占探测预算、不重试，次年 12/1 自动恢复；跨年季（filelist / torrentleech / seedfile / alabala 等）不在此表，同站兼有常年任务（nordicbytes / peergarden / retrotoon / midnightscene / infinityhd）仅休眠日历项、保留转盘/签到/每日礼物
- 面板去重与简洁化：`statusFootnoteHtml` 对季终状态与 `claimed`/`already`（纯奖励/复查文案，不含失败诊断信息）不再追加重复脚注，修掉「⚠️ 跳过 · 圣诞日历：本季已结束，明年 12 月再开」有的站有有的站没有，以及 nordicbytes / peergarden / trackerpmr / seedfile 等「✅ 已领」双行重复；`shadowCellHtml` 主行剥掉消息自带前缀

**站点适配与修复（3 项）**
- `filelist.io` Spin 活动下线：命中结束文案后隐藏 Spin 行与转盘入口、不计待办、不再自动开 `/spin.php` 标签；礼物行升为「✅ 已领 · N 分钟后复查」，chip 不再「💤 无活动」；后台每 12h 静默复核，活动恢复后自动重新显示
- `shadow.vip3ra.org` / `shadow-hd.org` 双域适配：新增 `@match https://shadow-hd.org/*` 与 `SITE_ALIASES` 别名域，请求优先走当前有效登录域、419/403/405 或未登录自动故障转移并记住成功域；礼物与降临节日历遇 419/405 先回读页面确认是否已领、刷新 `_token` 重提、同源 fetch 兜底，最终失败收敛为 `skip`（不再写 `failed` 耗尽重试）
- `seedfile.io` 礼物误报已领修复：改用服务器倒计时写入下次可领时间（滚动 24h），不再用自然日锁死整天；接入 1 分钟到期轮询自动补领，面板显示「🎁 圣诞礼物：✅ 已领 · 奖励 · N 分钟后复查 / ⏳ 未领」

### 11.0.36
12/24–12/26 本地攒批的 8 项改动压缩为一个版本统一发版。站点数 **86**、处理器 **46 类**不变。按主题归并：

**新增任务（2 项）**
- `filelist.io` 第 2 个礼物（`flgift`）：`GET /gift.php` 访问即领取，24h 滚动冷却（回执「You already claimed a gift in the last 24 hours!」判刚领），活动季 12/24–1/7（Europe/Bucharest）；与原转盘/日常任务并行双任务，面板单元格双行展示
- `v3x.club` 圣诞后日历：降临节端点扩展 12/25–1/1，复用 `POST /api/advent/claim`，解析 `tokens` 与 `freeleechTokens`

**年度活动季终休眠（2 项，新机制）**
- 新增通用 `annualSeasonEnded(host, endMonth, endDay)`：按站点时区判定「本季已结束、明年 12 月再开」，季终 `skip` 不发请求、不计失败、不写 `notopen`；`giftCell` 新增 `ended` 选项，面板显示「🎄 本季已结束（明年 12 月再开）」，明年 12/1 自动恢复，无需改代码或重置状态
- `huntorrent.org`（12/1–12/24 24 门日历）与 `infinityhd.net`（12/1–12/25 25 天 reel）接入：季终不再每天空跑误报「未开放 / 未到时间」；同月内季次年 1–11 月保持休眠不退回「未开放」

**圣诞活动窗口修正（1 项）**
- `yu-scene.net` 圣诞日历季节窗口 12/1–24 → **12/1–31**（活动实际延至月底，此前误报「未开放」）

**流水线 / 调度（4 项）**
- 一键流水线终态修复：`TERMINAL_STATUSES` 补 `inactive`，此前礼物站写回 inactive 后中控仍空等 40s×2 误报「卡住」；UNIT3D 422「次数不足 / have enough spins」用完回执不再误判失败回退
- 硬暂停机制：`hd-united.vn` / `0dayfiles.net` 列入 inactive 并标记 `hard: true`（用户通知恢复制）——硬暂停站退出自动扫描与专属定时器，手动单站重试不受影响；恢复时删 `pt-config.js` 对应条目即可
- 到期任务轮询收紧：`NEXT_TS_TABS` 由 10 分钟固定轮询改为 **1 分钟**本地轮询（仅 GM 读，到期才开标签），24h 类礼物最坏白等从近 10 分钟降到 1 分钟内；触发时输出 `[NextTs] 到期自动复查` 日志
- `torrent.desi` `/events/6` 圣诞日历已领 UI 单独展示：不再被 `statusFootnoteHtml` 吞掉（「✅ 已领 4974 魔力」与「🎰 每日免费转」并列两行）

### 11.0.35
12/22–12/23 本地攒批的 18 项改动压缩为一个版本统一发版。站点数 82 → **86**（新增 4 站），处理器 42 → **46 类**。按主题归并：

**新增站点（4 项）**
- `ztracker.cc` 匈牙利圣诞日历（`ztadvent`）：`GET /aven.php?act=<day>` 直领，活动季 12/1–12/25，Europe/Budapest 站点时区；按真实抓包识别「尚未激活 / 150 奖励积分 / 已领取」三态回执
- `speedapp.io` Christmas Week 礼物（`speedappdoors`）：JSON API `GET/POST /api/events/christmas_week/doors`，Bearer JWT 直领，多门候选按「已领→可领→错过→未开」顺序判定
- `retroflix.net` 同平台 Christmas Week（`retroflixdoors`）：与 speedapp 共用 `makeXmasWeekDoors` 工厂，协议一致、状态键隔离
- `seedfile.io` 每日礼物（`seedfilegift`）：htmx `POST /gift`（`_csrf` + `HX-Request` 头），回执 `econ-gift-got` 提取奖励；24h 滚动窗口，活动季 12/20–1/15 跨年

**域名维护（1 项）**
- TorrentMasters 旧域 `torrentmasters.org` 已不可用，`@match` 移除，仅保留 `torrentmasters.pro`

**事件探测 / 状态修复（5 项）**
- `torrent.desi` `/events` 固定并行路径探测：修复 `/events/5`、`/events/6` 同日多活动漏探
- 通用并行引擎 `probeEventPathsDynamic`（固定种子路径 + 列表页动态候选并行复核）推广到已适配站点；多域别名 `SITE_ALIASES` 纳入 `@match`，状态键统一按主域归并
- 时区站跨日兜底 `siteTodayCandidates`：站点时差导致「今天」判错时同时接受 UTC+8 / UTC 两个日期，宁可多认不错判
- 修复 6 个旧站点状态显示 `undefined`：`probeGenericSite` 的 `listResult` 解构 bug（`listIsDead` 判断与动态候选兜底一并修正）
- 当日已领状态不再被 `inactive` / `empty` 探测结果覆盖（`setSiteStatus` 保护列表）

**认证 / 直领修复（2 项）**
- `postClaimToken` 直领补 `Origin` 头：修复 45 个站点批量 405、直领全挂
- `speedapp.io` / `retroflix.net`「会话已过期」误报：JWT 只存 Vue 内存时改用页面同源 `fetch`（credentials include）复核，多 JWT 按 `exp` 降序取最新，首次 401 延迟 1.5s 二次复核

**UNIT3D 转盘（4 项，nordicbytes.org / peergarden.org）**
- 智能探测：连续 3 天未探测到转盘判「阶段性活动结束」，面板灰显且不再高频开 tab；每 12h 低频复核，API 又能领或页面重现组件立即恢复显示
- 一键流水线「重置今日」不再清除当日已领凭证与活跃度追踪键（此前会失忆重领 → 服务端拒绝 → 空等 39s 撞 40s 超时）；API 明确「今日已用完」回执统一写当日已领凭证（`unit3dSpinUsedUp`），不再空转累计 miss
- 领取等待预算收紧（token 8s、POST 8s、就绪 8s、结果 10s、日历 10s），日历附加任务看门狗对齐 45s，避免误报「领取礼物超时」
- API 直领失败时输出状态码 + 回执摘要诊断日志；「今日已观测到活动」但凭证丢失时按已领收尾，不误判活动结束

**面板 / 流水线（2 项）**
- `seedfile.io` CSP `style-src 'self'` 导致面板样式全丢：改用 `adoptedStyleSheets` 注入 + `MutationObserver` 把行内 `style` 属性实时转换为 `el.style.cssText`
- 一键流水线卡死修复：任务锁加 6 分钟 TTL 自动过期、锁冲突有界重试 3 次并弹窗提示，菜单新增「🔓 强制释放任务锁」

### 11.0.34
`bithorlo` 系站点第三次域名迁移适配（bithorlo.site → zcore.hu → **bithorlo.hu**），旧协议整段重写。站点数 82、处理器 42 类不变（域名合并，非新增站）。

- 旧适配整体移除：`bithorlo.site` / `zcore.hu` 的首页 `#bho-advent` 表单 + `POST /api/bho-winter.php`（csrf/action=claim/day）协议、csrf 换新重试等辅助逻辑全部删除；`@match` 收敛为仅 `https://bithorlo.hu/*`；`dist/sites.json` / `timezone.json` / `pt-config.js` 旧域条目删除，一次性迁移清理两个旧域的本地状态（领取键 `pt_bho_advent_*` 与域名无关，保留复用）
- 新协议按真实抓包重写：日历页 `GET /advent/` 解析 `div.box#clickday[data-id=N]` 乱序门（已开带 `opened` 类），奖励取自「Kinyitott napok (aktuális)」表格（历史多行取日号最大）；领取 `POST /advent/do`（`day=N`，XHR 头）；成功 JSON `message`（如「98 kreditpontot rejtett!」）提取奖励写入面板；失败 `{"error":...}` 时回读页面核实——当天门已 opened 判「已领」补写日期键，否则如实报错，重复点击/刷新不会二次领取
- 当天日号按站点时区 Europe/Budapest 推算，与站点服务端状态互为校验

### 11.0.33
12/18 本地攒批的 3 项改动压缩为一个版本统一发版。站点数 82、处理器 42 类不变（新增 2 站已在上一日志段计入）。按主题归并：

**新增站点（2 项）**
- `beload.org` 匈牙利 24 门圣诞日历（12/1–24，Europe/Budapest）：复用共享匈牙利日历引擎（`bladvent`），按 `data-day` 定位当天门判 `is-today`/`is-open`/`is-locked` 三态（DOM 乱序），`POST /adventinaptar.php`（`kat=yes&day=N`）直领，回执 `price` 作奖励；接入站点表、时区、面板、操作链接与双域名 @match
- `trackerpmr.com` 每日转盘（UTC+4）：新增 `pmrwheel`，读页内 `#wh-data` JSON 取 token/状态，`POST /wheel.php`（multipart `a=spin`+`wh_t`）直领，`won.t=again` 时用累积机会在 `PMR_MAX_SPINS=4` 上限内继续；以服务端 `state.next`（UTC+4 次日午夜）作幂等窗口，绕开本地时差；探针即领取不开 tab，接入面板/操作链接/时区/手动打开自动领取

**奖励文案纠正（1 项）**
- `trackerpmr.com` 转出「5 ГБ к рейтингу」（即 5GB 上传）时奖励文案错误：站点回执 `won.up` 给的是字节数 `5368709120`（=5×1024³）、`title` 有时无「ГБ」→ 新增字节转 GB 归一化，统一输出「5GB上传」；已领面板读旧缓存时同步归一化，无需清缓存即显示正确；again→实奖连转时过滤中间态「额外旋转机会」

**版本同步**
- CDN 资源版本号同步为 `?v=11.0.33`（含 `pt-core.js` / `pt-config.js`）

### 11.0.32
12/16 本地攒批的 3 项改动压缩为一个版本统一发版。站点数 78 → 80、处理器 38 → 40 类。按主题归并：

**新增站点（2 项）**
- `torrentleech.cc` 圣诞礼物日历（12/15–1/1，GMT 日界）：新增 `tlgift` handler，探测即领取——读 `/profile/<user>/gifts` 当天格判可领/已领/错过/未开放，`POST /user/account/claim.gift`（`date` + 页面动态提取的 `giftUserID`）直领，回执写日期/奖励键、失败回读幂等兜底；礼物页路径与 userID 均动态发现，接入双域名 @match、面板渲染、操作链接与手动打开自动领取
- `herobit.info` 圣诞日历（12/1–24，Europe/Budapest）：新增 `hbadvent` handler，`POST /advent.php`（`day=N`）直领；24 扇门 DOM 乱序，按服务端 `is-today`/`is-open`/`is-past` 标记定位当天门判 5 态，回执奖励去前缀入键；接入面板、操作链接、双域名 @match 与手动打开自动领取

**流水线状态修复（1 项）**
- `polishtorrent.top` / `myfunzone.org` 转盘在一键流水线里已实际旋转领取、面板却恒显示「🎁 检测到可领取 · 转盘可领取」：流水线 tab 无 `pt_task` 参数，`finishClaim` 旧逻辑只写主状态没写 `spin` 子状态，面板读的子状态仍停在探测时的 `available`；改为无参数时按落地页补判子任务（`/wheel` `/spin` → spin、`/events` → event）写子状态再聚合主状态，手动与自动路径一致

**版本同步**
- CDN 资源版本号同步为 `?v=11.0.32`（含 `pt-core.js` / `pt-config.js`）

### 11.0.31
12/14–12/15 本地攒批的 16 项改动压缩为一个版本统一发版。站点数 78、处理器 38 类不变。按主题归并：

**站点迁移与签到冷却回读（3 项）**
- `bithorlo.site` 域名迁移至 `zcore.hu`（圣诞日历协议未变）：脚本常量、探针、面板、@match、`dist/{sites,timezone}.json`、`pt-config.js` 全部切新域，旧域状态一次性迁移清理，历史领取键保留
- `midnightscene.cc` 每日签到 / 降临节双活动已签却因冷却直接跳过、面板恒显示未领：冷却时改为只读回读服务端，确实已领即补写日期键并报「今日已领」，回读异常仍不重复 POST
- `yu-scene.net` 降临节日历已领却显示未领：把冷却检查从读页之前移到确认服务端仍未领之后，冷却中仍先回读、已领即写键返回，只有真未领才被冷却挡住重复 POST

**SPA / 解析纠错（5 项）**
- `digitalcore.club` 改 Nuxt SPA 后签到详情丢失：新增 `/api/v1/status` API 优先解析，服务端 `dailyLoginBonusStatus` 为准输出连续天数 / 周期进度 / 下次积分；DOM 解析降级为兜底且超时不再冒充「已领」
- `digitalcore.club` 旧坏 `dailyOnce` 缓存挡住新解析：命中缓存时检查文案，抓空的「已登录」自动清除后改走 API，好文案照常复用
- `retrotoon.world` 签到与圣诞日历共用状态串味：签到奖励独立键存储，面板两行各读各的，签到数值不再被日历文案覆盖、`+4 inv` 不再重复显示两次；新键纳入「重置今日」清理
- `shadow.vip3ra.org` 降临节日历跨日误报未领：兼容清理旧 `#dN` 服务端日键、跨日强制复核，写入统一改本地日期基准，不再因日标识过期判成未领
- `podzemlje.net` 打开历史活动页后被误报「今日已领 2148 魔力」：`findTodayArticle()` 去掉「预置最后一条已领门」的兜底，月份全不符时返回 null，仅完全解析不出日号的老站保留兜底

**转盘 / 每日奖励（5 项）**
- `polishtorrent.top` `/spin` 免费次数用完后仍误报可领：识别付费文案 `50 BON` → `paidonly`，不再误报也不再 POST 扣 BON
- `myfunzone.org` `/wheel` 每日免费转完成后立即写罗马尼亚午夜冷却键、不再空等 8 秒反复重试；徽标 `0` 也计入「已转完」
- `polishtorrent.top` / `myfunzone.org` `/events` 无活动时不再显示「🎁 每日奖励：没有」：扫描照常探测，只在渲染层隐藏空行；手动领取无活动写 `empty`，旧脚本残留的 `skip` 也兼容隐藏
- `torrent.desi` `/events` 无活动不再显示「💤 无活动」脚注与「📅 每日奖励」操作，免费转已领时状态 chip 显示「ℹ️ 今日已领」；加入多任务保护不再因 /events 空被累计失败降级，并对已降级记录一次性迁移恢复

**一键流水线与超时补救（2 项）**
- 4 个慢站探测预算 20s → 45s，降级站改为排在扫描队首，全局预算按站点数放大（77 站 150s → 246s），不再因预算耗尽让队尾站点永远「未探测」
- 所有站点探测超时统一转 tab 复核（`needsTab`），不再写死超时累计失败；阶段 2a 复核超时统一放宽到 40s，慢站/普通站超时后重试均可正常领取

**面板 UI（1 项）**
- 右侧操作列改为 chip 换行布局：操作项拆成独立不换行标签、列宽 16% → 24%，中文链接不再被拆成「日/志」、`·` 不再落行首（活跃表与已停止表共用）

**版本同步**
- CDN 资源版本号同步为 `?v=11.0.31`（含 `pt-core.js` / `pt-config.js`）

### 11.0.30
12/10–12/13 四批本地改动压缩为一个版本统一发版。站点数 78，处理器 38 类。按主题归并：

**调度架构与领取可靠性（16 项）**
- P0 止血：领取/探测/南瓜标签只做单任务并校验 token，不再启动全局定时器；手动页需持有调度租约才起定时器
- 任务锁改为 15 分钟 TTL + 30 秒心跳（原 3 分钟无心跳，长流水线期间被别的标签接管）；「重置今日」不再误删任务锁，卸载标签改为让接管立即生效
- 领取意图去重：开 tab 前登记 `host|path`，同站同任务 90 秒内重复开 tab 直接跳过；worker 多跳 token 过期不再自我关闭导致中控空等
- 统一决策入口 `decideSiteAction()`：claim/defer/skip 一处裁决季节、已领、冷却、终态 TTL；修复超时站点下一轮立刻重扫
- 当日已领终态防覆盖：already/claimed 不再被 skip/failed/timeout/auth 覆盖；手动重试前显式清状态绕开保护
- 串行看门狗：南瓜、Nordic/Peergarden 日历、retrotoon 日历四类附加任务加 30–60 秒硬超时，卡住不再拖死队列；每站打印进度并强制刷新统计
- worker 未回写超时后前台激活重试一次，25 秒仍无回写才判 timeout；补「打开 URL / worker 未回写」诊断日志
- 默认手动模式：自动扫描与自动流水线默认关闭，打开面板不再自动跑；新增「手动模式」提示
- 同源 405 回读页面确认已领改判 already，不再误写失败冷却
- 南瓜 12 月下线显示「已结束」；陈旧 pending 清为 available 让下一轮自愈，不再卡在 defer
- 清理噪音日志（aborted/FAILED 降级），避免站点自身轮询刷屏

**新增站点 / 站点迁移（5 项）**
- 新增 `dasunerwartete.biz` 德语 24 门乱序圣诞日历（专用 `duadvent` handler，按门号索引、POST 回读确认），站点数 77→78
- `torrentmasters.org` 迁移至 `torrentmasters.pro`（一次性清旧域名状态，避免旧缓存干扰）
- `bitporn.eu` 改用 SvelteKit 新架构：新增 `bitporndaily` handler 走 `/api/daily` JSON 接口，服务端 claimed 为准，不再误走旧 UNIT3D 流程
- `znth.cx` 活动实际在 `/giveaways/7`：新增双路探测（`/events` + `/giveaways`）并修正 UI 打开地址，不再 404
- `homiehelpdesk.net` 礼物路径 `/giveaways/N` 改为动态发现，不再写死 `/8`

**转盘与冷却（8 项）**
- 自动扫描分级限频：一次性机会/故障站每天最多 2 次；nordicbytes/peergarden 多机会转盘独立复查，间隔改面板可配置（1–24 小时，改完立即生效）
- `peergarden.org` / `nordicbytes.org` 无剩余次数时识别 `left=0` /「0 次」/「没有剩余次数」，不再反复开 tab 报「Livewire 组件未就绪」
- `nordicbytes.org` 旧 reward 键加日期约束并补齐全部清理清单，修复「重置今日」后仍残留「上次: 1 vouch」
- `polishtorrent.top` 解析服务端 `Reset za: HH:MM:SS`，下次开启前不再 POST，文案改显示下次时间
- `myfunzone.org` 每天仅 1 次，冷却改为罗马尼亚当地午夜（原固定 +24h）
- `0dayfiles.net` DNS 长期不通，暂停 30 天不再每轮白等
- `digitalcore` / `dirtybytes` 每日一次奖励复用缓存时保留连续天数与下次积分文案
- `inactive` 站点扫描覆盖修复：暂停站点也进扫描目标，探测不再硬短路

**日历 / 签到解析修复（11 项）**
- `retrotoon.world` Security Error 自动换新 CSRF 重试一次（签到/日历各自独立计数），两项严格串行；奖励千分位解析修复
- `bithorlo.site` 入口改 `/index/`（GET/POST/UI 链接同步），已登录有日历 DOM 时不再误报 auth；日历奖励从 notice 优先提取
- `huntorrent.org` 按 `input[name=day]` 精确匹配今日门，已领不再误报「未到时间」
- `yu-scene.net` 日历按服务端 `data-today` 定位今日门；跨日不再用滚动 24h 状态误判已领；面板「重试」同时开转盘与日历两个 tab
- `shadow.vip3ra.org` 礼物与降临节日历改为双任务并行检查并回写子状态，修复「网页已领、面板恒未领」
- `samaritano.cc` 刮刮卡根因重做：长期跳过表 + 302 落地页识别，只跳刮刮卡路径、不误伤正常活动
- `podzemlje.net` 历史月份门不再被误认今日已领
- `luminarr.me` 收窄 P1 后按日期键判今日，不再跨日误挡
- `hellenic-hd.cc` 陈旧状态清为 available 自愈
- 「重置今日」漏清子状态/奖励/站点专属键修复；`giftCell` 认已领状态并把窗口放宽到 24 小时，覆盖 clearjav/huntorrent/hdturk/c411/alabala 等

**面板（3 项）**
- 点击站点域名在 `#pt-view` 标签纯打开网页，不触发扫描/领取/自动流水线
- 面板新增多机会转盘复查间隔配置输入框（1–24 小时）
- CDN 资源版本号同步为 `?v=11.0.30`（含 `pt-core.js` / `pt-config.js`）

### 11.0.29
本次为 12/05–12/07 三批本地适配的统一发版，共 55 项改动合并为一条。以下按主题归并：

**新增站点与玩法（16 项）**
- 新增圣诞日历 / 活动页适配：`oldtoons.world/events/13`、`thorhub.eu/events/2`、`clearjav.com/events/9`（自制 31 天）、`huntorrent.org/advent`（24 天 door）、`bitbazis.net/advent/naptar.php`（3D）、`diablotorrent.net/advent`（da-door）、`shadow.vip3ra.org/advent-calendar`（降临节日历，与已有每日礼物双任务并行）、`bithorlo.site`、`fileiplay.org`、`c411.org`、`happyfappy.net`、`mese-vilag.net`、`bigcore.eu`、`punck-tracker.net`、`torrentmasters.org`、`alabala.net`（32 天）
- 新增 `hdturk.club` 每日礼物盒（Hediye Kutusu → POST `/giftbox/claim`），并修复其登录态误报
- `nordicq.org/events/1` 奖励解析修正：12/5 应为 3 Freeleech Tokens（此前误读成 12/1 的 5 FL）
- 站点数由 61 增至 77，处理器由 16 类增至 36 类

**领取协议修复（8 项）**
- 405 根因修复：`midnightscene.cc`、`clearjav.com`、`homiehelpdesk.net`、`luminarr.me`、`generation-free.org`、`yu-scene.net` 的 Laravel 表单跨站 POST 被 `SameSite=Lax` 拦为 405。改为识别 405 后降级为**同源 tab 领取**，并补 `X-CSRF-TOKEN` 头
- `yu-scene.net` 日历领取成功却显示未领（服务端日被活动文案日期污染），且点转盘误跳 `/events/10`；现在只采信日历 `.door--today` 的 `#dN`，转盘固定直达 `/prize-wheel`
- `diablotorrent.net` 把 12/5 当成 12/6 已领（抓了第一个 `is-open` 历史门）；改为按服务端 `.is-today` 的 `data-day` 精确定位今日门
- `bithorlo.site` 网页已领但面板显示"冷却中/跳过"（冷却分支直接 skip 不读页面）；改为冷却时先只读页面核实服务端状态

**日历解析稳健性（7 项）**
- 五站（mese-vilag / bigcore / punck-tracker / torrentmasters / bitbazis）"已领却显示未领/领取中"：根因是 `noteServerDay('#dN')` 让日期键被写成 `#d6`，而判定用 `YYYY-MM-DD` 严格比较。改为统一写本地日期，并在探测入口自动清理历史 `#dN` 错误键，老用户无需手动重置
- 排查全部 15 个日历解析函数，修正 3 处"靠 DOM 顺序挑门"的解析（bithorlo / Unit3D `--today-claimed` 兜底 / UG 礼物页），改为**按日号取最大**，门 DOM 乱序不再误读历史奖励
- 顺带修复中文日历标题 `12月7日` 的日号解析（原正则要求数字前有空格，中文界面会漏）

**时区与日界（4 项）**
- 引入统一的服务端日观测层（`noteServerDay` / `dayDone` / `markDayDone`），22 个 handler 的"今日已领"判定改用站点时区基准；服务端日早于本地今天时不再误判为已领
- 每个 UTC 日自动"轻量重置今日"，取代手动重置；匈牙利日历系在前置短路命中时仍读页面复核
- `reconcileDayStateAll()` 每日清理日期键与状态缓存，保留失败冷却

**重试与限流（6 项）**
- 分级重试冷却：临时失败 5 分钟短冷却、每日 3 次快速重试，第 4 次回落 30 分钟；25 处冷却判断与 62 处 attempt 写入统一改造
- `0dayfiles.net` 站点故障每日探测上限 3 → 2 次
- `dirtybytes.net` / `digitalcore.club` 每日仅 1 次登录奖励，领到后 24h 内不再重复探测
- `retrotoon.world` 签到 + 圣诞日历两项都完成后 24h 内不再重复探测
- `peergarden.org` / `nordicbytes.org` 转盘 24h 锁改为 15 分钟复查（当天追加的转盘次数不再被挡住），服务端明确无次数才拉长到 2 小时

**UI 与架构重构（12 项）**
- 面板重构为**沉浸式大面板 + 浮层双模式**，新增统计卡、搜索、状态筛选与诊断折叠区；单站渲染异常互相隔离
- 状态脚注去重：`claimed` / `already` 不再重复一行复述
- `polishtorrent.top` / `myfunzone.org` 每日奖励与转盘拆成两个独立入口，后台并行探测并分别写入子状态；没有每日奖励时显示"没有"而非"未单独探测"
- `shareisland.org` / `seedcore.net` 多任务结果按任务留档并汇总，UI 不再互相覆盖（此前只显示最后一项的奖励）
- 整体重构：站点配置外置到新增的 `dist/pt-config.js`（`SITE_OVERRIDES` / 时区 / 暂停），合并 `giftCell` / `makeHasTask` 等通用工厂，压缩重复代码
- CDN 资源版本号同步为 `?v=11.0.29`（含新增的 `dist/pt-config.js`）

### 11.0.28
- 新增 `nordicbytes.org/games/calendar` 圣诞日历领取：接在原有每日转盘之后串行执行，识别 Vue 组件的 `Open door N` 按钮，按 `:opened-days` / `.calendar-tile.is-opened` 与中奖列表确认结果并解析奖励
- 面板新增 NordicBytes 圣诞日历状态行与直达链接；按 `Europe/Oslo` 判定当日，仅在 12 月 1–24 日调度，支持每日流水线与重置今日
- CDN 资源版本号同步为 `?v=11.0.28`

### 11.0.27
- Aftershock 圣诞日历：按真实回执 `<img alt="Kinyitott N. nap" title="Jutalmad: ...">` 确认领取并把匈牙利语奖励翻译成中文展示，例如 `2.67 GB feltöltés és 1035 bónuszpontot kapott.` → `2.67 GB 上传 + 1035 奖励积分`；已开门的门不再等待 12 秒超时
- CDN 资源版本号同步为 `?v=11.0.27`

### 11.0.26
- 修复面板 HTML 资源加载失败导致 🎁 悬浮球完全不显示：jsDelivr 会把 `dist/dashboard.html` 301 跳转到 raw.githubusercontent.com（国内常被阻断），备用源 unpkg 又返回 404；改用 `dist/dashboard.tpl`，并在主脚本内联同款模板作为兜底，CDN 异常时也能正常渲染面板
- CDN 资源版本号同步为 `?v=11.0.26`

### 11.0.25
- 修复 jsDelivr `@main` 资源缓存滞后导致新增站点 `aftershock.hu` 不显示 🎁 面板：`SITE_OVERRIDES` 本地兜底站点配置与 `Europe/Budapest` 时区，主脚本更新后立即可用，不必等 `sites.json` / `timezone.json` 刷新
- CDN 资源版本号同步为 `?v=11.0.25`

### 11.0.24
- 新增站点 `aftershock.hu`（61 站）及圣诞日历 handler：按 `Europe/Budapest` 日期匹配 `/aven.php` 上 `action=claim_advent` + `advent_day=当天` 的 POST 表单，自动提交当天门的按钮
- 跨 POST 回跳用 sessionStorage 记录按钮 HTML 指纹，结合匈牙利语成功提示（Gratulálok / Nyertél / Megnyitottad 等）和按钮状态变化确认结果，按站点日期当日幂等；仅在 12 月 1–24 日调度
- 面板新增 Aftershock 圣诞日历状态行和「🎄 圣诞日历」直达链接，站点表与时区表同步更新
- CDN 资源版本号同步为 `?v=11.0.24`

### 11.0.23
- 新增 `retrotoon.world` 圣诞日历（`/advent.php`）当日礼物领取：按 Asia/Shanghai 日期匹配 `.adv-door` 的 `.adv-num`，识别 `adv-door--opened`（已领并解析 `+10 FL` 等奖励）、`adv-door--missed`（错过）、锁定/可领取门
- 严格串行：同一标签页先完成 `/attendance.php` 每日签到，再自动跳转 `/advent.php` 领取当日礼物；签到已完成时仍会继续尝试日历，不会并发抢同一站点状态
- 跨 POST 回跳用 sessionStorage 标记确认领取结果，按站点日期做当日幂等；12 月 1–25 日才调度，面板增加圣诞日历状态行与直达链接
- CDN 资源版本号同步为 `?v=11.0.23`

### 11.0.22
- 借鉴 PT-depiler 的收敛架构：新增统一响应诊断 `diagnoseResponse()`，按「CF 拦截 → noLoginAssert 登录契约 → HTTP 状态码 → 正文」单点分派；`pt-core.js` 集中实现 `isCloudflareBlocked()`（cf-mitigated、521/522/523、403 关键字、挑战页）并保留原始响应头供诊断读取
- `noLoginAssert` 结构化站点契约：默认状态码 / URL 模式 / Refresh 头 / 短响应内容判定，支持 `jme-reunit3d.de`（德语）、`turkseed.com`（土耳其语）等站点覆盖
- 新增 SSL/TLS 故障状态与诊断码：`ERR_SSL_VERSION_OR_CIPHER_MISMATCH` 等 TLS 不兼容不再混在「网络异常」里；0dayfiles.net 增加 30 分钟缓存的可达性预检，当前打不开会明确显示 `SSL_CIPHER · TLS 不兼容`，不会被本地任务键误报成「有活动」
- 面板在状态列显示诊断码（悬浮查看含义），底部增加诊断码图例；汇总栏常驻「未登录 / 异常站点」提醒，维护、429、404、CF、超时各自可读
- 新增「每日自动流水线」：每天首次打开受控站点自动执行「重置今日 → 🔍 扫描全部 → ▶ 串行领取」，跨标签页按日期去重；面板和菜单均可手动一键触发，开关可关闭
- 🎁 折叠悬浮球支持拖动到任意位置并记忆坐标，菜单可一键复位；拖动不会误触展开
- CDN 资源版本号同步为 `?v=11.0.22`

### 11.0.21
- 新增 `0dayfiles.net` 圣诞倒数礼物：识别 `/holidays/christmas` 上 `Unwrap today's gift` 表单，自动提交到 `/holidays/christmas/advent`
- 跨 POST 回跳用 sessionStorage 记录提交前点灯数，按「点灯数增加 / 礼物表单消失 / 页面提示」判定成功，避免误报已领或反复提交
- 礼物按站点 UTC 00:00 重置，当日只领一次；仅在 12 月 1–27 日调度，非活动季不空开标签
- 面板 0DayFiles 单元格新增圣诞礼物状态行，操作列新增「🎄 圣诞礼物」直达链接；签到/转盘/礼物各自独立状态，互不覆盖
- CDN 资源版本号同步为 `?v=11.0.21`

### 11.0.20
- 修复 `retrotoon.world` 反复刷新却签到失败：移除 11.0.16 起加入的「当日一次性点击锁」（`RETROTOON_ATTEMPT_KEY`）——一旦某次 POST 因网络/CSRF/页面慢失败，当天就再也不会点按钮，永久卡在 failed
- 签到判据回归 11.0.11~11.0.13 的简洁可靠逻辑：`Claim Daily Reward` 提交按钮在 = 未签到就点，按钮消失 = 已签到；不再依赖日历格/文案去猜成功与否
- 提交冷却从「当日一次」改为 60 秒短冷却，只挡住回执页瞬间的重复提交，超时后允许自愈重试
- CDN 资源版本号同步为 `?v=11.0.20`

### 11.0.19
- 修复德语站 `jme-reunit3d.de` 未登录被误报「该站无活动页面 (404)」：登录页判定（多语言）提到 404 判定之前——`classifyHtml` 先把登录页归为 `auth`，再看 404/维护页
- 登录页识别加入德语（`Einloggen` / `Anmelden` / `Nutzername` / `Passwort` / `Registrieren` 等），沿用土耳其语识别；本地语言词需与密码输入框同时出现才判定，避免正文里「Passwort ändern」误报
- 修正 4 处探测顺序（`readPage` / `loadEventPage` / 远程提示 / 自动发现路径）：改为先读 body 判登录页、再按 HTTP 状态码判 404/5xx；未登录站返回 404 且 body 为登录页时正确归类 `auth`
- 新增通用兜底：探测结果为 `inactive(404)` / `timeout` 时，做一次轻量首页登录态复核（10 分钟缓存），命中即改判 `auth`；「活动列表为空/已过期」等已登录结果不复核，避免拖慢扫描
- CDN 资源版本号同步为 `?v=11.0.19`（含改动过的 `pt-core.js`）

### 11.0.18
- 按真实页面 DOM 重构 `retrotoon.world/attendance.php` 签到：签到按钮只认 `input[name="claim"][type="submit"]`（value 为 `🎁 Claim Daily Reward`），不再被中文关键词或 `<a href="attendance.php">Claim it now!</a>` 导航链接干扰
- 成功判定改用页面真实信号：当天日历格 `.att-cal-cell--today` 变为 `.att-cal-cell--claimed` 且出现 `.att-cal-claimed-tag`（如 `✓ +104pts`），同时顶部 `Daily Gift Available!` 横幅消失；奖励直接从当天格提取
- 表单是 `method=post` 且无 action，POST 回当前页不带 `?claimed=1`：删除该死代码，改为提交前写标记、回执页据此判定「本次领取成功」并上报 `claimed`，避免误报 `already` 或反复刷新
- CDN 资源版本号同步为 `?v=11.0.18`

### 11.0.17
- 修复 `retrotoon.world` 反复刷新却不签到：签到按钮定位不再点 `<a>` 导航链接（那通常指向 `/attendance.php` 自身，只会刷新页面），只认真正的提交按钮；同一天自动点击最多一次，签到提交后带 `#pt-claim` 刷新回来会停止，不再无限重复
- 修复 `turkseed.com` 未登录却显示「探测超时」：`pt-core.js` 的登录页识别加入土耳其语（`Hesap Giriş` / `Giriş Yap` / `Kullanıcı Adı` / `reşifre`），并为该站加一次 5 秒登录态预检，命中即直接归类 `auth`，不再耗尽 20 秒探测预算
- CDN 资源版本号同步为 `?v=11.0.17`（含改动过的 `pt-core.js`）

### 11.0.16
- 撤销 11.0.15 中把 `retrotoon.world` 误判为 UNIT3D 转盘的改动：该站只有 `/attendance.php` 签到，恢复原 `retrotoon` handler 与 `rewardPath`
- 修复 RetroToon 误报「今日已领取」：不再固定等 300ms、不再只认 `name=claim`；按钮定位放宽到「签到 / 领取 / 每日奖励 / claim / attend / check in」，最多等 5 秒；只有页面明确显示今日已签到才报 `already`，否则报 `failed` 并输出 `[RetroToon]` 诊断日志
- 跳转 `/attendance.php` 时保留 `#pt-claim` 标记，避免跳转后脚本认不出这是领取 tab
- Peergarden / NordicBytes 的中文转盘识别（11.0.15 加入）保留；两站冷却继续隔离；CDN 资源版本号同步为 `?v=11.0.16`

### 11.0.15
- 为 Peergarden / NordicBytes 中文 UI 加入转盘文案识别：角标「幸运转盘 1次」、按钮「转动转盘」、完成态「剩余 0 次 / 没有转盘机会」、奖励「你获得 / 恭喜获得 / 奖励：」，奖励单位支持「积分 / 金币 / 上传额度 / 免费令牌 / 邀请名额 / 担保令牌 / 个人免费」
- 注：本版对 `retrotoon.world` 的 handler 判断有误（误当作转盘站），已在 11.0.16 撤销

### 11.0.14
- 新增 `peergarden.org` 每日转盘：界面与 NordicBytes 相同的 UNIT3D Livewire 浮窗（「Spinning wheel / 1 spin」角标 + 「Spin the wheel」按钮 + Daily visit），复用同一套 `unit3dspin` handler
- NordicBytes 与 Peergarden 共用 `$wire` 直调 + DOM 点击兜底；冷却改为按站点独立键（`pt_unit3d_spin_next_v1_<host>`），旧 NordicBytes 冷却键自动迁移，避免两站互相占用每日次数
- 站点数增至 60，已加入 `@match`、活跃站点表与探针表；CDN 资源版本号同步为 `?v=11.0.14`

### 11.0.13
- `nordicbytes.org` 转盘领取升级：根据抓到的 `POST /livewire/update` 请求确认该站只有 Livewire 单一入口（需 CSRF `_token`、`wire:snapshot` + checksum、`x-livewire`、登录 Cookie，固定 curl 无法重放；抓到的包是 `footer-statistics` 轮询而非转盘组件）
- 领取改为优先从页面 `wire:click` 解析转盘方法名，调用 Livewire 自己的 `$wire.<method>()`，不再依赖 Spin 按钮可见或弹窗已展开；调用失败才回退原来的角标/DOM 点击流程
- 若方法返回值或页面结果文案中出现奖励文本则直接提取，保留 24h 本地冷却；CDN 资源版本号同步为 `?v=11.0.13`

### 11.0.12
- 新增 `nordicbytes.org` 每日转盘：该站转盘是 **Livewire 浮窗组件**，点「Spin the wheel」实际发 `POST /livewire/update`（带一次性加密 snapshot，F12 找不到独立领取 API、也无法用 curl 重放），因此采用「开 tab → DOM 点击 Spin 按钮 → 等转盘结果」的方式领取
- 多重回退定位：优先弹窗内 Spin 按钮文本，其次右上角「Spinning wheel / 1 spin」角标（先点开弹窗），最后回退到带 `wire:click` 的可点击元素；适配页面结构改动
- 奖励数量从结果文案（如 `You won! 5,000 Bonus points`）提取，兼容奖品名兜底；本地 24h 冷却避免重复点击
- 站点已加入活跃表与脚本 `@match`，CDN 资源版本号同步为 `?v=11.0.12`

### 11.0.11
- 新增 `shadow.vip3ra.org` 每日礼物支持：自动从页面读取 CSRF Token 并 POST `/daily-gift/claim`，Token 过期会自动刷新重试
- 站点 JSON 没有独立的数量字段，奖励数量从响应 message（如 `You received 161 bonus points!`）中提取；若站点以后增加 `reward` / `points` 等字段会优先使用
- 今日已领、未登录、419 Token 过期、服务器错误等响应分别归类为 `already` / `auth` / `failed` / `maintenance`
- 站点已加入活跃表与脚本 `@match`，CDN 资源版本号同步为 `?v=11.0.11`

### 11.0.10
- 强化登录态识别：同时检查重定向目标路径与页面 HTML（含土耳其语 `Hesap Giriş` 等本地化登录页），`turkseed.com`、`podzemlje.net`、`tracker.vietmediaf.store` 等站点未登录时不再被误判为「活动列表为空」或拖到超时，统一归类为 `auth`
- 「立即扫描全部」结束后统一弹出未登录汇总提醒，并在面板顶部常驻显示未登录站点数量与名单
- 探测阶段改用短超时 + 短退避重试（常规站点单次 7 秒、最多 2 次），慢站点不再把 20 秒探测预算耗在限速 sleep 上；`jme-reunit3d.de` 保留长超时
- 新增跨标签页「站点忙碌锁」：`withTab`、手动重试、串行领取期间，其他标签页不会再把 `pending/claiming` 误清理成 `timeout`，解决 `tracker.vietmediaf.store` 领取被拖慢数分钟的问题
- CDN 资源版本号同步更新为 `?v=11.0.10`

### 11.0.9
- 修复用户手动打开 `seedcore.net` / `czteam.me` 首页时被自动领取并关闭标签页的问题：领取和自动关闭现在只对脚本自己打开的标签生效（以初次加载时的 `#pt-claim` / `#pt-detect` / `#pt-pumpkin` 标记为依据），用户浏览器打开的页面由用户控制

### 11.0.8
- `oldtoons.world` 已恢复正常：移除维护暂停，恢复常规扫描与自动领取；一次性清除暂停期间留下的旧状态并触发立即重扫，避免被 12 小时状态缓存或 1 小时自动扫描间隔挡住

### 11.0.7
- CDN 资源链接加版本号（`?v=11.0.7`），绕过 jsDelivr 对 `@main` 分支的 12 小时缓存，更新脚本即可立刻拿到最新资源

### 11.0.6
- `torrenthaven.org` 已并入 `infinityhd.net`：从活跃站点表、脚本匹配规则和本地缓存中移除
- `v3x.club` 改为独立 `v3x` handler：签到与转盘直接 POST `api.v3x.club`，不再跳转不存在的 `/events` 页面

### 11.0.5
- 支持站点改名（`emu-warez.com`），旧域名记录自动清理
- 新增站点维护暂停机制，维护期不探测、不计失败

### 11.0.4
- 南瓜活动增加当日尝试上限（3 次，间隔 30 分钟），避免无限重试
- 「重置今日」不再清除"活动已下线"标记
- 转盘冷却时间加合理性校验，异常值按 26 小时兜底并记日志
- 连续超时计入自动降级

### 11.0.3
- 扫描并发提到 6，全局超时按站点数自适应
- 缺时区的站点同时接受 UTC+8 与 UTC 两个日期
- 新增状态变化日志，便于排查

## 免责声明

本项目仅用于**个人账号的每日签到自动化**，不提供账号、邀请或任何绕过站点权限的功能。使用前请确认不违反各站点的用户协议；因使用本脚本导致的账号风控、封禁等后果由使用者自行承担。

## 许可证

[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)

作者：Whale, DeepSeek
