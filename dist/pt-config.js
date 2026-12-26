/* PT-Daily-Reward-Dashboard 站点配置（从主脚本分流）
 * 通过 @require 加载，暴露全局 PT_CONFIG。
 * 与 pt-core.js 同版本、同一条 CDN 路径，两者同进同退：
 * pt-core.js 加载失败主脚本会直接 return，因此这里无需复制整份配置兜底；
 * 万一仅本文件缺失，下方空配置会让脚本退回 CDN sites.json / timezone.json 的基础配置。
 */
var PT_CONFIG = (function () {
    'use strict';

    const SITE_OVERRIDES = {
        // bitporn.eu 2026-12-13 改 SvelteKit 新架构，旧 UNIT3D 适配作废：走 /api/daily 签到。
        'bitporn.eu': { handler: 'bitporndaily', rewardPath: '/arcade/daily' },
        // znth.cx 活动在 /giveaways/7，/events 为 404；本地兜底防 CDN sites.json 滞后
        'znth.cx': { handler: 'unit3d', rewardPath: '/giveaways' },
        // emuwarez 2026-11 换域名：旧域名下线，新域名沿用 unit3d 的 /events
        'emuwarez.com': null,
        'emu-warez.com': { handler: 'unit3d', rewardPath: '/events' },
        // torrenthaven.org 2026-11 已合并入 infinityhd.net：旧域名不再探测，也不出现在活跃/已停止表
        'torrenthaven.org': null,
        // v3x.club 没有 /events：签到与转盘走独立 API handler，避免 CDN 旧配置把它带回 unit3d
        'v3x.club': { handler: 'v3x' },
        // clearjav.com/events/9 是自制 31 天圣诞日历（12/2–12/31）：当天格是
        // article.events__prize.is-today（无 .events__prize-icon），通用 UNIT3D 探针认不出。
        // 走专用 cjadvent：原生表单 POST /events/9/claims（_token）+ 回读 is-claimed 确认。
        'clearjav.com': { handler: 'cjadvent', rewardPath: '/events/9' },
        // huntorrent.org/advent 是自制 24 天 advent-door 日历：当天门是
        // form.advent-door-today.advent-door-ready（action=open，切勿点 open_paid），
        // 通用 UNIT3D 探针认不出；走专用 htadvent：原生表单 POST /advent?year=（csrf_token +
        // action=open + year + day），回执 JSON success/reward_label + 回读 opened 确认。
        'huntorrent.org': { handler: 'htadvent', rewardPath: '/advent' },
        // shadow.vip3ra.org 有两个独立任务：每日礼物（悬浮按钮 POST /daily-gift/claim）
        // 与降临节日历（/advent-calendar，原生表单 POST /advent-calendar/collect，_token + day）。
        // handler 保持 shadowgift 走礼物主流程，日历由 SITE_PROBES 并行叠加处理。
        'shadow.vip3ra.org': { handler: 'shadowgift', rewardPath: '/' },
        // nordicbytes.org / peergarden.org 的每日转盘是同一套 UNIT3D Livewire 浮窗组件，
        // 没有独立领取 API，统一用 unit3dspin handler（$wire 直调 + DOM 点击兜底）
        'nordicbytes.org': { handler: 'unit3dspin' },
        'peergarden.org': { handler: 'unit3dspin' },
        // aftershock.hu 圣诞日历：jsDelivr @main 的 sites.json 可能滞后数小时，
        // 这里本地兜底，保证新站点随主脚本立即可用（CDN 追上后配置一致，不会冲突）。
        'aftershock.hu': { handler: 'aftershockadvent', rewardPath: '/aven.php' },
        // ztracker.cc 圣诞日历：/aven.php 当天门是 GET 链接 ?act=<日号>（无 POST 无 csrf），
        // 专用 ztadvent 探针即领取；日号按页面 "A mai dátum" 校准。本地兜底防 CDN sites.json 滞后。
        'ztracker.cc': { handler: 'ztadvent', rewardPath: '/aven.php' },
        // speedapp.io Christmas week：JSON API 门牌，GET 读状态 / POST body {} 领取。
        'speedapp.io': { handler: 'speedappdoors', rewardPath: '/api/events/christmas_week/doors' },
        // retroflix.net 与 speedapp.io 同一套 API Platform 后端（christmas_week 门牌）。
        'retroflix.net': { handler: 'retroflixdoors', rewardPath: '/api/events/christmas_week/doors' },
        // seedfile.io Christmas gift：htmx 表单 POST _csrf 领取，活动季 12/20–1/15 跨年。
        'seedfile.io': { handler: 'seedfilegift', rewardPath: '/gift' },
        // tracker.vietmediaf.store 的 /giveaways/2 是 Rigged Lucky Spin（独立 claims API），
        // 不再是普通 UNIT3D /giveaways 每日列表；CDN 的 sites.json 滞后时必须本地兜底。
        'tracker.vietmediaf.store': { handler: 'vmfspin', rewardPath: '/giveaways/2' },
        // c411.org 圣诞日历：/community/noel/calendrier，通过 /api/advent/* 领取和回读状态。
        'c411.org': { handler: 'c411calendar', rewardPath: '/community/noel/calendrier' },
        // happyfappy.net 圣诞日历：/events.php?id=5 表单 POST（token/event/date），UTC 00:00 重置。
        'happyfappy.net': { handler: 'happypadvent', rewardPath: '/events.php?id=5' },
        // oldtoons.world 有两个独立每日任务：/games 免费转盘（POST /games/spin）
        // 与 /events/13 圣诞日历（原生表单 POST /events/13/claims）。
        // handler 保持 otwspin 让转盘走原路径，日历任务由 SITE_PROBES 叠加处理。
        'oldtoons.world': { handler: 'otwspin', rewardPath: '/games' },
        // docspedia.world /wheel.php 是独立免费转盘（multipart POST mode=free），
        // 站点另有「Spin for 200 points」付费转盘，绝不发送 mode=paid 或点击该按钮。
        'docspedia.world': { handler: 'docspediawheel', rewardPath: '/wheel.php' },
        // trackerpmr.com /wheel.php 每日转盘：multipart POST a=spin&wh_t（token 来自 #wh-data），
        // won.t=again 表示累积免费机会可继续转；网站时区固定 UTC+4，与用户本地时差 4h。
        'trackerpmr.com': { handler: 'pmrwheel', rewardPath: '/wheel.php' },
        // mese-vilag.net / bigcore.eu / punck-tracker.net / beload.org 圣诞日历：同一套 /adventinaptar.php POST，无 CSRF；按 Europe/Budapest 当天日期领取。
        'mese-vilag.net': { handler: 'meseadvent', rewardPath: '/adventinaptar.php' },
        'bigcore.eu': { handler: 'bigcoreadvent', rewardPath: '/adventinaptar.php' },
        'punck-tracker.net': { handler: 'punckadvent', rewardPath: '/adventinaptar.php' },
        'beload.org': { handler: 'bladvent', rewardPath: '/adventinaptar.php' },
        // 2026-12-12：torrentmasters.org 关停（/advent/ 实测 HTTP 503），圣诞日历迁至 torrentmasters.pro。
        // 同一套匈牙利日历脚本，入口 /advent/（kat=yes&day=N，无 CSRF）；旧域名不再出现在活跃表。
        'torrentmasters.pro': { handler: 'tmadvent', rewardPath: '/advent/' },
        // bitbazis.net 是同一套匈牙利日历脚本的 3D 版本：展示页 /advent/naptar.php，
        // 领取仍 POST /adventinaptar.php（kat=yes&day=N），已领状态在 #advent-state JSON 的 claims 里。
        'bitbazis.net': { handler: 'bbadvent', rewardPath: '/advent/naptar.php' },
        // diablotorrent.net /advent 是自制 da-door 日历：POST /advent/open?c=<token>，body day=N&test=0。
        'diablotorrent.net': { handler: 'dbadvent', rewardPath: '/advent' },
        // infinityhd.net /events/4 是圣诞日历 reel（POST claims + x-csrf-token），不是普通 /events 转盘；
        // 保持 handler=infinityhd 走通用日常奖励，日历季由专用 ihdreel handler 拦截。
        'infinityhd.net': { handler: 'infinityhd', rewardPath: '/events' },
        // majomparade.eu 圣诞日历：领取动作由页面表单/按钮生成，运行时提取，避免依赖旧抓包字段。
        'majomparade.eu': { handler: 'majomadvent', rewardPath: '/adventijatek' },
        // generation-free.org 圣诞日历：无 JSON API；原生表单 POST /christmas-calendar/N/claim（_token）。
        'generation-free.org': { handler: 'gfadvent', rewardPath: '/christmas-calendar' },
        // luminarr.me / homiehelpdesk.net 的节日日历都在 /giveaways/N：无 JSON API，
        // 当天卡片是 .events__prize-icon--today-unclaimed + form POST /giveaways/N/claims（_token）。
        'luminarr.me': { handler: 'ugiftform', rewardPath: '/giveaways/3' },
        'homiehelpdesk.net': { handler: 'ugiftform', rewardPath: '/giveaways/8' },
        // bithorlo.hu（原 bithorlo.site / zcore.hu 两站合并，2026-12-19 二次迁移）圣诞日历：
        // 独立页 /advent/，24 个 div.box[data-id=N]（乱序，已开带 opened 类），
        // 领取 POST /advent/do（day=日号，XHR），成功 JSON {"success":true,"message":...}。
        'bithorlo.hu': { handler: 'bhowedvent', rewardPath: '/advent/' },
        // fileiplay.org 圣诞日历：/advent/christmas-2026 是独立活动页（不是 UNIT3D /events），
        // 领取走 JSON API POST /advent/christmas-2026/claim，body {"day":N} + X-CSRF-TOKEN。
        'fileiplay.org': { handler: 'fipadvent', rewardPath: '/advent/christmas-2026' },
        // alabala.net 圣诞日历：无 JSON API，提交 events.php 原生表单（_token + act=claim + id=1）。
        'alabala.net': { handler: 'alaadvent', rewardPath: '/events.php?id=1' },
        // thorhub.eu /events/2 是标准 UNIT3D 圣诞日历：当天格 POST /events/2/claims（_token）。
        // 走通用列表→详情→后台直领流程；本地兜底避免 CDN sites.json 缓存滞后导致漏站。
        'thorhub.eu': { handler: 'unit3d', rewardPath: '/events' },
        // hdturk.club 首页「Hediye Kutusu」每日礼物盒：无 /events，
        // 领取走 JSON API POST /giftbox/claim（空 body + X-CSRF-TOKEN），
        // 回执形如 {"ok":true,"type":"bonus","label":"18,310 puan"}。
        'hdturk.club': { handler: 'hdtgift', rewardPath: '/' },
        // dasunerwartete.biz 圣诞日历：/weih.php 24 扇门 DOM 乱序，当天门号=柏林日期，
        // 领取走原生表单 POST weih.php（csrf_token + tor=门号），回执为空需回读 is-opened。
        'dasunerwartete.biz': { handler: 'duadvent', rewardPath: '/weih.php' },
        // samaritano.cc 的 /events/14 是「Raspadinha Samaritano」刮刮卡（有效期 2026-01-28 ~ 2030-01-30，
        // 每天都会被当成「今日活动」）。它不是奖励格：页面 302 到站点自己的游戏页 /raspadinha，
        // 每打开一次就触发一次登录 → 反复登录 → 站点限制。
        // 长期跳过 /events/14；/events/60（Loteria Semanal）是正常奖励，照常参与。
        // rewardPath: '/events' 让页内导航直接读活动列表（列表已过滤掉刮刮卡），
        // 不会再靠 autoDetectRewardPath 打分把 /events/14 捡回来。
        'samaritano.cc': { handler: 'unit3d', rewardPath: '/events', skipEventPaths: ['/events/14'] },
        // torrentleech.cc 圣诞礼物：/profile/<user>/gifts 是自制礼物日历（不是 UNIT3D /events），
        // 领取走 JSON API POST /user/account/claim.gift（date=YYYY-MM-DD&userID=<giftUserID>，
        // X-Requested-With: XMLHttpRequest），回执 {"perk":"10 GB of upload Credit"}。
        // 每天 GMT 00:00–23:59 仅 1 份（12/15–1/1），日界 UTC；CDN 滞后时本地兜底。
        'torrentleech.cc': { handler: 'tlgift', rewardPath: '/profile/linlikun/gifts' },
        // herobit.info 圣诞日历：/advent.php 是自制 24 门日历（不是 UNIT3D /events），
        // 当天门由服务端标记 is-today，领取 POST /advent.php（body day=N +
        // X-Requested-With），回执 {"error":false,"text":"Jutalmad: ..."}。
        // 门 DOM 乱序须按服务端当天门匹配；12/1–24，欧洲中部时间日界；CDN 滞后本地兜底。
        'herobit.info': { handler: 'hbadvent', rewardPath: '/advent.php' },
    };

    // 时区同理：CDN 的 timezone.json 还没刷新时，按站点本地午夜判定当日门。
    const SITE_TIMEZONE_OVERRIDES = {
        'aftershock.hu': 'Europe/Budapest',
        // ztracker.cc 匈牙利语站（Ztracker 源码系），日历按布达佩斯当天日期领取。
        'ztracker.cc': 'Europe/Budapest',
        // speedapp.io 罗马尼亚站（用户 profile timezone Europe/Bucharest），门日期按其时区。
        'speedapp.io': 'Europe/Bucharest',
        // retroflix.net 与 speedapp.io 同平台，门日期同样按布加勒斯特时区。
        'retroflix.net': 'Europe/Bucharest',
        'nordicbytes.org': 'Europe/Oslo',
        'tracker.vietmediaf.store': 'Asia/Ho_Chi_Minh',
        'oldtoons.world': 'Europe/Berlin',
        // bitbazis.net 3D 日历页内嵌 #advent-state 明确带 "timeZone":"Europe/Budapest" 与服务端 time。
        'bitbazis.net': 'Europe/Budapest',
        'mese-vilag.net': 'Europe/Budapest',
        'bigcore.eu': 'Europe/Budapest',
        'punck-tracker.net': 'Europe/Budapest',
        'beload.org': 'Europe/Budapest',
        'torrentmasters.pro': 'Europe/Budapest',
        'infinityhd.net': 'UTC',
        // v3x.club 日历按巴黎时间开格：12/1–24 降临节、12/25–1/1 圣诞后日历，expected 用当天巴黎日期。
        'v3x.club': 'Europe/Paris',
        'majomparade.eu': 'Europe/Budapest',
        // midnightscene.cc Advent 页 data-event-countdown 的 datetime 为 2026-12-06T00:00:00+00:00 → 日界 UTC。
        'midnightscene.cc': 'UTC',
        // 法语站，日历页脚时间与 1er décembre 文案按欧洲时区；实际以页面 available 格子为准。
        'generation-free.org': 'Europe/Paris',
        // 站点未明示时区；实际重置时间以页面「Spins reset in Xh Ym」为准（写入 DP_SPIN_NEXT_KEY）。
        'docspedia.world': 'UTC',
        // trackerpmr.com 转盘页 datetime 为 +04:00（now=10:35:59 对 UTC 06:35:59），网站固定 UTC+4；
        // 日界按网站午夜（state.next 为绝对时间戳），幂等以 state.next 为准，不用本地时区。
        'trackerpmr.com': 'Asia/Dubai',
        'c411.org': 'Europe/Paris',
        // 页面页脚明确：One gift per day · Resets at 00:00 UTC
        'happyfappy.net': 'UTC',
        // /giveaways/N 的当天门由站点服务端按 .events__prize-icon--today-* 标记；
        // 领取以页面状态为准，这里给日期键一个稳定兜底时区。
        'luminarr.me': 'UTC',
        'homiehelpdesk.net': 'UTC',
        // bithorlo.hu（原 bithorlo.site / zcore.hu）圣诞日历：匈牙利语站，December 1–24 按欧洲中部时间开格。
        'bithorlo.hu': 'Europe/Budapest',
        // fileiplay.org 圣诞日历：页面 data-next-time 显示下一个礼物在 00:00+00:00 开放，日界即 UTC。
        'fileiplay.org': 'UTC',
        // torrent.desi：站点本地时区（IST），每日免费转与 /events 每日奖励同一天界。
        'torrent.desi': 'Asia/Kolkata',
        // alabala.net：页面服务端时间 +0200 且文案 'the day changes at midnight' → 保加利亚本地午夜。
        'alabala.net': 'Europe/Sofia',
        // hdturk.club 为土耳其语站，参照同地区 turkseed.com 使用 Europe/Istanbul；
        // 材料未给出礼物盒重置时刻，实际已领状态以服务端回执为准。
        'hdturk.club': 'Europe/Istanbul',
        // dasunerwartete.biz 德语站，圣诞日历当天门按中欧时间（柏林）日期。
        'dasunerwartete.biz': 'Europe/Berlin',
        // shadow.vip3ra.org 为罗马尼亚站（罗马尼亚国庆/圣尼古拉节日文案）。
        // 日历当天格由服务端 data-state="today" 标记，实际以页面为准；日期键用罗马尼亚本地日兜底。
        'shadow.vip3ra.org': 'Europe/Bucharest',
        // clearjav.com/events/9：材料抓于北京时间 12/5 00:41，页面当天格仍是 "Dec 4 · today"，
        // 说明站点按 UTC 日界（当时 UTC 还是 12/4）；原 Asia/Shanghai 会提前一天，改 UTC。
        'clearjav.com': 'UTC',
        // huntorrent.org 为匈牙利站，服务端的领取历史时间戳与本地日历一致。
        // 材料抓于北京时间 12/4 23:02，页面标「4. nap · ma kinyitható」（当天门第 4 天），
        // 且下一游戏提示「12. 05. 06:00」用本地时间 → 站点按中欧时间日界。
        'huntorrent.org': 'Europe/Budapest',
        // diablotorrent.net 历史页落款 2026-12-05 03:42:50（材料抓于北京时间 12/5 10:48），即 UTC。
        'diablotorrent.net': 'UTC',
        // torrentleech.cc 礼物页明示「from 00:00 to 23:59 of each day (in GMT Time Zone)」。
        'torrentleech.cc': 'UTC',
        // herobit.info 匈牙利语站：页面 serverTime 12/16 03:27 对北京 10:27（UTC+1 冬令时）。
        'herobit.info': 'Europe/Budapest',
    };

    // 维护中站点：until 之前完全不探测（不占扫描时间、不计失败），到期自动回到常规探测
    // oldtoons.world 2026-11-24 已恢复正常（活动页可领取），移除维护暂停并恢复常规扫描
    // 0dayfiles.net 2026-12-10 起 DNS 无法解析（连续多日），暂停 30 天避免每轮白等超时；
    // 到期后自动恢复常规探测，若届时 DNS 仍不通会再次被自动降级。
    const SITE_PAUSED = {
        // hard: true → 硬暂停：完全退出自动扫描与专属定时器（恢复需用户通知，手动单站重试不受影响）；
        // 未标 hard 的站保留旧语义（低频自动探测以便发现恢复）。
        '0dayfiles.net': { until: Date.now() + 90 * 24 * 60 * 60 * 1000, hard: true, reason: 'SSL 不兼容（ERR_SSL_VERSION_OR_CIPHER_MISMATCH），站点故障（2026-12-25 起硬暂停，恢复等用户通知）' },
        'hd-united.vn': { until: Date.now() + 90 * 24 * 60 * 60 * 1000, hard: true, reason: '探测与领取持续超时（claim tab 无回写），站点故障（2026-12-25 起硬暂停，恢复等用户通知）' },
    };

    return { SITE_OVERRIDES, SITE_TIMEZONE_OVERRIDES, SITE_PAUSED };
})();
