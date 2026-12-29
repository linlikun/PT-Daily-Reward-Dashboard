// ==UserScript==
// @name         PT Daily Reward Dashboard
// @namespace    http://tampermonkey.net/
// @version      11.0.38
// @description  多站点 PT 每日奖励控制面板；支持同站点多活动连续领取；极速后台静默领取；多特殊转盘支持；修复 seedpool 隐藏报错及误报成功；新增 polishtorrent/myfunzone/yu-scene 的 /events + 特殊玩法双分支；集成 V11 优化：防风控重试、CDN 兜底、悬浮球 Badge、后台静默、单站日志与插件化重构；torrenthaven.org 已并入 infinityhd.net，移除该旧域名；v3x.club 改用独立 API handler，签到与转盘直接请求 api.v3x.club，不再跳转 /events；CDN 资源链接加版本号绕过 jsDelivr 分支缓存；oldtoons.world 已恢复，移除维护暂停并清除遗留状态；修复用户手动打开 seedcore/czteam 首页被自动领取并关闭标签页的问题；强化多语言登录页/重定向识别，未登录站点统一归类 auth 并在扫描结束后汇总提醒；缩短探测重试退避并为领取中的站点加跨标签页忙碌锁，避免慢站点被陈旧状态清理打断；新增 shadow.vip3ra.org 每日礼物 handler，自动读取 CSRF Token 调用 /daily-gift/claim，并从响应 message 中提取奖励数量；新增 nordicbytes.org 每日转盘 handler，识别 Livewire 浮窗组件并通过 DOM 点击 Spin 按钮领取；nordicbytes 转盘改为优先调用页面内 Livewire $wire action（不受按钮可见性/弹窗状态限制），DOM 点击作为兜底；新增 peergarden.org 同款 UNIT3D 每日转盘，两站共用 unit3dspin handler 且冷却按站点隔离；Peergarden/NordicBytes 中文 UI 转盘文案识别（转动转盘/幸运转盘 1次/积分等）；修复 turkseed.com 未登录被误报探测超时；按真实 DOM 重构 retrotoon.world /attendance.php 签到：只认 input[name=claim] 提交按钮（value 含 Claim Daily Reward），以当天日历格 claimed-tag 与 Gift banner 消失判定成功，加提交标记避免回执页误报 already 或反复刷新；登录页判定先于 404 且覆盖德语 Einloggen 等多语言，未登录站不再误报 inactive/超时，inactive(404)/timeout 追加首页登录态复核；retrotoon.world 签到回归"按钮在就点、按钮没了就是已领"的简洁判据，移除当日一次性锁，改用 60 秒短冷却允许自愈重试；新增 0dayfiles.net 圣诞倒数礼物（/holidays/christmas）：自动提交 Unwrap today's gift 表单，跨 POST 回跳按点灯数/提示确认结果，UTC 日期每日一次并接入面板；借鉴 PT-depiler 架构加入统一响应诊断（CF/登录契约/HTTP 码/SSL 不兼容）和 UI 诊断码；新增每日首次打开自动执行「重置今日→扫描全部→串行领取」流水线；🎁 悬浮球可拖动并记住位置
// @author       Whale, DeepSeek
// @license      GPL-3.0 License
// @match        https://bitporn.eu/*
// @match        https://lat-team.com/*
// @match        https://seedpool.org/*
// @match        https://onlyencodes.cc/*
// @match        https://oldtoons.world/*
// @match        https://docspedia.world/*
// @match        https://mese-vilag.net/*
// @match        https://bigcore.eu/*
// @match        https://punck-tracker.net/*
// @match        https://beload.org/*
// @match        https://torrentmasters.pro/*
// @match        https://majomparade.eu/*
// @match        https://generation-free.org/*
// @match        https://infinityhd.net/*
// @match        https://digitalcore.club/*
// @match        https://samaritano.cc/*
// @match        https://shareisland.org/*
// @match        https://itatorrents.xyz/*
// @match        https://sextorrent.myds.me/*
// @match        https://czteam.me/*
// @match        https://www.czteam.me/*
// @match        https://seedcore.net/*
// @match        https://www.seedcore.net/*
// @match        https://znth.cx/*
// @match        https://www.znth.cx/*
// @match        https://midnightscene.cc/*
// @match        https://skipthecommercials.xyz/*
// @match        https://retro-movies.club/*
// @match        https://retrotoon.world/*
// @match        https://tracker.vietmediaf.store/*
// @match        https://c411.org/*
// @match        https://happyfappy.net/*
// @match        https://www.happyfappy.net/*
// @match        https://0dayfiles.net/*
// @match        https://dirtybytes.net/*
// @match        https://www.dirtybytes.net/*
// @match        https://yu-scene.net/*
// @match        https://dreadvault.org/*
// @match        https://clearjav.com/*
// @match        https://eiga.moi/*
// @match        https://malayabits.cc/*
// @match        https://rastastugan.org/*
// @match        https://nordicq.org/*
// @match        https://nordicbytes.org/*
// @match        https://peergarden.org/*
// @match        https://podzemlje.net/*
// @match        https://turkseed.com/*
// @match        https://nirvana.li/*
// @match        https://gemini-tracker.org/*
// @match        https://generation-free.org/*
// @match        https://tracker.teamflix.cc/*
// @match        https://immortuos.life/*
// @match        https://capybarabr.com/*
// @match        https://torrentland.li/*
// @match        https://emu-warez.com/*
// @match        https://torrenteros.org/*
// @match        https://tracker.milnueve.cc/*
// @match        https://portugas.org/*
// @match        https://polishtorrent.top/*
// @match        https://hellenic-hd.cc/*
// @match        https://jme-reunit3d.de/*
// @match        https://myfunzone.org/*
// @match        https://hd-united.vn/*
// @match        https://darkpeers.org/*
// @match        https://upload.cx/*
// @match        https://luminarr.me/*
// @match        https://homiehelpdesk.net/*
// @match        https://reelflix.cc/*
// @match        https://torrent.desi/*
// @match        https://desitorrents.tv/*
// @match        https://desitorrents.rocks/*
// @match        https://upscalevault.com/*
// @match        https://3dvault.org/*
// @match        https://f1carreras.xyz/*
// @match        https://filelist.io/*
// @match        https://v3x.club/*
// @match        https://bithorlo.hu/*
// @match        https://fileiplay.org/*
// @match        https://shadow.vip3ra.org/*
// @match        https://shadow-hd.org/*
// @match        https://aftershock.hu/*
// @match        https://www.aftershock.hu/*
// @match        https://ztracker.cc/*
// @match        https://www.ztracker.cc/*
// @match        https://speedapp.io/*
// @match        https://www.speedapp.io/*
// @match        https://retroflix.net/*
// @match        https://www.retroflix.net/*
// @match        https://seedfile.io/*
// @match        https://www.seedfile.io/*
// @match        https://alabala.net/*
// @match        https://thorhub.eu/*
// @match        https://hdturk.club/*
// @match        https://huntorrent.org/*
// @match        https://bitbazis.net/*
// @match        https://diablotorrent.net/*
// @match        https://dasunerwartete.biz/*
// @match        https://torrentleech.cc/*
// @match        https://www.torrentleech.cc/*
// @match        https://herobit.info/*
// @match        https://www.herobit.info/*
// @match        https://trackerpmr.com/*
// @match        https://www.trackerpmr.com/*
// @icon         https://cdn.jsdelivr.net/gh/twitter/twemoji@master/assets/svg/1f381.svg
// @resource     pt_css        https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/dashboard.css?v=11.0.38
// @resource     pt_html       https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/dashboard.tpl?v=11.0.38
// @resource     pt_sites      https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/sites.json?v=11.0.38
// @resource     pt_inactive   https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/inactive.json?v=11.0.38
// @resource     pt_timezone   https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/timezone.json?v=11.0.38
// @grant        GM_getResourceText
// @grant        GM_openInTab
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        window.close
// @grant        unsafeWindow
// @require      https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/pt-core.js?v=11.0.38
// @require      https://cdn.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/pt-config.js?v=11.0.38
// @run-at       document-idle
// @noframes
// @connect      *
// ==/UserScript==

/*
 * V11.0.0 更新说明：
 *   1. 增加 robustFetch（带随机延迟、指数退避重试、伪造 Header）。
 *   2. 增加 CDN 兜底（jsDelivr 失败自动切 fastly / unpkg）。
 *   3. 悬浮球增加未领取活动 Badge 提示。
 *   4. 后台静默打开标签页，不再抢占焦点。
 *   5. Watchdog 动态超时，慢速站点不再误判。
 *   6. 站点配置向插件化靠拢（提取 PROBES 和 HANDLERS）。
 *   7. 支持单站日志复制和只看活跃站点过滤。
 *   8. 多任务站点状态剥离（0dayfiles 等单独维护 subStatus）。
 */

(function () {
'use strict';

const CORE = (typeof PT_CORE !== 'undefined') ? PT_CORE : null;
if (!CORE) { console.error('[PT-Reward] pt-core.js 未加载'); return; }
const {
    MIN, HOUR, DAY,
    sleep, waitFor, escapeHtml, escOrDash, siteIconHtml, showToast,
    fmtAgo, fmtNext, fmtClock, remainMin, cooldownText,
    isNetError, fetchWithTimeout, gmFetch, getCsrfToken,
    looksLikeLoginPage, looksLikeLoginResponse, looksLikeCloudflareChallenge, classifyHtml, httpStatusToResult,
    getResponseHeader, isCloudflareBlocked, SiteError, CFBlockedError, NeedLoginError,
    isMaintenancePage, isMaintenanceText, isMaintenanceBody, isOnLoginPageNow,
    tabRegistry, openTab, closeTab: coreCloseTab, spawnClaimTab: coreSpawnClaimTab,
} = CORE;

// ==========================================
// 全局常量与状态码枚举
// ==========================================
const LOG = '[PT-Reward]';
const STATUS = {
    PENDING: 'pending', CLAIMING: 'claiming', CLAIMED: 'claimed', ALREADY: 'already',
    AUTH: 'auth', SKIP: 'skip', FAILED: 'failed', TIMEOUT: 'timeout', INACTIVE: 'inactive',
    EMPTY: 'empty', AVAILABLE: 'available', NOTOPEN: 'notopen', MAINTENANCE: 'maintenance',
    SSL: 'ssl', NAVIGATING: 'navigating'
};
const DEFAULT_HEADERS = {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'same-origin',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1'
};

const _resCache = new Map();
const resText = name => {
    if (_resCache.has(name)) return _resCache.get(name);
    let t = '';
    try { t = GM_getResourceText(name) || ''; } catch (e) {}

    // 优化 3：CDN 备用源兜底
    if (!t) {
        const paths = { pt_css: 'dashboard.css', pt_html: 'dashboard.tpl', pt_sites: 'sites.json', pt_inactive: 'inactive.json', pt_timezone: 'timezone.json' };
        const file = paths[name];
        if (file) {
            const urls = [
                `https://fastly.jsdelivr.net/gh/linlikun/PT-Daily-Reward-Dashboard@main/dist/${file}`,
                `https://unpkg.com/pt-daily-reward-dashboard@latest/dist/${file}`
            ];
            for (const url of urls) {
                try {
                    const xhr = new XMLHttpRequest();
                    xhr.open('GET', url, false);
                    xhr.send();
                    if (xhr.status === 200 && xhr.responseText) {
                        t = xhr.responseText;
                        console.log(LOG, `[Res] 从备用 CDN 加载成功: ${name}`);
                        break;
                    }
                } catch (e) {}
            }
        }
    }
    if (t) _resCache.set(name, t); // 失败不缓存，下次调用可重试
    return t;
};
const resJson = (name, dflt) => {
    const raw = resText(name);
    if (!raw) { console.warn(LOG, `[Res] ${name} 为空`); return dflt; }
    try { const v = JSON.parse(raw); return (v && typeof v === 'object') ? v : dflt; }
    catch (e) { console.error(LOG, `[Res] 解析 ${name} 失败`, e.message); return dflt; }
};

// 站点表来自 CDN，这里加一层本地覆盖：域名迁移、维护暂停不必等 CDN 更新
// 站点配置已从主脚本分流到 dist/pt-config.js（与 pt-core.js 同版本 @require）。
// 若该资源因 CDN 缓存异常缺失，退回空覆盖表：脚本仍能靠 CDN sites.json / timezone.json 基础配置运行。
const PT_CFG = (typeof PT_CONFIG !== 'undefined' && PT_CONFIG) ? PT_CONFIG
    : { SITE_OVERRIDES: {}, SITE_TIMEZONE_OVERRIDES: {}, SITE_PAUSED: {} };
const SITE_OVERRIDES = PT_CFG.SITE_OVERRIDES || {};
// 时区同理：CDN 的 timezone.json 还没刷新时，按站点本地午夜判定当日门。
const SITE_TIMEZONE_OVERRIDES = PT_CFG.SITE_TIMEZONE_OVERRIDES || {};
// 维护中站点：until 之前完全不探测（不占扫描时间、不计失败），到期自动回到常规探测
const SITE_PAUSED = PT_CFG.SITE_PAUSED || {};

const SITES_RAW       = resJson('pt_sites', {});
const SITES           = (() => {
    const out = { ...SITES_RAW };
    for (const [h, cfg] of Object.entries(SITE_OVERRIDES)) {
        if (cfg === null) delete out[h];
        else out[h] = { ...(out[h] || {}), ...cfg };
    }
    return out;
})();
const KNOWN_INACTIVE  = resJson('pt_inactive', {});
for (const [h, cfg] of Object.entries(SITE_OVERRIDES)) if (cfg === null) delete KNOWN_INACTIVE[h];
const SITE_TIMEZONE   = { ...resJson('pt_timezone', {}), ...SITE_TIMEZONE_OVERRIDES };
const ALL_KNOWN_SITES = { ...SITES, ...KNOWN_INACTIVE };
// 面板模板内联兜底：jsDelivr 会把 *.html 301 跳转到 raw.githubusercontent.com，
// 国内网络下 raw 常被阻断，@resource 拿不到内容就会导致整个悬浮球消失。
// 这里保留一份与 dist/dashboard.tpl 相同的模板，任何 CDN 异常都能正常渲染。
const INLINE_PANEL_HTML = `<div class="pt-header" id="pt-header">
    <span class="pt-logo">🎁</span>
    <div class="pt-head-text">
        <span class="pt-title">PT外站 每日奖励面板</span>
        <span class="pt-date" id="pt-date" title="当前站点的本地日期（按 IANA 时区）">{{TODAY}}</span>
    </div>
    <div class="pt-head-toggles">
        <label class="autoscan-toggle" title="可选：距上次扫描超过 1 小时时自动执行两阶段扫描（默认关闭）">
            <input type="checkbox" id="pt-toggle-autoscan" {{AUTO_SCAN_CHECKED}}>
            <span>自动扫描（可选）</span>
        </label>
    </div>
    <div class="pt-head-actions">
        <button class="pt-mode" id="pt-btn-mode" title="切换沉浸 / 浮层模式">⤢</button>
        <button class="pt-toggle" id="pt-toggle" title="收起面板">{{TOGGLE_ICON}}</button>
    </div>
</div>
<div class="pt-body">
    <div class="pt-stats">
        <div class="pt-stat">
            <div class="pt-stat-label">今日已领 / 活跃</div>
            <div class="pt-stat-value" id="pt-stat-done">—</div>
            <div class="pt-stat-bar"><div id="pt-progress"></div></div>
        </div>
        <div class="pt-stat">
            <div class="pt-stat-label">待领取</div>
            <div class="pt-stat-value pt-warn" id="pt-stat-avail">—</div>
            <div class="pt-stat-foot">有活动可领</div>
        </div>
        <div class="pt-stat">
            <div class="pt-stat-label">未登录 / 异常</div>
            <div class="pt-stat-value pt-danger" id="pt-stat-problem">—</div>
            <div class="pt-stat-foot" id="pt-stat-problem-note">—</div>
        </div>
        <div class="pt-stat">
            <div class="pt-stat-label">上次扫描</div>
            <div class="pt-stat-value" id="pt-stat-scan">—</div>
            <div class="pt-stat-foot" id="pt-stat-scan-note">—</div>
        </div>
    </div>
    <div class="controls">
        <button class="primary" id="pt-btn-pipeline">🤖 一键流水线</button>
        <button class="primary" id="pt-btn-seq">▶ 串行领取全部</button>
        <button id="pt-btn-parallel">⚡ 并行领取全部</button>
        <button class="info" id="pt-btn-scan">🔍 立即扫描全部</button>
        <span class="ctrl-spacer"></span>
        <button class="danger" id="pt-btn-reset">↺ 重置今日</button>
        <button class="info" id="pt-btn-log">📋 导出日志</button>
        <button class="danger" id="pt-btn-clearlog">🗑️ 清空日志</button>
    </div>
    <div class="pt-stat-foot" style="margin:2px 0 8px">手动模式：打开面板不会自动扫描或领取，全部由上方按钮触发。</div>
    <div class="pt-spin-cfg" style="display:flex;align-items:center;gap:7px;margin:0 0 9px;font-size:11.5px;color:#c9b394">
        <label for="pt-multispin-hours" title="nordicbytes / peergarden 每天有 1-3 次转盘机会，按此间隔自动复查（1-24 小时，默认 3）">🔄 SPIN 复查间隔</label>
        <input type="number" id="pt-multispin-hours" min="1" max="24" step="1" value="{{MULTISPIN_HOURS}}" style="width:54px;padding:2px 6px;border:1px solid #5a4632;border-radius:5px;background:#2a2a2a;color:#e8c9a0;font-size:11.5px">
        <span>小时</span>
        <span style="opacity:.65">（自动扫描开启时生效）</span>
    </div>
    <div class="summary" id="pt-summary">加载中...</div>
    <div class="pt-toolbar">
        <input type="search" id="pt-search" placeholder="搜索站点或奖励…" autocomplete="off">
        <div class="pt-filters" id="pt-filters">
            <button type="button" data-filter="all" class="active">全部</button>
            <button type="button" data-filter="available">可领</button>
            <button type="button" data-filter="done">已领</button>
            <button type="button" data-filter="problem">异常</button>
            <button type="button" data-filter="auth">未登录</button>
        </div>
        <span class="pt-count" id="pt-count"></span>
    </div>
    <h2 class="section-title">活跃站点 <span class="badge" id="pt-active-badge"></span></h2>
    <table>
        <colgroup><col style="width:22%"><col style="width:13%"><col style="width:49%"><col style="width:16%"></colgroup>
        <thead><tr><th>站点</th><th>状态</th><th>礼物 / 消息</th><th>操作</th></tr></thead>
        <tbody id="pt-tbody"></tbody>
    </table>
    <details class="pt-details">
        <summary>诊断码说明</summary>
        <div class="diag-legend" id="pt-diag-legend"></div>
    </details>
    <div id="pt-inactive"></div>
</div>`;
const panelCss  = () => resText('pt_css');
const panelHtml = () => resText('pt_html') || INLINE_PANEL_HTML;

if (!Object.keys(SITES).length) {
    console.error(LOG, '[Res] sites.json 未加载，脚本停止');
    return;
}

// 2026-12-22：同站多域别名表（canonical → 别名集合），UNIT3D 页 body[data-site-domains] 是权威来源。
// 通用机制：任何站点只要登记在这里（或在页面里声明 data-site-domains），访问别名域时都归一化到
// 主域，保证配置 / 状态键 / 探针 / 面板渲染共用同一套键名；同时记下当前有效登录域，后台请求
// 优先打它，避免 Cookie 只在别名域、后台却打主域被判未登录。
// 新增同站多域只需往本表加一行，无需再写站点专用归一化代码。
const SITE_ALIASES = {
    'torrent.desi': new Set(['desitorrents.tv', 'desitorrents.rocks']),
    // 2026-12-28：ShadoW-HD 启用新主域 shadow-hd.org，两域同后端但 Cookie/CSRF 隔离
    'shadow.vip3ra.org': new Set(['shadow-hd.org']),
};
const TDS_CANONICAL_HOST = 'torrent.desi';
const TDS_ALIAS_HOSTS = SITE_ALIASES[TDS_CANONICAL_HOST];
const TDS_ACTIVE_DOMAIN_KEY = 'pt_tds_active_domain_v1';
const ACTIVE_DOMAIN_PREFIX = 'pt_active_domain_v1_';
const ALIAS_TO_CANONICAL = {};
for (const [canon, aliases] of Object.entries(SITE_ALIASES)) {
    ALIAS_TO_CANONICAL[canon] = canon;
    for (const a of aliases) ALIAS_TO_CANONICAL[a] = canon;
}
const canonicalHost = raw => ALIAS_TO_CANONICAL[raw] || raw;
const activeDomainKey = host => host === TDS_CANONICAL_HOST ? TDS_ACTIVE_DOMAIN_KEY : ACTIVE_DOMAIN_PREFIX + host;
const RAW_HOST = location.hostname.replace(/^www\./, '');
const HOST = canonicalHost(RAW_HOST);
if (ALIAS_TO_CANONICAL[RAW_HOST]) {
    try { GM_setValue(activeDomainKey(HOST), RAW_HOST); } catch (e) {}
}
// 运行时自动发现：UNIT3D 站普遍在 body 上声明 data-site-domains，无需硬编码即可通用适配。
try {
    const sd = typeof document !== 'undefined' && document.body && document.body.getAttribute
        ? document.body.getAttribute('data-site-domains') : '';
    if (sd) {
        const canon = canonicalHost(RAW_HOST);
        for (const d of String(sd).split(',').map(s => s.trim().toLowerCase()).filter(Boolean)) {
            if (d === canon || ALIAS_TO_CANONICAL[d] === canon) continue;
            if (!SITE_ALIASES[canon]) SITE_ALIASES[canon] = new Set();
            SITE_ALIASES[canon].add(d);
            ALIAS_TO_CANONICAL[d] = canon;
        }
    }
} catch (e) {}
const W = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
const DIRTYBYTES_ORIGIN = 'https://dirtybytes.net';
const DIRTYBYTES_API = '/api/v1/status?timeSinceLastCheck=10011';
const CLAIM_HASH = '#pt-claim', DETECT_HASH = '#pt-detect',
      DASHBOARD_HASH = '#pt-dashboard', PUMPKIN_HASH = '#pt-pumpkin',
      VIEW_HASH = '#pt-view';   // 面板域名链接：纯打开站点网页，不参与任何扫描/领取

// 页面初次加载时 URL 携带的 hash。脚本用 GM_openInTab 打开的领取/检测标签一定带
// #pt-claim / #pt-detect / #pt-pumpkin；用户手动打开站点首页则没有。
// 只能用初加载的 hash 判定“脚本打开的标签”——领取过程中的内部跳转（如 seedcore
// 跳到 /events/2#pt-claim）会让用户手动打开的页面事后带上 hash，不能据此误标。
const BOOT_HASH = location.hash;
const isScriptOpenedTab = () => BOOT_HASH === CLAIM_HASH || BOOT_HASH === DETECT_HASH || BOOT_HASH === PUMPKIN_HASH;

// 同一站点的多个每日任务（polishtorrent / myfunzone）：默认自动流水线仍按
// 「/events → 转盘」顺序走；手动入口用 ?pt_task=events|spin 指定只做其中一项。
// UI 不再提供「⚡ 并行」一键开双 tab；两项状态由后台探测分别写入子状态。
const TASK_QUERY_KEY = 'pt_task';
const MULTI_TASK_PARALLEL_HOSTS = new Set(['polishtorrent.top', 'myfunzone.org']);
function taskOnlyMode() {
    try {
        const v = new URLSearchParams(location.search).get(TASK_QUERY_KEY);
        return v === 'events' || v === 'spin' ? v : null;
    } catch (e) { return null; }
}
function taskClaimPath(path, mode = taskOnlyMode()) {
    if (!mode) return path + CLAIM_HASH;
    const parts = String(path).split('?');
    const params = new URLSearchParams(parts[1] || '');
    params.set(TASK_QUERY_KEY, mode);
    return parts[0] + '?' + params.toString() + CLAIM_HASH;
}
const taskClaimUrl = (host, path, mode) => `https://${host}${taskClaimPath(path, mode)}`;

const TTL_SNAPSHOT = 10 * MIN, TTL_EVENT_PATH = 6 * HOUR, TTL_DC_POINTS = 24 * HOUR,
      TTL_AUTO_SCAN_MIN = HOUR, TTL_RECHECK = 12 * HOUR,
      ATTENDANCE_COOLDOWN = 20 * HOUR, ATTENDANCE_ATTEMPT_COOLDOWN = 30 * MIN,
      PENDING_EVENTS_TTL = 30 * MIN, TIMEOUT_COOLDOWN = 10 * MIN,
      FAILED_COOLDOWN = 5 * MIN, PUMPKIN_COOLDOWN = 20 * HOUR,
      AUTO_TAB_TTL = 30 * MIN, STALE_PENDING_MS = 60 * 1000, TASK_LOCK_TTL = 6 * MIN;
const TASK_HEARTBEAT_MS = 30 * 1000;
const SCHED_LOCK_KEY = 'pt_scheduler_lease_v1', SCHED_LOCK_TTL = 2 * MIN;

// dirtybytes.net / digitalcore.club 每天只有 1 次登录奖励：领到后 24h 内自动探测与流水线不再重复请求。
// 手动点「重试」仍可强制复查；时间戳只在真实领取/探测成功后写入，展示缓存不会续期。
const DAILY_ONCE_HOSTS = new Set(['dirtybytes.net', 'digitalcore.club']);
const dailyOnceDoneKey = host => `pt_daily_once_done_${host}`;
const dailyOnceMsgKey = host => `pt_daily_once_msg_${host}`;
function dailyOnceDone(host) {
    if (!DAILY_ONCE_HOSTS.has(host)) return false;
    const ts = Number(GM_getValue(dailyOnceDoneKey(host), 0)) || 0;
    return ts > 0 && Date.now() - ts < DAY;
}
function markDailyOnceDone(host, result) {
    if (!DAILY_ONCE_HOSTS.has(host) || !result) return;
    if (['claimed', 'already'].includes(result.status)) {
        GM_setValue(dailyOnceDoneKey(host), Date.now());
        // 单独留档进度文案（连续天数 / 周期 / 下次积分），24h 缓存复用时能继续显示。
        if (result.message) GM_setValue(dailyOnceMsgKey(host), result.message);
    }
}
function dailyOnceCached(host) {
    const st = getSiteStatus(host);
    if (st && st.ts && ['claimed', 'already'].includes(st.status) && st.message) return st;
    const cachedMsg = GM_getValue(dailyOnceMsgKey(host), '');
    return {
        status: 'already',
        message: cachedMsg ? `${cachedMsg} · 24h 内不再重复探测` : '今日奖励已领取 · 24h 内不再重复探测',
    };
}

// retrotoon.world 每天两项礼物（签到 + 圣诞日历）都领到后，24h 内不再重复探测。
const RETRO_ATTEND_DONE_KEY = 'pt_retro_attend_done_date';
const RETRO_DAILY_DONE_TS_KEY = 'pt_retro_daily_done_ts';
const retroAttendDoneToday = () => GM_getValue(RETRO_ATTEND_DONE_KEY, '') === getSiteToday('retrotoon.world');
function retroBothDone24h() {
    const ts = Number(GM_getValue(RETRO_DAILY_DONE_TS_KEY, 0)) || 0;
    return ts > 0 && Date.now() - ts < DAY;
}
function markRetroBothDoneIfComplete() {
    if (retroBothDone24h() || !retroAttendDoneToday() || !retroAdventDone()) return false;
    GM_setValue(RETRO_DAILY_DONE_TS_KEY, Date.now());
    return true;
}

const SEQUENTIAL_TIMEOUT = 40000, SEQUENTIAL_GAP = 400, HARD_TIMEOUT_MARGIN = 1000,
      FETCH_TIMEOUT = 5000, WAIT_BUTTON_TIMEOUT = 15000,
      AUTODETECT_TIMEOUT = 8000, INACTIVE_DETECT_TIMEOUT = 12000, OPEN_TAB_INTERVAL = 400,
      PROBE_SITE_BUDGET = 20000, DIRECT_CLAIM_TIMEOUT = 5000,
      WORKER_SILENT_TIMEOUT = 15000, WORKER_SILENT_TS_SLACK = 1500;

const SPIN_CHECK_TICK = 10 * MIN,
      // 2026-12-26：NEXT_TS_TABS（24h 滚动冷却的转盘/FL 圣诞礼物）改为 1 分钟轮询，
      // 只做本地 GM 读，到期即开标签页；10 分钟轮询相位最坏会白等近 10 分钟。
      NEXT_TS_POLL_TICK = 1 * MIN,
      ATTENDANCE_CHECK_TICK = 60 * MIN, ATTENDANCE_FIRST_DELAY = 30 * 1000,
      XMAS_CHECK_TICK = 60 * MIN, XMAS_ATTEMPT_COOLDOWN = 30 * MIN;

// ==== 分级重试冷却（2026-12-06）====
// 站点自身有「一天一次」的服务端冷却，重复 POST 不会重复发奖；脚本这层 attempt 冷却
// 只用于阻止高频重试。旧版一律 30 分钟会把「临时失败（405/超时/5xx）」也挡到半小时后，
// 容易错过当天恢复窗口。改为：失败后 5 分钟可快速重试，但当日累计尝试达到上限后
// 回落到原 30 分钟冷却。成功/已领由各站 date 键 + 服务端冷却兜底，不受影响；
// auth 过期 / 活动过期 / 未开放等永久状态本就不写 attempt 戳，也不受影响。
const RETRY_FAIL_COOLDOWN = 5 * MIN, RETRY_FAIL_DAILY_MAX = 3;
const RETRY_FAIL_KEY_PREFIX = 'pt_retry_fail_v1_';
const retryFailKey = attemptKey => RETRY_FAIL_KEY_PREFIX + attemptKey;
const retryFailDay = () => new Date().toISOString().slice(0, 10); // UTC 日，与多数站点日界一致
function bumpRetryFail(attemptKey) {
    GM_setValue(attemptKey, Date.now());
    const key = retryFailKey(attemptKey), day = retryFailDay();
    const rec = GM_getValue(key, null);
    const n = (rec && rec.day === day) ? (Number(rec.n) || 0) + 1 : 1;
    GM_setValue(key, { day, n });
}
function retryFailCount(attemptKey) {
    const rec = GM_getValue(retryFailKey(attemptKey), null);
    return (rec && rec.day === retryFailDay()) ? (Number(rec.n) || 0) : 0;
}
/** 分级冷却：前 N 次尝试用短冷却，之后回落到原冷却。attemptKey 为各站 attempt 戳键。 */
function effectiveCooldown(attemptKey, originalMs) {
    return retryFailCount(attemptKey) <= RETRY_FAIL_DAILY_MAX ? RETRY_FAIL_COOLDOWN : originalMs;
}
/** 统一冷却判断：替换各 handler 内联的 (Date.now() - last) < XXX_COOLDOWN */
function isCooling(attemptKey, originalMs) {
    const last = Number(GM_getValue(attemptKey, 0)) || 0;
    return !!last && (Date.now() - last) < effectiveCooldown(attemptKey, originalMs);
}

// ==== 自动扫描频率分级控制（2026-12-11）====
// 用户要求：故障站/1次机会站领到即停，失败每天最多重试 2 次；
//           nordicbytes/peergarden 的 SPIN（每天 1-3 次不定）改为每 3 小时扫一次。
// 独立的「任务级每日尝试计数」键，与站点 attempt/next 键隔离，避免互相覆盖。
const AUTO_ATTEMPT_DAILY_MAX = 2;
const AUTO_ATTEMPT_PREFIX = 'pt_auto_attempt_daily_v1_';
const UNIT3D_SPIN_SCAN_TICK = 3 * HOUR; // 多机会 SPIN 复查间隔默认值（面板可配置，1-24 小时）
const MULTISPIN_INTERVAL_KEY = 'pt_multispin_interval_hours_v1'; // 面板填的复查小时数
const MULTISPIN_POLL_TICK = 30 * MIN; // 定时器固定轮询粒度；内部按配置间隔判断，改配置立即生效
const LAST_MULTISPIN_SCAN_PREFIX = 'pt_last_multispin_scan_v1_';
/** 读取面板配置的多机会 SPIN 复查间隔（毫秒）；非法值回落 3 小时，限制 1-24 小时 */
function getMultiSpinIntervalMs() {
    let h = Number(GM_getValue(MULTISPIN_INTERVAL_KEY, UNIT3D_SPIN_SCAN_TICK / HOUR));
    if (!isFinite(h) || h < 1) h = UNIT3D_SPIN_SCAN_TICK / HOUR;
    h = Math.min(24, Math.max(1, h));
    return h * HOUR;
}
function autoAttemptKey(task) { return AUTO_ATTEMPT_PREFIX + task; }
function autoAttemptCount(task) {
    const rec = GM_getValue(autoAttemptKey(task), null);
    return (rec && rec.day === retryFailDay()) ? (Number(rec.n) || 0) : 0;
}
/** 当日自动尝试是否已达上限：达到则跳过本次自动扫描 */
function autoAttemptGate(task, max = AUTO_ATTEMPT_DAILY_MAX) {
    return autoAttemptCount(task) >= max;
}
/** 记录一次自动尝试（成功/失败都计，领到即停由各 done 判定负责，不再尝试） */
function autoAttemptBump(task) {
    const key = autoAttemptKey(task), day = retryFailDay();
    const n = autoAttemptCount(task) + 1;
    GM_setValue(key, { day, n });
}

const STATUS_PREFIX = 'pt_status_v60_', PROMOTED_KEY = 'pt_promoted_sites_v60',
      FAILURE_KEY_PREFIX = 'pt_failure_count_v60_',
      AUTO_SCAN_TIME_KEY = 'pt_last_auto_scan_time_v60',
      AUTO_SCAN_ENABLED = 'pt_auto_scan_enabled_v60',
      AUTO_PIPELINE_ENABLED = 'pt_auto_pipeline_enabled_v1',
      DAILY_PIPELINE_DATE_KEY = 'pt_daily_pipeline_date_v1',
      PANEL_POS_KEY = 'pt_panel_pos_v1',
      DEMOTED_KEY = 'pt_demoted_sites_v60', DEMOTE_REASON_KEY = 'pt_demote_reason_v60_',
      EVENT_PATH_CACHE_PREFIX = 'pt_event_path_v61_',
      PENDING_EVENTS_PREFIX = 'pt_pending_events_v1_',
      MULTI_EVENT_REWARDS_KEY = 'pt_multi_event_rewards_',
      CZ_BALANCE_KEY = 'pt_cz_balance_before',
      SEEDCORE_BUBBLE_BEFORE = 'pt_seedcore_bubble_before',
      SEEDCORE_DATE_BEFORE = 'pt_seedcore_date_before',
      SEEDCORE_BUBBLE_REWARD_KEY = 'pt_seedcore_bubble_reward_v1',
      DC_POINTS_KEY = 'pt_dc_points',
      ATTENDANCE_LAST_CONFIRMED_KEY = 'pt_0df_attendance_last_confirmed',
      ATTENDANCE_LAST_ATTEMPT_KEY   = 'pt_0df_attendance_last_attempt',
      ATTENDANCE_LAST_REWARD_KEY    = 'pt_0df_attendance_last_reward',
      XMAS_LAST_DATE_KEY            = 'pt_0df_xmas_last_date',
      XMAS_LAST_REWARD_KEY          = 'pt_0df_xmas_last_reward',
      XMAS_ATTEMPT_KEY              = 'pt_0df_xmas_last_attempt',
      XMAS_PENDING_SESSION          = 'pt_0df_xmas_pending',
      RETRO_ADVENT_LAST_DATE_KEY    = 'pt_retro_advent_last_date',
      RETRO_ADVENT_LAST_REWARD_KEY  = 'pt_retro_advent_last_reward',
      RETRO_ATTEND_LAST_REWARD_KEY  = 'pt_retro_attend_last_reward',
      RETRO_ADVENT_ATTEMPT_KEY      = 'pt_retro_advent_last_attempt',
      RETRO_ADVENT_PENDING_SESSION  = 'pt_retro_advent_pending',
      AFTERSHOCK_ADVENT_LAST_DATE_KEY   = 'pt_aftershock_advent_last_date',
      AFTERSHOCK_ADVENT_LAST_REWARD_KEY = 'pt_aftershock_advent_last_reward',
      AFTERSHOCK_ADVENT_ATTEMPT_KEY     = 'pt_aftershock_advent_last_attempt',
      AFTERSHOCK_ADVENT_PENDING_SESSION = 'pt_aftershock_advent_pending',
      ZT_ADVENT_LAST_DATE_KEY   = 'pt_ztracker_advent_last_date',
      ZT_ADVENT_LAST_REWARD_KEY = 'pt_ztracker_advent_last_reward',
      ZT_ADVENT_ATTEMPT_KEY     = 'pt_ztracker_advent_last_attempt',
      SA_ADVENT_LAST_DATE_KEY   = 'pt_speedapp_doors_last_date',
      SA_ADVENT_LAST_REWARD_KEY = 'pt_speedapp_doors_last_reward',
      SA_ADVENT_ATTEMPT_KEY     = 'pt_speedapp_doors_last_attempt',
      RF_ADVENT_LAST_DATE_KEY   = 'pt_retroflix_doors_last_date',
      RF_ADVENT_LAST_REWARD_KEY = 'pt_retroflix_doors_last_reward',
      RF_ADVENT_ATTEMPT_KEY     = 'pt_retroflix_doors_last_attempt',
      SF_GIFT_LAST_DATE_KEY     = 'pt_seedfile_gift_last_date',
      SF_GIFT_LAST_REWARD_KEY   = 'pt_seedfile_gift_last_reward',
      SF_GIFT_ATTEMPT_KEY       = 'pt_seedfile_gift_last_attempt',
      SF_GIFT_NEXT_KEY          = 'pt_seedfile_gift_next_v1',
      NORDIC_CALENDAR_LAST_DATE_KEY   = 'pt_nordic_calendar_last_date',
      NORDIC_CALENDAR_LAST_REWARD_KEY = 'pt_nordic_calendar_last_reward',
      NORDIC_CALENDAR_ATTEMPT_KEY     = 'pt_nordic_calendar_last_attempt',
      NORDIC_CALENDAR_PENDING_SESSION = 'pt_nordic_calendar_pending',
      // VietMediaF Rigged Lucky Spin：每日仅 1 次免费，绝不用 6000 BON 付费转盘
      VMF_SPIN_LAST_DATE_KEY  = 'pt_vmf_spin_last_date',
      VMF_SPIN_LAST_REWARD_KEY = 'pt_vmf_spin_last_reward',
      VMF_SPIN_ATTEMPT_KEY    = 'pt_vmf_spin_last_attempt',
      C411_CALENDAR_LAST_DATE_KEY   = 'pt_c411_calendar_last_date',
      C411_CALENDAR_LAST_REWARD_KEY = 'pt_c411_calendar_last_reward',
      C411_CALENDAR_ATTEMPT_KEY     = 'pt_c411_calendar_last_attempt',
      HAPPY_ADVENT_LAST_DATE_KEY    = 'pt_happy_advent_last_date',
      HAPPY_ADVENT_LAST_REWARD_KEY  = 'pt_happy_advent_last_reward',
      HAPPY_ADVENT_ATTEMPT_KEY      = 'pt_happy_advent_last_attempt',
      // mese-vilag.net / bigcore.eu 圣诞日历（POST /adventinaptar.php，kat=yes&day=N）
      MESE_ADVENT_LAST_DATE_KEY   = 'pt_mese_advent_last_date',
      MESE_ADVENT_LAST_REWARD_KEY = 'pt_mese_advent_last_reward',
      MESE_ADVENT_ATTEMPT_KEY     = 'pt_mese_advent_last_attempt',
      BIGCORE_ADVENT_LAST_DATE_KEY   = 'pt_bigcore_advent_last_date',
      BIGCORE_ADVENT_LAST_REWARD_KEY = 'pt_bigcore_advent_last_reward',
      BIGCORE_ADVENT_ATTEMPT_KEY     = 'pt_bigcore_advent_last_attempt',
      // punck-tracker.net 圣诞日历（POST /adventinaptar.php，kat=yes&day=N）
      PUNCK_ADVENT_LAST_DATE_KEY   = 'pt_punck_advent_last_date',
      PUNCK_ADVENT_LAST_REWARD_KEY = 'pt_punck_advent_last_reward',
      PUNCK_ADVENT_ATTEMPT_KEY     = 'pt_punck_advent_last_attempt',
      // beload.org 圣诞日历（同一套匈牙利日历 POST /adventinaptar.php，kat=yes&day=N）
      BL_ADVENT_LAST_DATE_KEY   = 'pt_bl_advent_last_date',
      BL_ADVENT_LAST_REWARD_KEY = 'pt_bl_advent_last_reward',
      BL_ADVENT_ATTEMPT_KEY     = 'pt_bl_advent_last_attempt',
      // torrentmasters.pro 圣诞日历（POST /advent/，kat=yes&day=N；旧 .org 域名已关停）
      TM_ADVENT_LAST_DATE_KEY   = 'pt_tm_advent_last_date',
      TM_ADVENT_LAST_REWARD_KEY = 'pt_tm_advent_last_reward',
      TM_ADVENT_ATTEMPT_KEY     = 'pt_tm_advent_last_attempt',
      // bitbazis.net 3D 圣诞日历（展示页 /advent/naptar.php，POST /adventinaptar.php）
      BB_ADVENT_LAST_DATE_KEY   = 'pt_bb_advent_last_date',
      BB_ADVENT_LAST_REWARD_KEY = 'pt_bb_advent_last_reward',
      BB_ADVENT_ATTEMPT_KEY     = 'pt_bb_advent_last_attempt',
      // majomparade.eu 圣诞日历（/adventijatek，Dec N. 状态表）
      MAJOM_ADVENT_LAST_DATE_KEY   = 'pt_majom_advent_last_date',
      MAJOM_ADVENT_LAST_REWARD_KEY = 'pt_majom_advent_last_reward',
      MAJOM_ADVENT_ATTEMPT_KEY     = 'pt_majom_advent_last_attempt',
      // generation-free.org 圣诞日历（/christmas-calendar，POST /christmas-calendar/N/claim）
      GF_ADVENT_LAST_DATE_KEY   = 'pt_gf_advent_last_date',
      GF_ADVENT_LAST_REWARD_KEY = 'pt_gf_advent_last_reward',
      GF_ADVENT_ATTEMPT_KEY     = 'pt_gf_advent_last_attempt',
      // shadow.vip3ra.org 圣诞日历（/advent-calendar，原生表单 POST /advent-calendar/collect，_token + day）
      // 与同站 shadowgift（每日礼物）是两个独立任务，状态键/冷却/面板展示都分开。
      SHADOW_ADVENT_LAST_DATE_KEY   = 'pt_shadow_advent_last_date',
      SHADOW_ADVENT_LAST_REWARD_KEY = 'pt_shadow_advent_last_reward',
      SHADOW_ADVENT_ATTEMPT_KEY     = 'pt_shadow_advent_last_attempt',
      // luminarr.me / homiehelpdesk.net 的 /giveaways/N 节日日历（原生表单 POST /claims）
      UG_GIFT_KEYS = {
          'luminarr.me': {
              date: 'pt_luminarr_gift_last_date',
              reward: 'pt_luminarr_gift_last_reward',
              attempt: 'pt_luminarr_gift_last_attempt',
          },
          'homiehelpdesk.net': {
              date: 'pt_homie_gift_last_date',
              reward: 'pt_homie_gift_last_reward',
              attempt: 'pt_homie_gift_last_attempt',
          },
      },
      // oldtoons.world 每日转盘（/games → POST /games/spin）
      OTW_SPIN_LAST_DATE_KEY   = 'pt_otw_spin_last_date',
      OTW_SPIN_LAST_REWARD_KEY = 'pt_otw_spin_last_reward',
      OTW_SPIN_ATTEMPT_KEY     = 'pt_otw_spin_last_attempt',
      // oldtoons.world 圣诞日历（/events/13 → POST /events/13/claims，_token）
      OTW_EVENT_LAST_DATE_KEY   = 'pt_otw_event_last_date',
      OTW_EVENT_LAST_REWARD_KEY = 'pt_otw_event_last_reward',
      OTW_EVENT_ATTEMPT_KEY     = 'pt_otw_event_last_attempt',
      // bithorlo.hu 圣诞日历（/advent/ → POST /advent/do；原 bithorlo.site / zcore.hu 两站合并后新域）
      BHO_ADVENT_LAST_DATE_KEY   = 'pt_bho_advent_last_date',
      BHO_ADVENT_LAST_REWARD_KEY = 'pt_bho_advent_last_reward',
      BHO_ADVENT_ATTEMPT_KEY     = 'pt_bho_advent_last_attempt',
      // fileiplay.org 圣诞日历（/advent/christmas-2026 → POST /advent/christmas-2026/claim）
      FIP_ADVENT_LAST_DATE_KEY   = 'pt_fip_advent_last_date',
      FIP_ADVENT_LAST_REWARD_KEY = 'pt_fip_advent_last_reward',
      FIP_ADVENT_ATTEMPT_KEY     = 'pt_fip_advent_last_attempt',
      // torrentleech.cc 圣诞礼物（/profile/<user>/gifts → POST /user/account/claim.gift）
      TL_GIFT_LAST_DATE_KEY   = 'pt_tl_gift_last_date',
      TL_GIFT_LAST_REWARD_KEY = 'pt_tl_gift_last_reward',
      TL_GIFT_ATTEMPT_KEY     = 'pt_tl_gift_last_attempt',
      // herobit.info 圣诞日历（/advent.php → POST /advent.php，body day=N）
      HB_ADVENT_LAST_DATE_KEY   = 'pt_hb_advent_last_date',
      HB_ADVENT_LAST_REWARD_KEY = 'pt_hb_advent_last_reward',
      HB_ADVENT_ATTEMPT_KEY     = 'pt_hb_advent_last_attempt',
      // dasunerwartete.biz 圣诞日历（/weih.php → POST weih.php，csrf_token + tor=门号）
      DU_ADVENT_LAST_DATE_KEY   = 'pt_du_advent_last_date',
      DU_ADVENT_LAST_REWARD_KEY = 'pt_du_advent_last_reward',
      DU_ADVENT_ATTEMPT_KEY     = 'pt_du_advent_last_attempt',
      // alabala.net 圣诞日历（events.php?id=1 → POST events.php，_token + act=claim + id=1）
      ALA_ADVENT_LAST_DATE_KEY   = 'pt_ala_advent_last_date',
      ALA_ADVENT_LAST_REWARD_KEY = 'pt_ala_advent_last_reward',
      ALA_ADVENT_ATTEMPT_KEY     = 'pt_ala_advent_last_attempt',
      // clearjav.com 圣诞日历（/events/9 → POST /events/9/claims，_token）
      CJ_ADVENT_LAST_DATE_KEY   = 'pt_cj_advent_last_date',
      CJ_ADVENT_LAST_REWARD_KEY = 'pt_cj_advent_last_reward',
      CJ_ADVENT_ATTEMPT_KEY     = 'pt_cj_advent_last_attempt',
      // huntorrent.org 圣诞日历（/advent → POST /advent?year=，action=open 免费门）
      HT_ADVENT_LAST_DATE_KEY   = 'pt_ht_advent_last_date',
      HT_ADVENT_LAST_REWARD_KEY = 'pt_ht_advent_last_reward',
      HT_ADVENT_ATTEMPT_KEY     = 'pt_ht_advent_last_attempt',
      // diablotorrent.net 圣诞日历（/advent → POST /advent/open?c=<token>，body day=N&test=0）
      DB_ADVENT_LAST_DATE_KEY   = 'pt_db_advent_last_date',
      DB_ADVENT_LAST_REWARD_KEY = 'pt_db_advent_last_reward',
      DB_ADVENT_ATTEMPT_KEY     = 'pt_db_advent_last_attempt',
      // hdturk.club 每日礼物盒（首页 → POST /giftbox/claim，空 body + X-CSRF-TOKEN）
      HDT_GIFT_LAST_DATE_KEY   = 'pt_hdt_gift_last_date',
      HDT_GIFT_LAST_REWARD_KEY = 'pt_hdt_gift_last_reward',
      HDT_GIFT_ATTEMPT_KEY     = 'pt_hdt_gift_last_attempt',
      // torrent.desi 每日免费老虎机（/games/slot → POST /games/slot/spin，body {"free":1}）
      TDS_SLOT_LAST_DATE_KEY   = 'pt_tds_slot_last_date',
      TDS_SLOT_LAST_REWARD_KEY = 'pt_tds_slot_last_reward',
      TDS_SLOT_ATTEMPT_KEY     = 'pt_tds_slot_last_attempt',
      TDS_SLOT_CHECK_TS_KEY    = 'pt_tds_slot_checked_ts',
      // docspedia.world 每日转盘（/wheel.php → multipart POST mode=free，禁止 200 points 付费转盘）
      DP_SPIN_LAST_DATE_KEY   = 'pt_docspedia_spin_last_date',
      DP_SPIN_LAST_REWARD_KEY = 'pt_docspedia_spin_last_reward',
      DP_SPIN_ATTEMPT_KEY     = 'pt_docspedia_spin_last_attempt',
      DP_SPIN_NEXT_KEY        = 'pt_docspedia_spin_next',
      // trackerpmr.com 每日转盘（/wheel.php → multipart POST a=spin&wh_t，won.t=again 累积次数）
      PMR_WHEEL_LAST_DATE_KEY   = 'pt_pmr_wheel_last_date',
      PMR_WHEEL_LAST_REWARD_KEY = 'pt_pmr_wheel_last_reward',
      PMR_WHEEL_ATTEMPT_KEY     = 'pt_pmr_wheel_last_attempt',
      PMR_WHEEL_NEXT_KEY        = 'pt_pmr_wheel_next',
      PG_CALENDAR_LAST_DATE_KEY     = 'pt_pg_calendar_last_date',
      PG_CALENDAR_LAST_REWARD_KEY   = 'pt_pg_calendar_last_reward',
      PG_CALENDAR_ATTEMPT_KEY       = 'pt_pg_calendar_last_attempt',
      YUSCENE_SPIN_NEXT_KEY   = 'pt_yuscene_spin_next_v1',
      // yu-scene.net /events/10 降临节日历（原生表单 POST /events/10/claims，_token）
      YUSCENE_ADVENT_LAST_DATE_KEY   = 'pt_yuscene_advent_last_date',
      YUSCENE_ADVENT_LAST_REWARD_KEY = 'pt_yuscene_advent_last_reward',
      YUSCENE_ADVENT_ATTEMPT_KEY     = 'pt_yuscene_advent_last_attempt',
      // infinityhd.net /events/4 圣诞日历 reel（POST /events/4/claims，x-csrf-token）
      IHD_REEL_LAST_DATE_KEY   = 'pt_ihd_reel_last_date',
      IHD_REEL_LAST_REWARD_KEY = 'pt_ihd_reel_last_reward',
      IHD_REEL_ATTEMPT_KEY     = 'pt_ihd_reel_last_attempt',
      MYFUNZONE_SPIN_NEXT_KEY = 'pt_myfunzone_spin_next_v1',
      SPINWHEEL_NEXT_KEY      = 'pt_spinwheel_next_v1',
      SPINWHEEL_LAST_REWARD_KEY = 'pt_spinwheel_last_reward_v1',
      FILELIST_SPIN_NEXT_KEY  = 'pt_filelist_spin_next_v1',
      FILELIST_LAST_REWARD_KEY = 'pt_filelist_last_reward_v1',
      // 旧版 nordicbytes 单站冷却键，仅用于迁移到按站点隔离的 unit3dspin 键
      NORDIC_SPIN_NEXT_KEY    = 'pt_nordic_spin_next_v1',
      NORDIC_SPIN_LAST_REWARD_KEY = 'pt_nordic_spin_last_reward_v1',
      PUMPKIN_STATUS_KEY      = 'pt_yuscene_pumpkin_status_v1',
      PUMPKIN_LAST_CLAIM_KEY  = 'pt_pumpkin_last_claim_v1',
      PUMPKIN_LAST_REWARD_KEY = 'pt_pumpkin_last_reward_v1',
      PUMPKIN_RETIRED_KEY     = 'pt_pumpkin_retired_v1',
      PUMPKIN_ATTEMPT_KEY     = 'pt_pumpkin_attempts_v1',
      COLLAPSE_KEY            = 'pt_dashboard_collapsed_v53',
      TASK_LOCK_KEY           = 'pt_task_lock_v55',
      SCAN_PROGRESS_KEY       = 'pt_scan_progress_v1',
      DEBUG_NETLOG_KEY        = 'pt_debug_netlog',
      DEBUG_KEEP_TAB_KEY      = 'pt_debug_keep_tab',
      PROBE_MODE_KEY          = 'pt_probe_mode',
      AUTO_TAB_SESSION_KEY    = 'pt_auto_tab',
      FILTER_ONLY_AVAIL_KEY   = 'pt_filter_only_avail',
      PANEL_MODE_KEY          = 'pt_panel_mode_v1',
      UI_SEARCH_KEY           = 'pt_ui_search_v1',
      UI_FILTER_KEY           = 'pt_ui_filter_v1',
      POLISH_LAST_REWARD_KEY  = 'pt_polishtorrent_last_reward',
      // 2026-12-13：转盘结束后站点渲染「Reset za: HH:MM:SS」，记下下次开启时间，当日不再尝试旋转
      POLISH_SPIN_NEXT_KEY    = 'pt_polishtorrent_spin_next_v1';

const lastOpenDateKey = (host = HOST) => 'pt_last_open_date_v1_' + host;

const STATUS_LABELS = {
    pending: '⏳ 待领取', claiming: '🔄 领取中', claimed: '✅ 已领取', already: 'ℹ️ 今日已领',
    auth: '🔒 需要登录', skip: '⚠️ 跳过', failed: '❌ 失败', timeout: '⌛ 超时',
    inactive: '💤 无活动', empty: '🎲 空礼物', available: '🎁 检测到可领取', notopen: '⏰ 未到时间',
    maintenance: '🚧 维护中', ssl: '🔐 SSL/TLS 故障',
};
/**
 * 状态脚注：各站 CELL_RENDERERS 的主行已经渲染了活动状态与奖励，
 * 而 handler 的 message 本身也是「圣诞日历：已领取 X」这类复述。
 * 规则（2026-12-28 统一收敛）：
 *  1) claimed/already：主行已展示「✅ 已领 · 奖励 · N 分钟后复查」，脚注默认不再输出
 *     （仅消息带真实故障/异常词时保留排障线索）；旧版按「下次/冷却/分钟…」关键词放行，
 *     导致 nordicbytes / trackerpmr / shadow / seedfile 等在已领行下重复一行。
 *  2) skip + 圣诞日历季终：主行已显示「— 本季已结束（明年 12 月再开）」，不再重复脚注。
 *  3) 其他状态（failed / notopen / 冷却 / available 等）：照常输出状态与说明。
 */
function statusFootnoteHtml(st) {
    const msg = String((st && st.message) || '').trim();
    const status = st && st.status;
    const label = escapeHtml(STATUS_LABELS[status] || status || '');
    // 1) 已领/已领过默认不重复渲染（消息带真实故障词时保留）
    if (status === 'claimed' || status === 'already') {
        if (!msg || !/失败|错误|异常|超时|维护|未确认|无法/.test(msg)) return '';
    }
    // 2) 圣诞日历季终休眠统一简洁显示，不追加「⚠️ 跳过 · 圣诞日历：本季已结束…」脚注
    if (status === 'skip' && /圣诞日历.*本季已结束|本季已结束.*明年\s*12\s*月/.test(msg)) return '';
    return `<div style="margin-top:4px;color:#a89680;font-size:11px">${label}${msg ? ` · ${escOrDash(msg)}` : ''}</div>`;
}
// 2026-12-25：补 'inactive'。filelist 转盘活动结束后，claim tab 会把主状态写成 inactive，
// 而 waitForSiteDone 只认终态 → 中控干等 40s×2 报「worker 未回写/硬性超时」。
// inactive 本就是状态机正式状态（FAIL_STATUSES 也含它），理应算终态。
const TERMINAL_STATUSES = ['claimed', 'already', 'failed', 'skip', 'auth', 'timeout', 'empty', 'available', 'notopen', 'maintenance', 'ssl', 'inactive'];
const SETTLED_STATUSES = TERMINAL_STATUSES.filter(s => s !== 'available');
// timeout 也算失败：连不上的站点每轮白占 20s 预算，连续 3 次后自动降级（恢复后会被 promote 回来）
const FAIL_STATUSES = ['failed', 'inactive', 'timeout'];
const isTerminal = st => TERMINAL_STATUSES.includes(st.status);
const isSettled  = st => SETTLED_STATUSES.includes(st.status);

const authResult = (message = '会话已过期，需要重新登录', code = 'NEED_LOGIN') => ({ status: STATUS.AUTH, code, message });
const isNavigating = r => !!r && r.status === STATUS.NAVIGATING;
const loginGate = () => (isOnLoginPageNow() ? authResult() : null);
const guardLogin = fn => async (...a) => loginGate() || fn(...a);

// ==========================================
// 结构化诊断码（PT-depiler 风格）
// status 仍沿用旧状态机；code 用来在 UI 上区分「同样是失败，但原因完全不同」。
// ==========================================
const DIAG_CODES = {
    NEED_LOGIN:       { short: '需登录', desc: '会话过期或被重定向到登录页，需要手动登录。', level: 'warn' },
    LOGIN_PAGE:       { short: '登录页', desc: '响应正文是登录页（可能伴随 404），按未登录处理。', level: 'warn' },
    LOGIN_REDIRECT:   { short: '登录跳转', desc: '最终 URL 命中 login/auth/verify 等登录路径。', level: 'warn' },
    LOGIN_REFRESH:    { short: 'Refresh 登录', desc: 'Refresh 响应头指向登录地址，按未登录处理。', level: 'warn' },
    LOGIN_CONTENT:    { short: '登录响应', desc: '响应很短且包含 login/auth_form/not authorized。', level: 'warn' },
    HTTP_401:         { short: '401 未授权', desc: 'HTTP 401：需要重新登录。', level: 'warn' },
    HTTP_403:         { short: '403 禁止', desc: 'HTTP 403：可能是未登录或站点拒绝访问；若含 CF 关键字会优先标为 CF。', level: 'warn' },
    HTTP_404:         { short: '404 不存在', desc: 'HTTP 404：活动页不存在或活动已下线。', level: 'warn' },
    HTML_404:         { short: '404 页面', desc: '正文是 404 页面，按无活动处理。', level: 'warn' },
    HTTP_429:         { short: '429 限速', desc: 'HTTP 429：站点限速，稍后自动重试。', level: 'warn' },
    HTTP_500:         { short: '500 错误', desc: 'HTTP 500：站点内部错误。', level: 'error' },
    HTTP_502:         { short: '502 网关', desc: 'HTTP 502：网关错误，也可能是会话失效。', level: 'error' },
    HTTP_503:         { short: '503 维护', desc: 'HTTP 503：站点维护或过载。', level: 'warn' },
    HTTP_504:         { short: '504 网关超时', desc: 'HTTP 504：源站超时，也可能是会话失效。', level: 'error' },
    MAINTENANCE_PAGE: { short: '维护页', desc: '正文含维护/503 文案，按维护中处理。', level: 'warn' },
    CF_BLOCKED:       { short: 'CF 拦截', desc: 'Cloudflare 阻断（cf-mitigated / 521-523 / 403 关键字）。', level: 'error' },
    CF_403:           { short: 'CF 403', desc: 'Cloudflare 403 + “Enable JavaScript and cookies to continue”。', level: 'error' },
    CF_521:           { short: 'CF 521', desc: 'Cloudflare 无法连接源站（Web 服务器拒绝连接）。', level: 'error' },
    CF_522:           { short: 'CF 522', desc: 'Cloudflare 连接源站超时。', level: 'error' },
    CF_523:           { short: 'CF 523', desc: 'Cloudflare 源站不可达。', level: 'error' },
    CF_CHALLENGE:     { short: 'CF 质询', desc: '正文/响应特征显示 Cloudflare 挑战页。', level: 'error' },
    CF_CHALLENGE_HEADER: { short: 'CF 质询', desc: '响应头 cf-mitigated: challenge，浏览器需要完成验证。', level: 'error' },
    CF_CHALLENGE_PAGE: { short: 'CF 质询页', desc: '正文是 Cloudflare 挑战页。', level: 'error' },
    SSL_CIPHER:       { short: 'TLS 不兼容', desc: '站点 SSL/TLS 协议或加密套件不受浏览器支持（ERR_SSL_VERSION_OR_CIPHER_MISMATCH），脚本无法连接，需站点修复。', level: 'error' },
    NET_DNS:          { short: 'DNS 失败', desc: '域名无法解析。', level: 'error' },
    NET_CONN:         { short: '连接失败', desc: '网络连接被重置/关闭或返回空响应。', level: 'error' },
    NET_TIMEOUT:      { short: '超时', desc: '请求超时，站点可能离线或很慢。', level: 'warn' },
    NET_UNKNOWN:      { short: '网络异常', desc: '未分类的网络层异常。', level: 'error' },
    UNKNOWN_ERROR:    { short: '未知错误', desc: '未归类的异常，请导出日志查看。', level: 'error' },
};

// 结构化站点契约：和 PT-depiler 的 noLoginAssert 对齐，按站点可覆盖。
const NO_LOGIN_ASSERT_DEFAULT = {
    httpStatusCodes: [401, 403, 502, 504],
    urlPatterns: [/\/login(?:[/?#]|$)/i, /\/signin(?:[/?#]|$)/i, /\/auth(?:[/?#]|$)/i, /\/verify(?:[/?#]|$)/i, /\/checkpoint(?:[/?#]|$)/i, /doLogin/i],
    refreshPatterns: [/url\s*=\s*["']?[^"'\s]*(?:login|signin|auth|verify)/i],
    contentPatterns: [/login|auth_form|not authorized/i],
    minContentLength: 800,
};
const SITE_NO_LOGIN_ASSERT = {
    'jme-reunit3d.de': { httpStatusCodes: [401, 403, 404, 502, 504], contentPatterns: [/Einloggen|Anmelden|Nutzername|Passwort/i] },
    'turkseed.com': { contentPatterns: [/Hesap Giri[şs]|Giri[şs] Yap|Kullan[ıi]c[ıi] Ad[ıi]|re[şs]ifre/i] },
};
const TLS_HINT_HOSTS = new Set(['0dayfiles.net']);
const TLS_PRECHECK_TTL = 30 * MIN;
// 0dayfiles.net 故障时不要每轮扫描都发请求：每个 UTC 日最多探测 2 次。
// 按 reachabilityPrecheck 的故障结果计数；站点恢复后清零，故障再现时重新计 2 次。
const TLS_FAIL_DAILY_MAX = 2;
const TLS_FAIL_DAY_KEY = 'pt_reach_fail_day_v1_';
const tlsFailDay = () => new Date().toISOString().slice(0, 10);
function tlsFailQuotaExceeded(host) {
    const rec = gmGet(TLS_FAIL_DAY_KEY + host, 0, null);
    return !!(rec && rec.day === tlsFailDay() && (Number(rec.n) || 0) >= TLS_FAIL_DAILY_MAX);
}
function bumpTlsFailQuota(host, result) {
    const day = tlsFailDay(), key = TLS_FAIL_DAY_KEY + host;
    if (!result || !['ssl', 'failed', 'timeout', 'maintenance'].includes(result.status)) {
        const rec = gmGet(key, 0, null);
        if (rec && rec.day === day && rec.n) gmSet(key, { day, n: 0 });
        return;
    }
    const rec = gmGet(key, 0, null);
    const n = (rec && rec.day === day ? (Number(rec.n) || 0) : 0) + 1;
    if (n > TLS_FAIL_DAILY_MAX) return; // 双保险：即使绕过调用侧门禁也不超额
    gmSet(key, { day, n });
    log(`[0Day] 当日故障探测 ${n}/${TLS_FAIL_DAILY_MAX}（${result.status}）`);
}

/** 对已知 TLS 异常站点做轻量可达性预检，避免本地任务键把「站点打不开」误报成「有活动」 */
async function reachabilityPrecheck(host) {
    if (!TLS_HINT_HOSTS.has(host)) return null;
    const key = `pt_reach_precheck_${host}`;
    const cached = gmGet(key, 0, null);
    if (cached && Date.now() - (cached.ts || 0) < TLS_PRECHECK_TTL) return cached.result || null;
    // 当日故障探测已达 3 次：沿用缓存的故障结论，本日不再发请求
    if (cached && cached.result && tlsFailQuotaExceeded(host)) {
        log(`[0Day] ${host} 当日故障探测已达 ${TLS_FAIL_DAILY_MAX} 次，本轮跳过`);
        return cached.result;
    }
    let result = null;
    try {
        const res = await robustFetch(`https://${host}/`, { timeout: 5000, fastRetry: true }, 0, 1);
        let html = '';
        try { html = await res.text(); } catch (e) {}
        result = diagnoseResponse(res, html, host, '/');
    } catch (e) {
        result = classifyFetchError(e, host);
    }
    gmSet(key, { result: result || null, ts: Date.now() });
    bumpTlsFailQuota(host, result);
    return result || null;
}

function assertNoLogin(res, html, host) {
    const cfg = { ...NO_LOGIN_ASSERT_DEFAULT, ...(SITE_NO_LOGIN_ASSERT[host] || {}) };
    const status = res && res.status;
    if (cfg.httpStatusCodes && cfg.httpStatusCodes.includes(status)) {
        // 2026-12-29：401/403 是服务端明确拒绝认证，可单独作登录证据；
        // 404 可能是路由变更（jme-reunit3d.de 12-29 实测已登录时误报 auth 3 次），
        // 5xx 是网关/服务器故障与会话无关——两者必须登录内容特征同时命中才判 auth，
        // 否则返回 null 落回后续逻辑正常归类（404→inactive、5xx→maintenance）。
        const weak = status === 404 || status >= 500;
        if (!weak || (html && cfg.contentPatterns && cfg.contentPatterns.some(re => re.test(html)))) {
            return { code: `HTTP_${status}`, message: `登录态检查失败 (HTTP ${status})` };
        }
        return null;
    }
    const finalUrl = (res && (res.finalUrl || res.url)) || '';
    if (cfg.urlPatterns && cfg.urlPatterns.some(re => re.test(finalUrl))) {
        return { code: 'LOGIN_REDIRECT', message: '会话已过期（跳转到登录页）' };
    }
    const refresh = getResponseHeader(res, 'refresh');
    if (refresh && cfg.refreshPatterns && cfg.refreshPatterns.some(re => re.test(refresh))) {
        return { code: 'LOGIN_REFRESH', message: '会话已过期（Refresh 跳转登录）' };
    }
    if (html && html.length < (cfg.minContentLength || 800)
        && cfg.contentPatterns && cfg.contentPatterns.some(re => re.test(html))) {
        return { code: 'LOGIN_CONTENT', message: '会话已过期（登录响应）' };
    }
    return null;
}

/** 单点响应判定：CF → 登录契约 → HTTP 码 → 正文；返回 null 表示正常页面 */
function diagnoseResponse(res, html, host, path = '') {
    const cf = isCloudflareBlocked(res, html);
    if (cf) return { status: STATUS.MAINTENANCE, code: cf.code, message: cf.message };
    const noLogin = assertNoLogin(res, html, host);
    if (noLogin) return authResult(noLogin.message, noLogin.code);
    const httpBad = httpStatusToResult(res, { auth: true });
    if (httpBad) return httpBad;
    const textBad = classifyHtml(html);
    if (textBad) return textBad;
    if (!res.ok) return { status: STATUS.FAILED, code: `HTTP_${res.status}`, message: `${path ? 'GET ' + path + ' → ' : ''}HTTP ${res.status}` };
    return null;
}

function classifyFetchError(e, host = HOST) {
    const raw = String((e && e.message) || e || '');
    if (/timeout|AbortError/i.test(raw)) {
        return { status: STATUS.TIMEOUT, code: 'NET_TIMEOUT', message: '请求超时（站点可能离线/维护）' };
    }
    if (/SSL|TLS|CIPHER|ERR_SSL/i.test(raw) || (TLS_HINT_HOSTS.has(host) && /GM_xhr error|network/i.test(raw))) {
        return { status: STATUS.SSL, code: 'SSL_CIPHER', message: '站点 SSL/TLS 不兼容（ERR_SSL_VERSION_OR_CIPHER_MISMATCH），无法连接', detail: raw };
    }
    if (/ENOTFOUND|ERR_NAME_NOT_RESOLVED|DNS/i.test(raw)) {
        return { status: STATUS.FAILED, code: 'NET_DNS', message: `域名解析失败：${raw.slice(0, 80)}` };
    }
    if (isNetError(raw)) {
        return { status: STATUS.FAILED, code: 'NET_CONN', message: `网络连接失败：${raw.slice(0, 80)}` };
    }
    return { status: STATUS.FAILED, code: 'NET_UNKNOWN', message: raw.slice(0, 120) || '未知网络异常' };
}

function diagCodeHtml(st) {
    const code = st && st.code;
    if (!code) return '';
    const def = DIAG_CODES[code] || { short: code, desc: code, level: 'warn' };
    return `<div class="diag-code ${def.level}" title="${escapeHtml(def.desc)}">${escapeHtml(code)} · ${escapeHtml(def.short)}</div>`;
}

// 登录重定向 / 多语言登录页识别。
// turkseed.com、podzemlje.net、tracker.vietmediaf.store 等站点的活动页在
// 未登录时会 302 到 /login；部分站点的登录页标题是本地语言（如土耳其语
// "Hesap Giriş - TURKSEED"），只看英文 title 会漏判，最终被误报为
// "活动列表为空" 或一路等到探测预算耗尽。这里把 URL 与 HTML 两条路径都兜住。
const LOGIN_PATH_RE = /\/(login|signin|sign-in|auth|giris|giriş)(?:\/|$|[?#])/i;
const loginRedirected = res => {
    if (!res) return false;
    if (looksLikeLoginResponse(res)) return true;
    try { return LOGIN_PATH_RE.test(new URL(res.finalUrl || res.url || '').pathname); }
    catch (e) { return false; }
};
// 土耳其语登录词必须与密码输入框同时出现才算登录页。
// 之前只凭「Giriş / Kullanıcı」等词就判 auth，hdturk.club 已登录首页正文
// 也会出现这些词，导致同源标签里被误报「需要登录」（日志 15:06:44 可复现）。
const looksLikeLoginHtml = html => !!html && (
    looksLikeLoginPage(html) ||
    (/Hesap Giri[şs]|Giri[şs] Yap|Kullan[ıi]c[ıi] Ad[ıi]|re[şs]ifre/i.test(html)
        && /name=["'](password|passwort|passwd|pwd)/i.test(html))
);

// DirtyBytes 每日登录奖励：探针与领取共用一份解析。
// 注意 pt-core 的 gmFetch 响应只有 text()，没有 json()，必须自己 JSON.parse。
const DIRTYBYTES_STATUS = async () => {
    try {
        const res = await robustFetch(`${DIRTYBYTES_ORIGIN}${DIRTYBYTES_API}`, { timeout: 6000 });
        if (looksLikeLoginResponse(res) || res.status === 401 || res.status === 403) {
            return { status: 'auth', message: '会话已过期，需要重新登录' };
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `API HTTP ${res.status}` };
        let data;
        try { data = JSON.parse(await res.text()); } catch (e) { return { status: 'failed', message: 'API 返回非 JSON' }; }
        const bonus = data?.user?.dailyLoginBonusStatus;
        if (!bonus) return { status: 'skip', message: '未找到每日登录奖励数据' };
        const { streak = 0, cycleDay = 0, daysInCycle = 7, nextPoints = 0, progressPercent = 0 } = bonus;
        if (bonus.claimedToday) {
            const t = parseDirtyBytesLastClaim(bonus.lastClaim);
            const last = t ? fmtClock(t.getTime()) : '今日';
            return { status: 'already', message: `连续 ${streak} 天 · 周期 ${cycleDay}/${daysInCycle} · 进度 ${progressPercent}% · 下次 +${nextPoints}p · 上次 ${last}` };
        }
        return { status: 'available', message: `待登录发放 · 连续 ${streak} 天 · 下次 +${nextPoints}p` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
};

// 2026-12-15：torrent.desi 也是双任务站（/events 每日奖励 + /games/slot 每日免费转）。
// 免费转每天都在，/events 无活动的 inactive 不该累计失败把整站降级，故纳入多任务保护。
const MULTI_TASK_SITES = new Set(['0dayfiles.net', 'polishtorrent.top', 'myfunzone.org', 'yu-scene.net', 'torrent.desi', 'filelist.io']);
const TAB_ONLY_HANDLERS = new Set(['czteam', 'seedcore', 'retrotoon', '0dayfiles', 'digitalcore', 'myfunzone', 'polishtorrent', 'filelist']);
const AUTO_SCAN_CFG = { failureThreshold: 3, intervalBetween: 2500, maxPerRun: 100 };

const SEL_UNCLAIMED = '.events__prize-icon--today-unclaimed';
const SEL_CLAIMED   = '.events__prize-icon--today-claimed';
const SEL_FUTURE    = '.events__prize-icon--future';
const ACTIVITY_PATH_RE = /^\/(events|giveaways)\/(\d+)\/?$/;
const ACTIVITY_LIST_RE = /^\/(events|giveaways)\/?$/;
const ADMIN_PATH_RE    = /^\/(admin|staff|moderat|manage|acp|mcp|control-?panel)\//i;

let isAutoScanRunning = false, isSequentialRunning = false, pipelineStage = '';
let listenersRegistered = false;
const _timers = { spin: null, attendance: null, yuscene: null, yusAdvent: null, xmas: null, nordicCal: null, pgCal: null, multiSpin: null, sched: null };

const PTLog = CORE.createLogger({ tag: LOG, host: HOST });
const log = PTLog.log, logWarn = PTLog.warn, logError = PTLog.error;
const flushLog = PTLog.flush;

// ==== 同站领取意图（P0 去重）====
// 中控在开 tab 前登记「站点 + 任务路径」意图；worker 首次加载必须带 token。
// 这样即使另一个标签页同时起流水线，也不会为同一站点开出第二个领取标签。
const CLAIM_INTENT_PREFIX = 'pt_claim_intent_v1_', CLAIM_INTENT_TOKEN_PREFIX = 'pt_claim_token_v1_';
const CLAIM_INTENT_PARAM = 'pt_intent', CLAIM_INTENT_SESSION_KEY = 'pt_claim_intent_token';
const CLAIM_INTENT_TTL = 90 * 1000;
const claimIntentByTabKey = new Map();
function claimIntentKeyForUrl(url) {
    try {
        const u = new URL(url, location.href);
        return CLAIM_INTENT_PREFIX + u.hostname.replace(/^www\./, '') + '|' + u.pathname + u.search;
    } catch (e) { return CLAIM_INTENT_PREFIX + String(url); }
}
function acquireClaimIntent(url) {
    const key = claimIntentKeyForUrl(url);
    const cur = GM_getValue(key, null);
    if (cur && cur.token && Date.now() - cur.ts < CLAIM_INTENT_TTL) {
        log(`[Intent] 同站任务已有领取标签，跳过重复打开：${key.slice(CLAIM_INTENT_PREFIX.length)}`);
        return { duplicate: true, host: cur.host || '', token: cur.token };
    }
    const token = LOCK_OWNER + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    const rec = { token, ts: Date.now(), host: (() => { try { return new URL(url, location.href).hostname.replace(/^www\./, ''); } catch (e) { return ''; } })() };
    GM_setValue(key, rec);
    GM_setValue(CLAIM_INTENT_TOKEN_PREFIX + token, { key, ts: rec.ts, host: rec.host });
    return { ...rec, duplicate: false };
}
function releaseClaimIntent(intent) {
    if (!intent || !intent.token) return;
    const rec = GM_getValue(CLAIM_INTENT_TOKEN_PREFIX + intent.token, null);
    if (!rec || rec.key !== claimIntentKeyForUrl(intent.url || '')) return;
    const cur = GM_getValue(rec.key, null);
    if (cur && cur.token === intent.token) GM_deleteValue(rec.key);
    GM_deleteValue(CLAIM_INTENT_TOKEN_PREFIX + intent.token);
}
function appendClaimIntent(url, token) {
    try {
        const u = new URL(url, location.href);
        u.searchParams.set(CLAIM_INTENT_PARAM, token);
        return u.toString();
    } catch (e) { return url; }
}
function isClaimIntentValid(host, token) {
    if (!token) return false;
    const rec = GM_getValue(CLAIM_INTENT_TOKEN_PREFIX + token, null);
    return !!rec && rec.host === host && (Date.now() - rec.ts) < CLAIM_INTENT_TTL * 2;
}
function validateClaimIntent() {
    let token = '';
    try { token = new URLSearchParams(location.search).get(CLAIM_INTENT_PARAM) || ''; } catch (e) {}
    if (token) {
        if (!isClaimIntentValid(HOST, token)) {
            // token 只是 P0 防并发的第二道兜底；真正去重在中控开 tab 前 acquireClaimIntent。
            // 站内多跳 / 旧标签残留常让 token 误过期：直接拒执行会让本标签静默关闭、中控空等
            // 40s 并把站点记成 timeout。改为放行——站点侧 24h 已领检测兜底，不会重复领取。
            log(`[Intent] token 无效或过期，放行执行（由站点已领检测兜底）：${HOST}`);
            try { sessionStorage.setItem(CLAIM_INTENT_SESSION_KEY, token); } catch (e) {}
            return true;
        }
        try { sessionStorage.setItem(CLAIM_INTENT_SESSION_KEY, token); } catch (e) {}
        return true;
    }
    // 同源内部跳转（seedcore / retrotoon 等）会丢掉 query，用 sessionStorage 保住 token。
    try { if (sessionStorage.getItem(CLAIM_INTENT_SESSION_KEY)) return true; } catch (e) {}
    // 非脚本打开的手动页面没有 token，照常放行。
    return true;
}

// pt-core 的 openTab(key, url, active) 只接受 3 个参数且固定 insert:true；
// 这里包一层，支持真正的后台静默插入，并复用 core 的 tabRegistry / closeTab。
function openTabQ(key, url, active = false) {
    const intent = acquireClaimIntent(url);
    if (intent.duplicate) {
        try { setSiteStatus(intent.host, { status: 'skip', message: '同站已有领取在进行' }); } catch (e) {}
        const stub = { close() {}, closed: false };
        tabRegistry[key] = stub;
        return stub;
    }
    const finalUrl = appendClaimIntent(url, intent.token);
    let tab;
    try { tab = GM_openInTab(finalUrl, { active: !!active, insert: false }); }
    catch (e) { tab = GM_openInTab(finalUrl, { active: !!active }); }
    if (active) window._pt_current_tab = tab;
    tabRegistry[key] = tab;
    claimIntentByTabKey.set(key, { ...intent, url });
    return tab;
}
function closeTab(key) {
    const intent = claimIntentByTabKey.get(key);
    if (intent) { releaseClaimIntent(intent); claimIntentByTabKey.delete(key); }
    coreCloseTab(key);
}
function spawnClaimTab(url) {
    const intent = acquireClaimIntent(url);
    if (intent.duplicate) return null;
    return coreSpawnClaimTab(appendClaimIntent(url, intent.token));
}

const _allLogHosts = () => new Set([...Object.keys(ALL_KNOWN_SITES), HOST]);
const exportLogs = () => PTLog.exportAll(_allLogHosts());
const clearLogs  = () => PTLog.clearAll(_allLogHosts());

// ==========================================
// 优化：带伪装的、支持指数退避重试的网络请求
// ==========================================
/**
 * Laravel 原生表单端点（/events/N/claims、/giveaways/N/claims、/christmas-calendar/N/claim 等）
 * 从别的站点页面跨站 POST 时会被会话/CSRF 网关拒成 405；同一站点页面内的 POST 正常 200。
 * 这类 405 不是协议写错（GET 该 URL 会回 405 + allow: POST），而是跨站上下文不被接受，
 * 因此跨站降级为 available，让「开 tab 到站点页面领取」的同源流程接管。
 * 同源 405 则多为「当天已领、token 未刷新」，不能一律 failed：由各 handler 回读页面确认。
 */
function form405NeedsTab(res, host) {
    if (!res || res.status !== 405) return false;
    try {
        if (location.hostname === host || location.hostname.endsWith('.' + host)) {
            // 同源标签里再拿 405 就是真实失败：不能再降级成 available 去开第二个 tab，
            // 否则会吃满当日快速重试次数，把当天剩下的领取窗口全部挡掉。
            log(`[Claim405] ${host} 同源 405，交给 handler 回读确认（不再转 tab）`);
            return false;
        }
    } catch (e) { /* 无 location 时按跨站处理 */ }
    log(`[Claim405] ${host} 跨站表单提交被拒 (405)，转同源 tab 领取`);
    return true;
}
async function robustFetch(url, opts = {}, timeout = 0, retries = 3) {
    // 兼容旧调用 robustFetch(url, opts, timeout, retries)：原先这两个位置参数被静默丢弃
    const maxRetries = Math.max(1, retries | 0);
    const base = timeout ? { ...opts, timeout } : opts;
    // 探测阶段用 fastRetry：限速退避从 2s/4s 降到 ~0.6s/1.2s，
    // 避免慢站点把 20s 探测预算全耗在 sleep 上。
    const fast = !!base.fastRetry;
    for (let attempt = 1; ; attempt++) {
        try {
            const headers = { ...DEFAULT_HEADERS, ...(base.headers || {}) };
            if (!headers['User-Agent']) headers['User-Agent'] = navigator.userAgent;
            const res = await gmFetch(url, { ...base, headers });
            // 429/503 视为限速：还有重试机会就退避重试，最后一次把响应交给调用方判定
            if ((res.status === 429 || res.status === 503) && attempt < maxRetries) {
                throw new Error(`RateLimited_${res.status}`);
            }
            return res;
        } catch (e) {
            if (attempt >= maxRetries) throw e;
            const delay = fast
                ? attempt * 600 + Math.random() * 300
                : 2 ** attempt * 1000 + Math.random() * 500;
            log(`[Fetch] ${url} 请求异常或限速，${delay.toFixed(0)}ms 后重试 (${attempt}/${maxRetries})...`);
            await sleep(delay);
        }
    }
}

window.addEventListener('error', e => {
    if (!e || !e.message) return;
    // 屏蔽 seedpool 站点自身的 Livewire/JS 报错
    if (HOST === 'seedpool.org' && /bookmark is not defined|button is not defined|icon is not defined|Cannot convert undefined/i.test(e.message)) return;
    logError('[Uncaught]', e.message, 'at', `${e.filename || '?'}:${e.lineno || 0}:${e.colno || 0}`);
});
window.addEventListener('unhandledrejection', e => {
    const r = e && e.reason;
    const msg = (r && (r.stack || r.message)) || String(r);
    // 屏蔽 seedpool 站点的 ethers CDN 获取失败报错
    if (HOST === 'seedpool.org' && /ethers@6\.13\.2/i.test(msg)) return;
    logError('[Unhandled Promise]', msg);
});

const isOnEventPage = () => /^\/(events|giveaways)\/\d+/.test(location.pathname);
const gmSet = (key, value) => GM_setValue(key, { v: value, ts: Date.now() });
function gmGet(key, ttl = 0, dflt = null) {
    const r = GM_getValue(key, null);
    if (!r || typeof r !== 'object' || !r.ts || !('v' in r)) return dflt;
    if (ttl > 0 && Date.now() - r.ts > ttl) return dflt;
    return r.v;
}

function getSiteToday(host = HOST) {
    const tz = SITE_TIMEZONE[host];
    if (tz) {
        try {
            return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
        } catch (e) { log(`[TZ] 无效时区 ${tz}，回退 UTC+8`); }
    }
    return new Date(Date.now() + 8 * HOUR).toISOString().slice(0, 10);
}
const TODAY = getSiteToday(HOST);

/** 2026-12-27：12 月开季、12 月内结束的年度圣诞活动季终日（站点时区）。
 *  统一替代各 handler 里 `!InSeason() → notopen` 的误报：季终后不探测、不重试、
 *  不写「未到时间」，UI 显示「本季已结束（明年 12 月再开）」，次年 12/1 自动恢复。
 *  跨年季（结束日落在 1 月，如 filelist / torrentleech / seedfile）不在此表。 */
const ANNUAL_XMAS_ENDS = {
    'aftershock.hu': 24, 'ztracker.cc': 25, 'retrotoon.world': 25,
    'nordicbytes.org': 24, 'peergarden.org': 24, 'huntorrent.org': 24,
    'diablotorrent.net': 24, 'c411.org': 24, 'happyfappy.net': 24,
    'mese-vilag.net': 24, 'bigcore.eu': 24, 'punck-tracker.net': 24,
    'beload.org': 24, 'torrentmasters.pro': 24, 'bitbazis.net': 24,
    'majomparade.eu': 24, 'generation-free.org': 25,
    'bithorlo.hu': 24, 'bithorlo.site': 24, 'dasunerwartete.biz': 24,
    'herobit.info': 24, 'fileiplay.org': 24, 'speedapp.io': 25,
    'retroflix.net': 25, 'infinityhd.net': 25, 'midnightscene.cc': 25,
};
const annualXmasEnded = (host, endDay) => {
    const end = endDay || ANNUAL_XMAS_ENDS[host];
    return end ? annualSeasonEnded(host, 12, end) : false;
};
const XMAS_ENDED_SPAN = '<span style="color:#7a6a5a">— 本季已结束（明年 12 月再开）</span>';
const xmasEndedLine = (label = '🎄 圣诞日历') => `<div>${label}：${XMAS_ENDED_SPAN}</div>`;
const XMAS_ENDED_MSG = '圣诞日历：本季已结束，明年 12 月再开';
// 同站还有常年每日任务（转盘/签到/礼物）时，季终日历结果不得覆盖主状态
const XMAS_ENDED_KEEP_MAIN = new Set(['nordicbytes.org', 'peergarden.org', 'retrotoon.world', 'midnightscene.cc', 'infinityhd.net']);

// ============================================================
// 服务端日统一判定层（2026-12-06）
// 背景：UTC+8 上午 10–12 点跨站点日界时，本地 getSiteToday() 已翻页而部分站
// 服务端仍是昨天。旧逻辑用「日期键 === 本地今天」直接判已领且不读页面，导致
// 昨天的领取记录被当成今天的，必须手动「重置今日」才能重扫。
// 设计：①服务端页面标记（today-claimed / opened-days / is-today）为最高权威；
//       ②页面给出 day 数字时以「服务端日标识」为日期键基准，彻底脱离时区猜测；
//       ③读不到服务端日标识时回退本地日期键，保证旧站点零回归。
// ============================================================
const SERVER_DAY_KEY_PREFIX = 'pt_server_day_v1_'; // host -> { mark, ts }，mark 形如 2026-12-06 或 #d6
const SERVER_DAY_TTL = 36 * HOUR;
/** 记录本次从服务端页面读到的「当天标识」；mark 为空则忽略 */
function noteServerDay(host, mark, source = 'page') {
    if (!host || !mark) return;
    const s = String(mark).trim();
    if (!s) return;
    const prev = GM_getValue(SERVER_DAY_KEY_PREFIX + host, null);
    if (prev && prev.mark === s && Date.now() - (prev.ts || 0) < SERVER_DAY_TTL) return;
    GM_setValue(SERVER_DAY_KEY_PREFIX + host, { mark: s, ts: Date.now(), source });
    log(`[DayState] ${host} 服务端日标识=${s}（${source}）`);
}
/** 读取仍有效的服务端日标识；36h 后视为过期 */
function serverDayMark(host = HOST) {
    const rec = GM_getValue(SERVER_DAY_KEY_PREFIX + host, null);
    if (!rec || !rec.mark || !rec.ts) return '';
    if (Date.now() - rec.ts > SERVER_DAY_TTL) return '';
    return rec.mark;
}
/**
 * 统一的「今天已领」判定：日期键同时兼容本地日与服务端日标识两个基准。
 * // 服务端明确「未领」时调用 clearDayDone() 抹掉陈旧键，让本次扫描重新领取。
 */
function dayDone(dateKey, host = HOST, localToday = null) {
    const stored = GM_getValue(dateKey, '');
    if (!stored) return false;
    const today = localToday || getSiteToday(host);
    if (stored === today) return true;
    const srv = serverDayMark(host);
    if (!srv || stored !== srv) return false;
    // 服务端日标识命中：仅当它代表「当前这一天」才生效。
    // 若 srv 是 YYYY-MM-DD 且严格早于本地今天，说明观测发生在服务端尚未翻页时，
    // 这个「已领」其实是昨天的记录 —— 必须判未领，否则正是用户遇到的错位。
    if (/^\d{4}-\d{2}-\d{2}$/.test(srv) && srv < today) return false;
    // #dN 形式的日历日标识与本地日解耦，跨时区稳定，直接采信
    return true;
}
/** 写日期键：优先写服务端日标识（若本轮已观测到），否则写本地日 */
function markDayDone(dateKey, host = HOST, localToday = null) {
    const srv = serverDayMark(host);
    GM_setValue(dateKey, srv || localToday || getSiteToday(host));
}
function clearDayDone(dateKey) { GM_deleteValue(dateKey); }
/**
 * 「日期键命中」时是否仍要读页面复核。
 * 返回 true 表示不应短路（必须读服务端）；已在当天成功复核过一次则放行短路，避免每轮重复请求。
 * 复核标记当日有效，存在 GM，跨日自动失效。
 */
const DAY_VERIFIED_PREFIX = 'pt_day_verified_v1_';
function dayNeedsReverify(host = HOST) {
    const srv = serverDayMark(host);
    if (!srv) return false; // 没有服务端日观测 → 维持旧行为，零回归
    const k = DAY_VERIFIED_PREFIX + host + '_' + srv;
    return !GM_getValue(k, false);
}
function markDayVerified(host = HOST) {
    const srv = serverDayMark(host);
    if (srv) GM_setValue(DAY_VERIFIED_PREFIX + host + '_' + srv, true);
}
/**
 * 从服务端页面 DOM 提取当天标识（通用兜底，覆盖常见 UNIT3D / 圣诞日历结构）。
 * 返回 '' 表示无可用标识，调用方应回退本地日期键。
 */
function detectServerDayMark(doc, host = HOST) {
    if (!doc) return '';
    try {
        // 1) 明确的「今天」格子上的 day 数字（圣诞日历 / advent）
        const todayEl = doc.querySelector(
            '[data-event-day].is-today, [data-day].is-today, .is-today[data-event-day], '
            + '.events__prize.is-today, .day.is-today, .advent-door--today, .door--today, '
            + '[data-event-status="today"], [data-today="true"]'
        );
        if (todayEl) {
            const d = todayEl.getAttribute('data-event-day') || todayEl.getAttribute('data-day')
                || (todayEl.textContent || '').match(/\b(\d{1,2})\b/);
            const dayNum = Number(Array.isArray(d) ? d[1] : d);
            if (dayNum >= 1 && dayNum <= 31) {
                // 12 月日历用 #dN 作为与年份无关的稳定标识
                return '#d' + dayNum;
            }
        }
        // yu-scene.net 正文里的 ISO 日期是活动文案/历史日期，不是服务端「今天」；
        // 曾把 12/4 记成服务端日，导致 12/5 领取后 YUSCENE_ADVENT_LAST_DATE_KEY 写入 12/4，
        // dayDone() 按昨日记录判未领，UI 就一直显示「未领」。该站只采信日历 day 数字。
        if (host === 'yu-scene.net') return '';
        // 2) 页面明确写出服务端日期（Dec 6 / 12月6日 / 2026-12-06）
        const bodyText = (doc.body && doc.body.textContent) || '';
        const iso = bodyText.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
        if (iso) return iso[0];
        return '';
    } catch (e) { return ''; }
}

const attendanceDone = () => (Date.now() - GM_getValue(ATTENDANCE_LAST_CONFIRMED_KEY, 0)) < ATTENDANCE_COOLDOWN;
const markAttendanceConfirmed = () => GM_setValue(ATTENDANCE_LAST_CONFIRMED_KEY, Date.now());
// 南瓜元素常驻但点不出奖励时，只靠 20h 冷却兜不住：加"当日尝试上限 + 间隔"，避免每开一个页面就重开一次南瓜 tab
const PUMPKIN_MAX_ATTEMPTS = 3, PUMPKIN_RETRY_GAP = 30 * MIN;
const pumpkinAttempts = () => {
    const a = GM_getValue(PUMPKIN_ATTEMPT_KEY, null);
    if (!a || typeof a !== 'object') return { date: '', n: 0, ts: 0 };
    return { date: a.date || '', n: Number(a.n) || 0, ts: Number(a.ts) || 0 };
};
const pumpkinAttemptsToday = () => {
    const a = pumpkinAttempts();
    return a.date === getSiteToday('yu-scene.net') ? a.n : 0;
};
function bumpPumpkinAttempt() {
    const a = pumpkinAttempts(), today = getSiteToday('yu-scene.net');
    const n = (a.date === today ? a.n : 0) + 1;
    GM_setValue(PUMPKIN_ATTEMPT_KEY, { date: today, n, ts: Date.now() });
    return n;
}
/**
 * 南瓜是否已下线：显式标记，或进入 12 月后自动判定。
 * 万圣节活动在 10 月底结束，进入 12 月不可能还有南瓜活动；
 * 自动判下线可避免面板出现「🎃 南瓜：⏳ 待领取 · —」这种自相矛盾的空状态。
 */
function pumpkinIsRetired() {
    if (GM_getValue(PUMPKIN_RETIRED_KEY, false)) return true;
    return (new Date().getMonth() + 1) >= 12;
}
const pumpkinDone = () => {
    if (pumpkinIsRetired()) return true;
    if (pumpkinAttemptsToday() >= PUMPKIN_MAX_ATTEMPTS) return true;
    const last = GM_getValue(PUMPKIN_LAST_CLAIM_KEY, 0);
    return !!last && Date.now() - last < PUMPKIN_COOLDOWN;
};
/** 还能不能再试一次：未完成、今日未超限、距上次尝试已过间隔 */
const pumpkinRetryable = () => {
    if (pumpkinDone()) return false;
    const a = pumpkinAttempts();
    return !a.ts || Date.now() - a.ts >= PUMPKIN_RETRY_GAP;
};
/** 站点给的"下次可领"时间戳做合理性钳制：必须晚于现在，且不超过 maxHours（防秒/毫秒/时区误判把冷却放大成几天） */
function saneNextTs(ts, maxHours = 26) {
    const now = Date.now();
    if (!ts || !isFinite(ts) || ts <= now + 30 * 1000) return 0;
    const cap = now + maxHours * HOUR;
    if (ts > cap) {
        log(`[Next] 站点给的冷却时间异常（${new Date(ts).toISOString()}，约 ${remainMin(ts)} 分钟后），按 ${maxHours}h 兜底`);
        return cap;
    }
    return ts;
}

function setPendingEvents(host, paths) { GM_setValue(PENDING_EVENTS_PREFIX + host, { paths: [...paths], ts: Date.now() }); }
function getPendingEvents(host) {
    const v = GM_getValue(PENDING_EVENTS_PREFIX + host, null);
    if (!v || !Array.isArray(v.paths) || !v.ts) return [];
    if (Date.now() - v.ts > PENDING_EVENTS_TTL) { GM_deleteValue(PENDING_EVENTS_PREFIX + host); return []; }
    return v.paths;
}
const clearPendingEvents = host => GM_deleteValue(PENDING_EVENTS_PREFIX + host);
function removePendingEvent(host, path) {
    const paths = getPendingEvents(host).filter(p => p !== path);
    if (!paths.length) clearPendingEvents(host); else setPendingEvents(host, paths);
}

function getCollectedRewards(host) {
    let rewards = {};
    try {
        const saved = GM_getValue(MULTI_EVENT_REWARDS_KEY + host, null);
        if (Array.isArray(saved)) saved.forEach((r, i) => rewards['_old_' + i] = r);
        else if (saved && typeof saved === 'object') rewards = saved;
    } catch (e) {}
    try {
        const saved = sessionStorage.getItem(MULTI_EVENT_REWARDS_KEY + host);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) parsed.forEach((r, i) => rewards['_sess_' + i] = r);
            else if (parsed && typeof parsed === 'object') Object.assign(rewards, parsed);
        }
    } catch (e) {}
    return rewards;
}
function setCollectedRewards(host, rewards) {
    GM_setValue(MULTI_EVENT_REWARDS_KEY + host, rewards);
    try { sessionStorage.setItem(MULTI_EVENT_REWARDS_KEY + host, JSON.stringify(rewards)); } catch (e) {}
}
function clearCollectedRewards(host) {
    GM_deleteValue(MULTI_EVENT_REWARDS_KEY + host);
    try { sessionStorage.removeItem(MULTI_EVENT_REWARDS_KEY + host); } catch (e) {}
}
function addCollectedReward(host, path, text) {
    if (!text) return;
    const rewards = getCollectedRewards(host);
    rewards[path] = text;
    setCollectedRewards(host, rewards);
}
/**
 * 多任务站点：探测阶段可能已经领到/读到多个子任务奖励，领取阶段的单条结果
 * 不能把它们覆盖掉。把当天累计的奖励补进结果消息（按文本去重）。
 * 只作用于 claimed/already，不影响失败/待领状态。
 */
function withCollectedRewards(host, result) {
    if (!result || !['claimed', 'already'].includes(result.status)) return result;
    let texts;
    try { texts = Object.values(getCollectedRewards(host)); }
    catch (e) { return result; }
    const unique = [];
    for (const t of texts) {
        const s = String(t || '').trim();
        if (s && !unique.includes(s)) unique.push(s);
    }
    if (!unique.length) return result;
    const msg = String(result.message || '').trim();
    const extra = unique.filter(t => !msg.includes(t));
    if (!extra.length) return result;
    return { ...result, message: [msg, ...extra].filter(Boolean).join('，') };
}

const keyFor = (host, suffix) => STATUS_PREFIX + host + (suffix ? '_' + suffix : '');
function setSiteStatus(host, status, suffix) {
    // 当日已领的终态不被后续 stale worker 覆盖（常见于重试标签/多标签返回旧结果）：
    // 只有「当日 already/claimed」才保护；跨日、手动重试（清过状态）不受影响。
    // available/pending/claiming 是过程态，必须允许覆盖，否则领取流程无法推进。
    // 2026-12-22：补 inactive/empty。实测（torrent.desi 12-22 01:41 已领 5 免费令，
    // 02:13 重扫列表页误判 inactive 把已领覆盖成「活动已全部过期」）；当日已领是
    // 已入账的事实，列表页误判/活动翻页不该回退它。
    const prevRaw = GM_getValue(keyFor(host, suffix), null);
    const DONE_GUARD = ['already', 'claimed'];
    const STALE_OVERWRITE = ['failed', 'skip', 'timeout', 'auth', 'pending', 'claiming', 'inactive', 'empty'];
    let finalStatus = status;
    // 2026-12-27：年度圣诞季终后，历史 handler 的 `!InSeason() → notopen`（UI「⏰ 未到时间」）
    // 和 `skip：当前非 12 月活动期` 统一收敛为季终休眠 skip，不再算待办/重试。
    // 多任务站点（常年转盘/签到与圣诞日历并存）忽略日历季终结果，避免冲掉主状态。
    if (annualXmasEnded(host) && (
        (status.status === 'notopen') ||
        (status.status === 'skip' && /当前非 12 月活动期/.test(String(status.message || '')))
    )) {
        if (!suffix && XMAS_ENDED_KEEP_MAIN.has(host)) {
            log(`[Status] ${host} 圣诞日历季终，忽略覆盖每日任务主状态`);
            return;
        }
        finalStatus = { status: 'skip', message: XMAS_ENDED_MSG };
    }
    // DONE_GUARD 放在状态归一之后，确保归一出的 skip 也不会覆盖当日已领事实
    if (prevRaw && prevRaw.ts && DONE_GUARD.includes(prevRaw.status)
        && Date.now() - prevRaw.ts < DAY && STALE_OVERWRITE.includes(finalStatus.status)) {
        log(`[Status] ${host}${suffix ? '/' + suffix : ''} 保留已领状态（忽略过期 ${finalStatus.status} 覆盖）`);
        return;
    }
    // 优化：针对多任务站点剥离状态
    if (MULTI_TASK_SITES.has(host) && !suffix) {
        const isSubTask = location.pathname === '/attendance' || location.pathname === '/spin-wheel' || location.pathname === '/spin' || location.pathname.includes('/holidays/christmas');
        const subKey = keyFor(host, 'sub');
        let sub = GM_getValue(subKey, {});
        if (isSubTask) {
            const subType = location.pathname.includes('attendance') ? 'attendance'
                : (location.pathname.includes('/holidays/christmas') ? 'xmas' : 'spin');
            sub[subType] = status.status;
            GM_setValue(subKey, sub);
        }
        finalStatus = { ...status, sub };
    }

    const skey = keyFor(host, suffix);
    const prev = GM_getValue(skey, null);
    GM_setValue(skey, {
        status: finalStatus.status, message: finalStatus.message || '', code: finalStatus.code || '',
        detail: finalStatus.detail || '', ts: Date.now(), url: location.href, sub: finalStatus.sub,
    });
    if (!prev || prev.status !== finalStatus.status || (prev.message || '') !== (finalStatus.message || '')) {
        log(`[Status] ${host}${suffix ? '/' + suffix : ''} → ${finalStatus.status}${finalStatus.message ? '：' + finalStatus.message : ''}`);
    }
    // 2026-12-29：auth 横切复核——78 处 handler 的单次响应判定（403/302→login/登录特征）
    // 可能是 WAF/CDN 临时拦截，并非会话过期（homiehelpdesk.net 12-29 实例）。
    // 写入 auth 后异步复核同源首页；确认会话有效 → 自动改写 failed（可自动重试）。
    if (finalStatus.status === 'auth') scheduleAuthVerify(host, suffix);

    if (suffix) return;
    if (['claimed', 'already', 'available', 'notopen', 'maintenance', 'ssl'].includes(status.status)) {
        resetFailure(host);
        if (getAutoDemoted().includes(host)) removeFromDemoted(host);
        if (KNOWN_INACTIVE[host]) promoteSite(host);
        return;
    }
    if (FAIL_STATUSES.includes(status.status)) {
        if (MULTI_TASK_SITES.has(host)) return;
        if (KNOWN_INACTIVE[host] || getAutoDemoted().includes(host)) return;
        const n = incrementFailure(host);
        if (n >= AUTO_SCAN_CFG.failureThreshold) addToDemoted(host, `连续 ${n} 次失败：${status.message || status.status}`);
    }
}
function getSiteStatus(host, suffix) {
    const s = GM_getValue(keyFor(host, suffix), null);
    if (!s || !s.ts || !s.status) return { status: 'pending', message: '' };
    return s;
}

// ---- 2026-12-29：auth 横切复核层 ----
// 各 handler 单次响应判 auth（401/403/302→login/登录页特征）可能是 WAF/CDN 临时拦截。
// 统一在写入后复核同源首页：200 且无登录特征 = 会话仍在 → 自动降级为 failed（可重试）。
// 每站 5 分钟最多复核一次；复核确认过期则保持 auth（真过期场景与旧行为一致）。
const AUTH_VERIFY_PREFIX = 'pt_auth_verify_v1_';
const AUTH_VERIFY_TTL = 5 * MIN;
async function authSessionAlive(host) {
    try {
        const res = await robustFetch(`https://${host}/`, {
            credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': `https://${host}/`,
            },
            timeout: 8000,
        }, 0, 1);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return false;
        if (!res.ok) return false;
        const html = await res.text();
        if (looksLikeCloudflareChallenge(html)) return true; // 盾页不代表会话过期
        return !looksLikeLoginHtml(html);
    } catch (e) { return false; }
}
function demoteFalseAuth(host, suffix) {
    const k = keyFor(host, suffix);
    const cur = GM_getValue(k, null);
    if (!cur || cur.status !== 'auth') return;
    GM_setValue(k, {
        status: 'failed', code: 'WAF_BLOCK',
        message: '临时拦截（WAF/CDN），会话复核有效，稍后自动重试',
        detail: '', ts: Date.now(), url: cur.url || '', sub: cur.sub,
    });
    log(`[Auth] ${host}${suffix ? '/' + suffix : ''} 复核会话有效 → auth 降级为 failed（临时拦截）`);
    try { refreshUI(); } catch (e) {}
}
function scheduleAuthVerify(host, suffix) {
    const rec = GM_getValue(AUTH_VERIFY_PREFIX + host, null);
    if (rec && Date.now() - (rec.ts || 0) < AUTH_VERIFY_TTL) {
        if (rec.alive) demoteFalseAuth(host, suffix); // 刚复核过会话有效：直接降级，不发请求
        return; // 刚复核过且过期：真 auth，不再动作
    }
    Promise.resolve(authSessionAlive(host)).then(alive => {
        GM_setValue(AUTH_VERIFY_PREFIX + host, { ts: Date.now(), alive });
        log(`[Auth] ${host} auth 复核：${alive ? '会话有效 → 降级为临时拦截' : '确认会话过期'}`);
        if (alive) demoteFalseAuth(host, suffix);
    }).catch(() => {});
}
const setPumpkinStatus = (status, message) => setSiteStatus(HOST, { status, message }, 'pumpkin');
const getPumpkinStatus = () => getSiteStatus(HOST, 'pumpkin');

const YUSCENE_WHEEL_OK = ['claimed', 'already', 'empty'];
const yusceneWheelDone = () => { const st = getSiteStatus('yu-scene.net'); return YUSCENE_WHEEL_OK.includes(st.status) && !!st.ts && Date.now() - st.ts < DAY; };

const getFailureCount = host => { const n = GM_getValue(FAILURE_KEY_PREFIX + host, 0); return typeof n === 'number' ? n : 0; };
const incrementFailure = host => { const n = getFailureCount(host) + 1; GM_setValue(FAILURE_KEY_PREFIX + host, n); return n; };
const resetFailure = host => GM_setValue(FAILURE_KEY_PREFIX + host, 0);

const getAutoDemoted = () => { const a = GM_getValue(DEMOTED_KEY, []); return Array.isArray(a) ? a : []; };
const setAutoDemoted = a => GM_setValue(DEMOTED_KEY, a);
function addToDemoted(host, reason) {
    const a = getAutoDemoted();
    if (!a.includes(host)) { a.push(host); setAutoDemoted(a); }
    GM_setValue(DEMOTE_REASON_KEY + host, reason);
}
function removeFromDemoted(host) {
    const a = getAutoDemoted();
    const n = a.filter(h => h !== host);
    if (n.length !== a.length) setAutoDemoted(n);
    GM_deleteValue(DEMOTE_REASON_KEY + host);
}
const getDemoteReason = host => GM_getValue(DEMOTE_REASON_KEY + host, '连续失败已自动降级');

const getPromoted = () => { const a = GM_getValue(PROMOTED_KEY, []); return Array.isArray(a) ? a : []; };
const setPromoted = a => GM_setValue(PROMOTED_KEY, a);
function promoteSite(host) {
    if (!KNOWN_INACTIVE[host]) return;
    const a = getPromoted();
    if (!a.includes(host)) { a.push(host); setPromoted(a); }
}
const demoteSite = host => setPromoted(getPromoted().filter(h => h !== host));

/** 维护暂停且尚未到期的站点 */
const getPausedSites = () => Object.keys(SITE_PAUSED).filter(h => (SITE_PAUSED[h].until || 0) > Date.now());
// 2026-12-25：hard 硬暂停（0dayfiles.net / hd-united.vn）——完全退出自动扫描与专属定时器，
// 不占探测预算；用户通知恢复后从 pt-config.js 删除条目即可。手动单站「重试」不受影响。
const isHardPaused = h => !!SITE_PAUSED[h] && SITE_PAUSED[h].hard === true && (SITE_PAUSED[h].until || 0) > Date.now();
/** 旧域名下线后清掉它的状态/失败计数/降级记录，避免面板里留幽灵条目（只跑一次） */
function migrateRenamedSites() {
    // v11.0.6：清理已并入 infinityhd.net 的 torrenthaven.org 遗留状态，避免面板里继续出现
    const flag = 'pt_migrate_v1106';
    if (GM_getValue(flag, false) === true) return;
    for (const oldH of Object.keys(SITE_OVERRIDES)) {
        if (SITE_OVERRIDES[oldH] !== null) continue;
        GM_deleteValue(keyFor(oldH));
        GM_deleteValue(FAILURE_KEY_PREFIX + oldH);
        GM_deleteValue(EVENT_PATH_CACHE_PREFIX + oldH);
        clearPendingEvents(oldH);
        removeFromDemoted(oldH);
        log(`[Migrate] 旧域名 ${oldH} 的本地记录已清理`);
    }
    GM_setValue(flag, true);
}

/** 维护恢复的站点：清掉暂停期间留下的状态/失败计数/降级记录，让下一次扫描立刻重新探测 */
function migrateTorrentMastersDomain() {
    // 2026-12-12：torrentmasters.org 关停（/advent/ 实测 503），圣诞日历迁至 torrentmasters.pro。
    // 清掉旧域名遗留的本地状态，避免新域名被旧「已领 / auth / 失败计数」记录挡住。
    const flag = 'pt_migrate_tm_pro_v1';
    if (GM_getValue(flag, false) === true) return;
    GM_deleteValue(keyFor(TM_OLD_HOST));
    GM_deleteValue(FAILURE_KEY_PREFIX + TM_OLD_HOST);
    GM_deleteValue(EVENT_PATH_CACHE_PREFIX + TM_OLD_HOST);
    clearPendingEvents(TM_OLD_HOST);
    removeFromDemoted(TM_OLD_HOST);
    log(`[Migrate] ${TM_OLD_HOST} 已迁移到 ${TM_HOST}，清理旧域名状态`);
    GM_setValue(flag, true);
}

/** bithorlo 域名二迁：zcore.hu（更早为 bithorlo.site）→ bithorlo.hu（2026-12-19 两站合并）。
 *  清旧域按 host 的状态；pt_bho_advent_* 领取键与域名无关，保留复用。 */
function migrateBhoDomain() {
    const flag = 'pt_migrate_bho_hu_v1';
    if (GM_getValue(flag, false) === true) return;
    [BHO_OLD_HOST, 'zcore.hu'].forEach(oldHost => {
        GM_deleteValue(keyFor(oldHost));
        GM_deleteValue(FAILURE_KEY_PREFIX + oldHost);
        GM_deleteValue(EVENT_PATH_CACHE_PREFIX + oldHost);
        clearPendingEvents(oldHost);
        removeFromDemoted(oldHost);
        log(`[Migrate] ${oldHost} 已迁移到 ${BHO_HOST}，清理旧域名状态`);
    });
    GM_setValue(flag, true);
}

/** 2026-12-15：torrent.desi 纳入多任务保护后，清掉此前 /events 无活动累积的失败计数与自动降级 */
function migrateTdsNoEventDemote() {
    const flag = 'pt_migrate_tds_noevent_v1';
    if (GM_getValue(flag, false) === true) return;
    GM_deleteValue(FAILURE_KEY_PREFIX + TDS_HOST);
    removeFromDemoted(TDS_HOST);
    log(`[Migrate] ${TDS_HOST} 清除 /events 无活动累积的失败计数与降级记录`);
    GM_setValue(flag, true);
}

function migrateResumedSites() {
    // v11.0.8：oldtoons.world 已恢复，清除维护暂停期间的旧状态（否则 12 小时内会被当作已探测跳过）
    const flag = 'pt_migrate_v1108';
    if (GM_getValue(flag, false) === true) return;
    for (const host of ['oldtoons.world']) {
        GM_deleteValue(keyFor(host));
        GM_deleteValue(FAILURE_KEY_PREFIX + host);
        GM_deleteValue(EVENT_PATH_CACHE_PREFIX + host);
        clearPendingEvents(host);
        removeFromDemoted(host);
        log(`[Migrate] ${host} 已恢复，清除暂停期间状态`);
    }
    // 让下次打开面板立即重新扫描（否则会被 1 小时自动扫描间隔挡住，恢复的站点要等很久才被探测）
    GM_setValue(AUTO_SCAN_TIME_KEY, 0);
    GM_setValue(flag, true);
}

function migrateAuthDetection() {
    // v11.0.10：这几个站点此前可能被误判为 inactive/timeout 并累积失败计数，
    // 升级后清一次状态，让新的登录页识别逻辑立刻重新探测。
    const flag = 'pt_migrate_v11010';
    if (GM_getValue(flag, false) === true) return;
    for (const host of ['turkseed.com', 'podzemlje.net', 'tracker.vietmediaf.store']) {
        GM_deleteValue(keyFor(host));
        GM_deleteValue(FAILURE_KEY_PREFIX + host);
        GM_deleteValue(EVENT_PATH_CACHE_PREFIX + host);
        GM_deleteValue(HOST_BUSY_KEY + host);
        clearPendingEvents(host);
        removeFromDemoted(host);
        log(`[Migrate] ${host} 状态已清除，按新登录检测逻辑重探`);
    }
    GM_setValue(AUTO_SCAN_TIME_KEY, 0);
    GM_setValue(flag, true);
}

function siteSets() {
    const promoted = getPromoted(), demoted = getAutoDemoted(), paused = getPausedSites();
    const active = { ...SITES };
    for (const h of demoted) delete active[h];
    for (const h of paused) delete active[h];
    for (const h of promoted) if (KNOWN_INACTIVE[h]) active[h] = KNOWN_INACTIVE[h];
    const inactive = {};
    for (const h of Object.keys(KNOWN_INACTIVE)) if (!promoted.includes(h)) inactive[h] = KNOWN_INACTIVE[h];
    for (const h of demoted) inactive[h] = { reason: getDemoteReason(h), autoDemoted: true };
    for (const h of paused) inactive[h] = { reason: SITE_PAUSED[h].reason, paused: true };
    const scan = new Set([
        // 2026-12-14：自动降级站排到队首。旧版把它们放队尾，阶段 1 全局预算一到就被
        // 整批跳过（日志 43/77 后全补「未探测」），降级站永远没机会被重新探测、自动恢复。
        ...demoted,
        // 「立即扫描全部」覆盖 inactive：paused 站点也纳入，交给 probeRemoteSite 真发请求判断，
        // 不再因暂停标记直接跳过（例如故障恢复后能被重新发现）。
        // 例外：hard 硬暂停站完全不扫（2026-12-25，用户通知恢复制）。
        ...Object.keys(SITES).filter(h => !demoted.includes(h) && !isHardPaused(h)),
        ...Object.keys(KNOWN_INACTIVE).filter(h => !promoted.includes(h) && !isHardPaused(h)),
    ]);
    return { promoted, demoted, active, inactive, scan };
}
const getActiveSites = () => siteSets().active;
const getInactiveOnly = () => siteSets().inactive;

// ============================================================
// 统一决策入口（窄 P1）：把原先散落在 makeHasTask / needsRecheck / 三个手写
// hasXxxTask 里的「现在要不要领」判断收敛到一处，任何冷却规则只在这里改一次。
// 返回 claim（可领）/ defer（冷却中，稍后可重试）/ skip（活动未开/今日已完成）。
// opts:
//   sub                 状态后缀（多任务站点）
//   season () => bool   活动季，false → skip
//   done   () => bool   今日已完成，true → skip
//   cooling() => bool   handler 自有短冷却，true → defer
//   ttlStatuses         显式终态抑制集合（task 模式）；不传则不抑制终态
//   ttlMs / failCooldownMs / timeoutCooldownMs  各冷却窗口，均有默认值
//   noFailGuard         true 时跳过整层状态判断（handler 自己全权管理）
//   statePolicy         'task' 时不套用 needsRecheck 的默认终态集合
// 注：timeout 冷却原先只有 needsRecheck 检查，makeHasTask 系列缺失，导致超时
//     站点下一轮立刻又被选中；统一后两类任务共用，修复「反复超时」。
// ============================================================
const DECISION_DONE_STATES = ['claimed', 'already', 'inactive', 'notopen', 'maintenance', 'auth', 'ssl'];
function decideSiteAction(host, opts = {}) {
    // 2026-12-27：年度圣诞季终后，纯日历站不再算待领/需复查（多任务站保留常年任务）
    if (ANNUAL_XMAS_ENDS[host] && !XMAS_ENDED_KEEP_MAIN.has(host) && annualXmasEnded(host)) return 'skip';
    if (opts.season && !opts.season()) return 'skip';
    if (opts.done && opts.done()) return 'skip';
    if (opts.cooling && opts.cooling()) return 'defer';
    if (opts.noFailGuard) return 'claim';

    const st = getSiteStatus(host, opts.sub);
    if (!st || !st.ts || !st.status) return 'claim';

    const age = Date.now() - st.ts;
    if (st.status === 'failed' && age < (opts.failCooldownMs ?? FAILED_COOLDOWN)) return 'defer';
    if (st.status === 'timeout' && age < (opts.timeoutCooldownMs ?? TIMEOUT_COOLDOWN)) return 'defer';
    const ttlStates = opts.ttlStatuses || (opts.statePolicy === 'task' ? null : DECISION_DONE_STATES);
    if (ttlStates && ttlStates.includes(st.status) && age < (opts.ttlMs ?? TTL_RECHECK)) return 'skip';
    return 'claim';
}
function needsRecheck(host) {
    return decideSiteAction(host) === 'claim';
}

const cacheKeyFor = host => EVENT_PATH_CACHE_PREFIX + host;
const PATH_SOURCES = ['remote-hint', 'local-hint', 'probe-unclaimed', 'probe-claimed', 'config', 'local'];
function getCachedEventPath(host) {
    const c = GM_getValue(cacheKeyFor(host), null);
    if (!c || !c.path || !c.ts) return null;
    if (Date.now() - c.ts >= TTL_EVENT_PATH) return null;
    if (!PATH_SOURCES.includes(c.source)) return null;
    return c.path;
}
const setCachedEventPath = (host, path, source = 'unknown') => GM_setValue(cacheKeyFor(host), { path, source, ts: Date.now() });
const clearCachedEventPath = host => GM_deleteValue(cacheKeyFor(host));

// 每个页面一个 owner 标识：只释放自己拿到的锁，避免页面刷新/多标签互相删锁
const LOCK_OWNER = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
let taskHeartbeatTimer = null;
function isTaskLeaseExpired(l) {
    if (!l || !l.ts) return true;
    const last = typeof l.hb === 'number' ? l.hb : l.ts;
    if (!last) return true; // beforeunload 把 hb 置 0，让接管立即生效
    return Date.now() - last > (l.ttl || TASK_LOCK_TTL);
}
function startTaskHeartbeat() {
    if (taskHeartbeatTimer) clearInterval(taskHeartbeatTimer);
    taskHeartbeatTimer = setInterval(() => {
        const cur = GM_getValue(TASK_LOCK_KEY, null);
        if (!cur || cur.owner !== LOCK_OWNER) {
            clearInterval(taskHeartbeatTimer); taskHeartbeatTimer = null; return;
        }
        GM_setValue(TASK_LOCK_KEY, { ...cur, hb: Date.now(), orphan: false });
    }, TASK_HEARTBEAT_MS);
}
function tryAcquireTaskLock(type) {
    const existing = GM_getValue(TASK_LOCK_KEY, null);
    if (existing && existing.ts && !isTaskLeaseExpired(existing)) {
        log(`[TaskLock] 已有任务运行中（${existing.type || '?'}，${Math.round((Date.now() - (existing.hb || existing.ts)) / 1000)}s 前心跳），跳过本次 ${type}`);
        return false;
    }
    const runId = LOCK_OWNER + '_' + Date.now().toString(36);
    GM_setValue(TASK_LOCK_KEY, {
        type, ts: Date.now(), hb: Date.now(), ttl: TASK_LOCK_TTL,
        owner: LOCK_OWNER, runId, orphan: false,
    });
    startTaskHeartbeat();
    return true;
}
function releaseTaskLock() {
    if (taskHeartbeatTimer) { clearInterval(taskHeartbeatTimer); taskHeartbeatTimer = null; }
    const cur = GM_getValue(TASK_LOCK_KEY, null);
    if (!cur) return;
    if (cur.owner && cur.owner !== LOCK_OWNER) return; // 不是自己的锁，别删
    GM_deleteValue(TASK_LOCK_KEY);
}
function isTaskLocked() {
    const existing = GM_getValue(TASK_LOCK_KEY, null);
    if (!existing || !existing.ts) return false;
    if (isTaskLeaseExpired(existing)) { GM_deleteValue(TASK_LOCK_KEY); return false; }
    return true;
}

// ---- 扫描进度落盘与「僵尸扫描」自愈（2026-12-29）----
// 故障现象（12-29 实测）：每日流水线在标签页里跑阶段 1 并发探测，若执行标签页被
// Chrome 冻结/丢弃/关闭，标签页 JS 会整体停摆——全局超时定时器不再触发、worker 的
// await 永不 resolve，表现为「面板一直卡在扫描中」且日志完全静默
// （02:22:43 打印「阶段 1：并发探测 64 个站点」后 13 分钟零日志，连 205s 的
// 「全局超时」都没打；同规模 12-28 实测 205s 正常退出）。
// 对策：阶段 1 每完成一站就把进度落盘（同时充当心跳）；任何标签页发起扫描前检查
// 进度戳，超过 ZOMBIE_SCAN_TTL 无进展即判定上次扫描被中断，清理残留任务锁、
// 放开当日流水线占位，并把未探测站点优先重排 —— 断点续跑，而不是整轮作废。
const ZOMBIE_SCAN_TTL = 6 * MIN;
function readScanProgress() {
    const p = GM_getValue(SCAN_PROGRESS_KEY, null);
    return p && p.ts ? p : null;
}
function writeScanProgress(stage, done, total, remaining) {
    try {
        GM_setValue(SCAN_PROGRESS_KEY, {
            stage,
            done: done || 0,
            total: total || 0,
            remaining: Array.isArray(remaining) ? remaining : [],
            ts: Date.now(),
            owner: LOCK_OWNER,
        });
    } catch (e) { /* 进度落盘失败不影响主流程 */ }
}
/** 判定上次扫描是否被中断（执行标签页消失）：返回 { idle, remaining } 或 null */
function detectZombieScan() {
    const p = readScanProgress();
    if (!p) return null;
    if (p.stage === 'done') return null;
    const idle = Date.now() - (p.ts || 0);
    if (idle < ZOMBIE_SCAN_TTL) return null;
    return { idle, remaining: (p.remaining || []).filter(h => SITES[h]) };
}
/** 清理被中断扫描留下的锁与当日流水线占位，返回待续跑站点列表 */
function recoverZombieScan() {
    const z = detectZombieScan();
    if (!z) return null;
    const lock = GM_getValue(TASK_LOCK_KEY, null);
    if (lock && lock.ts && Date.now() - (lock.hb || lock.ts) > TASK_LOCK_TTL) GM_deleteValue(TASK_LOCK_KEY);
    GM_deleteValue(DAILY_PIPELINE_DATE_KEY);
    log(`[Scan] 检测到上次扫描被中断（执行标签页被关闭/冻结，已 ${Math.round(z.idle / 1000)}s 无进展），清理残留锁并续跑剩余 ${z.remaining.length} 站`);
    writeScanProgress('recovered', 0, z.remaining.length, z.remaining);
    return z.remaining;
}
/**
 * 僵尸扫描自愈（由后台 1 分钟轮询驱动）：
 * 执行标签页被浏览器冻结/丢弃后，阶段 1 会静默挂死、任务锁残留、当日流水线占位键
 * 把这一轮锁死。这里在任意存活标签页上检测到僵尸后清锁清占位，
 * 若本页可见则直接重跑当日流水线（阶段 1 会优先续跑未探测站点）。
 */
function checkZombieScanRecovery() {
    const z = detectZombieScan();
    if (!z) return;
    const lock = GM_getValue(TASK_LOCK_KEY, null);
    if (lock && lock.ts && Date.now() - (lock.hb || lock.ts) > TASK_LOCK_TTL) GM_deleteValue(TASK_LOCK_KEY);
    GM_deleteValue(DAILY_PIPELINE_DATE_KEY);
    writeScanProgress('recovered', 0, z.remaining.length, z.remaining);
    log(`[Scan] 僵尸扫描自愈：上次扫描已 ${Math.round(z.idle / 1000)}s 无进展（执行标签页已消失），清理残留锁，剩余 ${z.remaining.length} 站待续跑`);
    try { showToast(`♻️ 上次扫描被中断（${Math.round(z.idle / 1000)}s 无进展），已清理残留锁并续跑 ${z.remaining.length} 站`); } catch (e) {}
    if (document.visibilityState === 'visible') {
        setTimeout(() => { try { scheduleDailyPipeline(); } catch (e) {} }, 1500);
    }
}

// 调度租约：同一时刻只允许一个标签页启动全局定时器/扫描/流水线。
// 租约过期（失焦、关闭标签）后其他标签页才可接管；手动领取当前站点不受影响。
function isSchedulerLeaseExpired(l) {
    if (!l || !l.ts) return true;
    const last = typeof l.hb === 'number' ? l.hb : l.ts;
    return Date.now() - last > (l.ttl || SCHED_LOCK_TTL);
}
function tryAcquireScheduler() {
    const cur = GM_getValue(SCHED_LOCK_KEY, null);
    if (cur && cur.ts && !isSchedulerLeaseExpired(cur)) return false;
    GM_setValue(SCHED_LOCK_KEY, { ts: Date.now(), hb: Date.now(), ttl: SCHED_LOCK_TTL, owner: LOCK_OWNER });
    return true;
}
function isSchedulerLeader() {
    const cur = GM_getValue(SCHED_LOCK_KEY, null);
    return !!cur && cur.owner === LOCK_OWNER && !isSchedulerLeaseExpired(cur);
}
function touchScheduler() {
    const cur = GM_getValue(SCHED_LOCK_KEY, null);
    if (!cur || cur.owner !== LOCK_OWNER) return false;
    GM_setValue(SCHED_LOCK_KEY, { ...cur, hb: Date.now() });
    return true;
}
function releaseScheduler() {
    const cur = GM_getValue(SCHED_LOCK_KEY, null);
    if (!cur || (cur.owner && cur.owner !== LOCK_OWNER)) return;
    GM_deleteValue(SCHED_LOCK_KEY);
}

// 单个站点的领取/检测忙碌标记：所有标签页共享（GM_setValue 是全局存储）。
// 之前 cleanupStalePending() 在每个标签页都会把超过 60s 的 pending/claiming
// 改成 timeout，导致 A 标签页正在后台领取时，B 标签页把状态洗掉；
// 这里有活跃忙碌标记时，任何标签页都不做陈旧清理。
const HOST_BUSY_KEY = 'pt_host_busy_v1_', HOST_BUSY_TTL = 6 * MIN;
const markHostBusy = (host, ttl = HOST_BUSY_TTL) =>
    GM_setValue(HOST_BUSY_KEY + host, { ts: Date.now(), ttl, owner: LOCK_OWNER });
const unmarkHostBusy = host => GM_deleteValue(HOST_BUSY_KEY + host);
const isHostBusy = host => {
    const b = GM_getValue(HOST_BUSY_KEY + host, null);
    if (!b || !b.ts) return false;
    if (Date.now() - b.ts > (b.ttl || HOST_BUSY_TTL)) { GM_deleteValue(HOST_BUSY_KEY + host); return false; }
    return true;
};

window.addEventListener('beforeunload', () => {
    // 页面关闭/刷新时不直接 release：把心跳置 0，让其他标签页立刻发现租约失效并可接管。
    const cur = GM_getValue(TASK_LOCK_KEY, null);
    if (cur && cur.owner === LOCK_OWNER) {
        GM_setValue(TASK_LOCK_KEY, { ...cur, hb: 0, orphan: true });
    }
    releaseScheduler();
});

const markAutoTab = () => {
    // 只标记脚本自己用 GM_openInTab 打开的标签（初加载即带领取/检测 hash）。
    // 用户手动打开的页面即使领取过程中被内部跳转加上 hash，也不能标记为自动标签，
    // 否则 closeSelf() 会把用户正在看的页面关掉。
    if (!isScriptOpenedTab()) return;
    try { sessionStorage.setItem(AUTO_TAB_SESSION_KEY, JSON.stringify({ ts: Date.now(), from: location.hash || 'unknown' })); } catch (e) {}
};
function isAutoOpenedTab() {
    try {
        const raw = sessionStorage.getItem(AUTO_TAB_SESSION_KEY);
        if (!raw) return false;
        if (raw === '1') { sessionStorage.removeItem(AUTO_TAB_SESSION_KEY); return false; }
        const d = JSON.parse(raw);
        if (!d || typeof d.ts !== 'number') return false;
        if (Date.now() - d.ts > AUTO_TAB_TTL) { sessionStorage.removeItem(AUTO_TAB_SESSION_KEY); return false; }
        return true;
    } catch (e) { return false; }
}
function closeSelf() {
    const auto = isAutoOpenedTab();
    log(`[CloseSelf] host=${HOST} autoOpenedTab=${auto}`);
    if (!auto) return;
    try { flushLog(); } catch (e) {}
    if (GM_getValue(DEBUG_KEEP_TAB_KEY, false)) return;
    setTimeout(() => {
        try {
            if (window._pt_current_tab && typeof window._pt_current_tab.close === 'function') {
                window._pt_current_tab.close();
                window._pt_current_tab = null;
                return;
            }
            // 尝试通过 opener 关闭
            if (window.opener && !window.opener.closed) {
                try { window.opener.postMessage({ type: 'pt-close-tab', host: HOST }, '*'); } catch (e) {}
            }
            // 尝试直接关闭
            window.close();
            // 兜底：若 1 秒后页面仍未关闭（说明浏览器拒绝了），在页面右上角显示关闭提示
            setTimeout(() => {
                if (document.body && !document.getElementById('pt-close-tip')) {
                    const tip = document.createElement('div');
                    tip.id = 'pt-close-tip';
                    tip.style.cssText = 'position:fixed;top:20px;right:20px;z-index:999999;background:#2a2a2a;color:#ffb266;padding:12px 20px;border-radius:8px;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,0.6);cursor:pointer;border:1px solid #ffb266;';
                    tip.textContent = '✅ 任务已完成，点击此处关闭页面';
                    tip.onclick = () => { try { window.close(); } catch(e) {} tip.remove(); };
                    document.body.appendChild(tip);
                }
            }, 1000);
        } catch (e) {}
    }, 2000);
}

window.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'pt-close-tab' || !e.data.host) return;
    const host = e.data.host;
    // 匹配 host 及带 hash 后缀的 tabKey（例如 'yu-scene.net#pumpkin'）
    const keysToClose = Object.keys(tabRegistry).filter(k => k === host || k.startsWith(host + '#'));
    for (const key of keysToClose) {
        const tab = tabRegistry[key];
        if (tab && typeof tab.close === 'function') {
            try { tab.close(); delete tabRegistry[key]; log(`[TabRegistry] 已关闭 ${key}`); } catch (err) {}
        }
    }
});

const MONTH_ABBR = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH_CN = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
const MONTH_INDEX = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };

/**
 * 站点"今天"的候选日期。
 * 58 个站点里只有 32 个配了时区，其余回退 UTC+8；对欧美站点，在 UTC+8 的凌晨
 * 会比站点本地日期早一天，导致"今日活动"被判成已过期。这里对没配时区的站点
 * 同时接受 UTC+8 与 UTC 两个日期（两者最多差一天）。
 */
function siteTodayCandidates(host = HOST) {
    const t = getSiteToday(host);
    // 2026-12-22：配时区的站同样做跨日兜底。站点本地午夜与 UTC/UTC+8 日界不一致时
    // （如 torrent.desi Asia/Kolkata 比北京慢 2.5h，北京 00:00–05:30 间站点"今天"
    // 还是北京的前一天；部分站服务端活动日按 UTC 翻页），只认单一日期会在日界
    // 附近的窗口漏探。主候选仍按站点时区，兜底补 UTC 与 UTC+8，命中顺序即优先级。
    const out = [t];
    const utc = new Date().toISOString().slice(0, 10);
    const cn = new Date(Date.now() + 8 * HOUR).toISOString().slice(0, 10);
    if (SITE_TIMEZONE[host]) {
        for (const d of [utc, cn]) if (!out.includes(d)) out.push(d);
        return out;
    }
    return utc === t ? [t] : [t, utc];
}

function findTodayArticle(root = document, host = HOST) {
    // 2026-12-22：多候选日期改为「按候选优先级逐个匹配」。此前把所有候选日期的
    // 标题混进一个 Set 后按 DOM 顺序取第一个命中——日界附近（站点时区日期与
    // UTC/UTC+8 兜底日期不同）若页面同时存在两扇门，可能选中错误日期的门，
    // 把「今天已领」误报成「明天未开放」或反之。现在主候选（站点时区）优先，
    // 主候选没命中才尝试兜底日期，保证配时区站的行为与单一日期时完全一致。
    const labelsFor = date => {
        const [, m, d] = date.split('-').map(Number);
        return new Set([
            `${MONTH_ABBR[m - 1]} ${d}`,
            `${d} ${MONTH_CN[m - 1]}`,
            // 中文界面标题（nordicq 等把日期也本地化）：12月5日 / 12月5 / 十二月5日 / 十二月 5日
            `${m}月${d}日`,
            `${m}月${d}`,
            `${MONTH_CN[m - 1]}${d}日`,
            `${MONTH_CN[m - 1]} ${d}日`,
            `${MONTH_CN[m - 1]}${d}`,
            `${MONTH_CN[m - 1]} ${d}`,
        ]);
    };
    for (const date of siteTodayCandidates(host)) {
        const labels = labelsFor(date);
        for (const art of root.querySelectorAll('article.events__prize')) {
            const h = art.querySelector('.events__prize-heading');
            if (!h) continue;
            if (labels.has(h.textContent.trim())) return art;
        }
    }
    const unclaimed = root.querySelector(SEL_UNCLAIMED);
    if (unclaimed) return unclaimed.closest('article') || unclaimed.closest('.panelV2') || unclaimed.closest('form')?.parentElement || unclaimed.parentElement;
    // nordicq 等站把 Dec1..今天 全部标 --today-claimed（非标准），要取「日号最大」的那扇门。
    // 不能只取 DOM 里的第一个或最后一个：部分站的门在 DOM 中乱序（如 04,06,02,07,03,05），
    // 取第一个会错位到 Dec 1（12/5 误读成 12/1 的 5 Freeleech Tokens），取最后一个也会错位。
    // 能从标题解析出日号时按日号最大取；都解析不出时保持原「取最后一个」兜底。
    // 2026-12-11：兜底取「日号最大」的 claimed 门时必须校验月份。
    // podzemlje.net/events/1 是历史活动页，10月31日的门仍标 claimed；旧逻辑只比日号，
    // 把「31」当成今天（12月11日）已领，实际当天根本没活动。月份不符的门一律不采信。
    const todayMonths = new Set([...siteTodayCandidates(host)].map(d => Number(d.split('-')[1])));
    const monthOfHeading = t => {
        const en = String(t || '').match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/i);
        if (en) return MONTH_ABBR.indexOf(en[1].slice(0, 3).replace(/^./, c => c.toUpperCase())) + 1 || 0;
        const cjk = String(t || '').match(/(一|二|三|四|五|六|七|八|九|十|十一|十二)月/);
        if (cjk) return MONTH_CN.indexOf(cjk[1]) + 1 || 0;
        const num = String(t || '').match(/(\d{1,2})\s*月/);
        return num ? Number(num[1]) : 0;
    };
    const headingDay = h => {
        const t = String((h && h.textContent) || '').trim();
        const en = t.match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})/i);
        if (en) return Number(en[1]);
        const cjk = t.match(/月\s*(\d{1,2})\s*日?\s*$/);   // 12月7日 / 十二月7日
        if (cjk) return Number(cjk[1]);
        const tail = t.match(/(?:^|\s)(\d{1,2})\s*日?\s*$/); // 纯 "7" / "7日"
        return tail ? Number(tail[1]) : 0;
    };
    const claimedAll = [...root.querySelectorAll(SEL_CLAIMED)];
    let claimed = null;
    let claimedDay = 0;
    let sawParsedDay = false;
    for (const el of claimedAll) {
        const art = el.closest('article') || el.closest('.panelV2') || el.parentElement;
        const headingText = art && art.querySelector('.events__prize-heading');
        const d = headingDay(headingText);
        if (!d) continue;
        sawParsedDay = true;
        // heading 明确带月份且与今天不符 → 是历史门，跳过（防止 10月31日被当今日）
        const hm = monthOfHeading(headingText && headingText.textContent);
        if (hm && !todayMonths.has(hm)) continue;
        if (d >= claimedDay) { claimed = el; claimedDay = d; }
    }
    // 2026-12-14：只有当所有门都解析不出日号（老站标题非日期格式）时才兜底取最后一个。
    // 能解析日号但月份全不符（podzemlje /events/1 的 10 月历史门）绝不兜底，
    // 否则最后一项 10月31日又会被当成「今日已领 2148 魔力」。
    if (!claimed && !sawParsedDay) claimed = claimedAll[claimedAll.length - 1] || null;
    if (claimed) return claimed.closest('article') || claimed.closest('.panelV2') || claimed.parentElement;
    const claimForm = root.querySelector('form[action*="/claims"]');
    if (claimForm) return claimForm.closest('article') || claimForm.parentElement;
    return null;
}

function articleState(article) {
    if (!article) return 'none';
    const icon = article.querySelector('.events__prize-icon');
    if (!icon) return 'none';
    if (icon.classList.contains('events__prize-icon--today-claimed')) return 'claimed';
    if (icon.classList.contains('events__prize-icon--today-unclaimed')) return 'unclaimed';
    if (icon.classList.contains('events__prize-icon--future')) return 'future';
    return 'none';
}

function messagesOf(article) {
    if (!article) return [];
    return [...article.querySelectorAll('.events__prize-message')]
        .map(m => m.textContent.trim().replace(/\s+/g, ' '))
        .filter(Boolean);
}

function extractRewardText() {
    const art = findTodayArticle(document, HOST);
    if (!art) return '';
    if (articleState(art) !== 'claimed') return '';
    return messagesOf(art).join('，');
}

// ---- RetroToon /attendance.php 每日签到（按 2026-11-30 真实 DOM 适配）----
// 签到按钮：<form method="post"><input type="hidden" name="csrf_token" ...>
//           <input type="submit" name="claim" value="🎁 Claim Daily Reward" class="rt-btn rt-btn--primary"></form>
//   form 无 action → POST 回当前 /attendance.php，成功后**没有** ?claimed=1 参数。
// 未签到：当天格 <td class='att-cal-cell att-cal-cell--today'><b>30</b>🎁</td>，
//         顶部 .rt-banner--warning 含 "Daily Gift Available!"。
// 已签到：当天格变 .att-cal-cell--claimed 且出现 .att-cal-claimed-tag（如 "✓ +104pts"），
//         claim 提交按钮消失。
const RETROTOON_CLAIM_RE = /claim\s*daily\s*reward|daily\s*reward|领取每日奖励|领取奖励|签到|claim/i;
const cleanRetroTag = s => (s || '').replace(/[\u2713\u2714✓✗]/g, '').replace(/\s+/g, ' ').trim().replace(/^\+\s*/, '');

function findRetroToonClaimButton() {
    // 只认真正的提交按钮。<a href="attendance.php">Claim it now!</a> 指向自身，点了只会刷新，绝不能点。
    const cands = [...document.querySelectorAll('input[type="submit"], button[type="submit"], input[name="claim"]')];
    const exact = cands.find(el => el.name === 'claim' && RETROTOON_CLAIM_RE.test(el.value || el.textContent || ''));
    if (exact && !exact.disabled) return exact;
    const byName = cands.find(el => el.name === 'claim');
    return byName && !byName.disabled ? byName : null;
}

// 返回 { ok, reward }；ok=true 表示页面明确显示"今天已签到"
function retroToonTodayClaimed() {
    const dayNum = String(Number(getSiteToday('retrotoon.world').split('-')[2]));
    for (const cell of document.querySelectorAll('.att-cal-cell')) {
        const b = cell.querySelector('b');
        if (!b || b.textContent.trim() !== dayNum) continue;
        const tag = cell.querySelector('.att-cal-claimed-tag');
        if (cell.classList.contains('att-cal-cell--claimed') || tag) {
            return { ok: true, reward: tag ? cleanRetroTag(tag.textContent) : '' };
        }
        return { ok: false, reward: '' };
    }
    // 兜底：找不到今天格时，须 claim 按钮消失 + 无 Gift banner + 明确已领文案才算
    const text = document.body.innerText || '';
    const noClaim = !findRetroToonClaimButton() && !/Daily Gift Available/i.test(text);
    return { ok: noClaim && /已签到|已领取|今日已签|already claimed|claimed today/i.test(text), reward: '' };
}

function extractRetroToonReward() {
    const r = retroToonTodayClaimed();
    if (r.reward) return r.reward;
    const tags = document.querySelectorAll('.att-cal-claimed-tag');
    return tags.length ? cleanRetroTag(tags[tags.length - 1].textContent) : '';
}

// ---- RetroToon /advent.php 圣诞日历（按 2026-12-02 真实 DOM 适配）----
// 门结构：
//   <div class="adv-door adv-door--missed"><div class="adv-num">1</div><div class="adv-sub">missed</div></div>
//   <div class="adv-door adv-door--opened"><div class="adv-num">2</div><div class="adv-icon">🎁</div><div>+10 FL</div></div>
// 日历按 Asia/Shanghai 午夜开门；先领 /attendance.php 每日签到，再进这里领当日礼物。
const RETRO_ADVENT_PATH = '/advent.php';
const retroAdventToday = () => getSiteToday('retrotoon.world');
const retroAdventDay = () => Number(retroAdventToday().split('-')[2]) || 0;
const retroAdventInSeason = () => {
    const p = retroAdventToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 25;
};
const retroAdventDone = () => dayDone(RETRO_ADVENT_LAST_DATE_KEY, 'retrotoon.world', retroAdventToday());
function findRetroAdventDoor(day = retroAdventDay()) {
    const doors = [...document.querySelectorAll('.adv-door')];
    return doors.find(d => {
        const num = d.querySelector('.adv-num');
        return num && Number(num.textContent.trim()) === day;
    }) || document.querySelector('.adv-door--today') || null;
}
function retroAdventState(door) {
    if (!door) return 'none';
    if (door.classList.contains('adv-door--opened')) return 'opened';
    if (door.classList.contains('adv-door--missed')) return 'missed';
    if (door.classList.contains('adv-door--locked')) return 'locked';
    return 'openable';
}
function retroAdventReward(door) {
    if (!door) return '';
    const parts = [...door.querySelectorAll('.adv-sub, .adv-reward, .adv-prize, div')]
        .filter(el => !el.classList.contains('adv-num') && !el.classList.contains('adv-icon'))
        .map(el => (el.textContent || '').replace(/\s+/g, ' ').trim())
        .filter(Boolean);
    const text = parts.join(' ');
    // 2026-12-11：奖励常写成带千分位的「5,000 pts」，旧正则 \d+ 只从逗号后的「000」开始匹配，
    // 结果解析成「000 pts」。先匹配带千分位的完整数值，再退回普通数值。
    const m = text.match(/(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)\s*(FL|GB|TB|pts?|points?|tokens?|积分|金币)/i);
    if (m) return `${m[1]} ${m[2]}`;
    const clean = parts.filter(t => !/^(missed|locked|opened|closed|today)$/i.test(t)
        && !/opened today|next one opens|midnight/i.test(t)).slice(0, 2).join(' ');
    return clean && clean.length <= 40 ? clean : '';
}
const retroAdventBannerConfirms = () => /you\s+opened\s+today'?s\s+door|today'?s\s+door\s+(?:is\s+)?open|door\s+opened/i.test(document.body?.innerText || '');
function findRetroAdventAction(door) {
    if (!door) return null;
    const selectors = [
        'form button[type="submit"], form input[type="submit"], form button',
        'button:not([disabled]), input[type="submit"]:not([disabled])',
        'a[href]',
    ];
    for (const sel of selectors) {
        for (const el of door.querySelectorAll(sel)) {
            if (el.disabled || el.closest('.adv-num')) continue;
            if (el.tagName === 'A') {
                const href = (el.getAttribute('href') || '').trim();
                if (!href || href === '#') continue;
            }
            return el;
        }
    }
    // 有些实现把 onclick / data-day 直接挂在门上
    if (door.hasAttribute('onclick') || door.hasAttribute('data-action')
        || door.hasAttribute('data-day') || door.getAttribute('role') === 'button') return door;
    return null;
}
async function claimOnRetroToonAdvent() {
    const nav = ensurePath(RETRO_ADVENT_PATH, RETRO_ADVENT_PATH, { hash: CLAIM_HASH });
    if (nav) return nav;
    if (!retroAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–25 日）' };

    const today = retroAdventToday(), day = retroAdventDay();
    let pending = '';
    try {
        pending = sessionStorage.getItem(RETRO_ADVENT_PENDING_SESSION) || '';
        sessionStorage.removeItem(RETRO_ADVENT_PENDING_SESSION);
    } catch (e) {}
    await waitFor(() => !!document.querySelector('.adv-door') || retroAdventBannerConfirms() || retroSecurityError(), 12000, 200);

    // 2026-12-12：开门 POST 也可能撞上 CSRF 失效；先清 pending，刷新换 token 重试一次。
    if (retroSecurityError()) {
        try { sessionStorage.removeItem(RETRO_ADVENT_PENDING_SESSION); } catch (e) {}
        if (retroCsrfRetryAllowed('advent')) {
            log('[RetroToon] 日历回执为 Security Error，刷新页面换新 CSRF token 重试一次');
            setSiteStatus('retrotoon.world', { status: 'pending', message: '安全令牌失效，正在刷新重试日历...' });
            location.href = location.origin + RETRO_ADVENT_PATH + CLAIM_HASH;
            return { status: 'navigating', message: '安全令牌失效，刷新重试中...' };
        }
        return retroCsrfRetryResult('advent', '圣诞日历领取');
    }

    const door = findRetroAdventDoor(day);
    const state = retroAdventState(door);
    const reward = retroAdventReward(door);
    if (state === 'opened' || retroAdventBannerConfirms()) {
        markDayDone(RETRO_ADVENT_LAST_DATE_KEY, 'retrotoon.world', today);
        GM_setValue(RETRO_ADVENT_LAST_REWARD_KEY, reward || `第 ${day} 天礼物`);
        bumpRetryFail(RETRO_ADVENT_ATTEMPT_KEY);
        markRetroBothDoneIfComplete(); // 签到 + 日历两项都完成后，24h 内不再重复探测
        return {
            status: pending ? 'claimed' : 'already',
            message: `圣诞日历：${pending ? '已领取' : '今日已领取'} ${reward || `第 ${day} 天礼物`}`,
        };
    }
    if (state === 'missed') {
        bumpRetryFail(RETRO_ADVENT_ATTEMPT_KEY);
        return { status: 'notopen', message: `圣诞日历：第 ${day} 天已错过（missed）` };
    }
    if (retroAdventDone()) {
        return { status: 'already', message: `圣诞日历：今日已领取 ${GM_getValue(RETRO_ADVENT_LAST_REWARD_KEY, '') || `第 ${day} 天礼物`}` };
    }
    if (pending) {
        bumpRetryFail(RETRO_ADVENT_ATTEMPT_KEY);
        return { status: 'failed', message: `圣诞日历：提交后未确认（第 ${day} 天门状态 ${state}）` };
    }
    if (!door) return { status: 'skip', message: `圣诞日历：未找到第 ${day} 天的门` };
    const action = findRetroAdventAction(door);
    if (!action) {
        if (state === 'locked') {
            bumpRetryFail(RETRO_ADVENT_ATTEMPT_KEY);
            return { status: 'notopen', message: `圣诞日历：第 ${day} 天的门尚未开放` };
        }
        return { status: 'failed', message: `圣诞日历：第 ${day} 天的门未找到领取控件（class="${door.className || ''}"）` };
    }
    try {
        sessionStorage.setItem(RETRO_ADVENT_PENDING_SESSION, `${day}|${Date.now()}`);
        const form = action.closest('form') || door.querySelector('form');
        if (form && /^(BUTTON|INPUT)$/.test(action.tagName) && typeof form.requestSubmit === 'function') {
            form.requestSubmit(action);
        } else {
            action.click();
        }
    } catch (e) {
        try { sessionStorage.removeItem(RETRO_ADVENT_PENDING_SESSION); } catch (e2) {}
        return { status: 'failed', message: `圣诞日历领取失败：${e.message || e}` };
    }
    bumpRetryFail(RETRO_ADVENT_ATTEMPT_KEY);
    return { status: 'navigating', message: `正在打开第 ${day} 天的圣诞礼物...` };
}

// ---- Aftershock /aven.php 圣诞日历（12/1–12/24）----
// 站点没有独立 JSON API：领取就是提交日历格子的原生表单。
// 领取前（当天门）：
//   <form method="post" action="aven.php">
//     <input type="hidden" name="csrf_token" value="...">
//     <input type="hidden" name="action" value="claim_advent">
//     <input type="hidden" name="advent_day" value="3">
//     <button type="submit">3.</button>
//   </form>
// 领取后该格被替换成：
//   <img src="pic/advent_naptar/3.png" title="Jutalmad: 5.40 GB feltöltés és 539 bónuszpontot kapott." alt="Kinyitott 3. nap">
// 所以直接 GET /aven.php 取 csrf_token → POST /aven.php 提交 → 解析回执页确认，
// 不再依赖开 tab 点按钮 + 页面重载（那条路径日志里抓不到领取请求）。
const AFTERSHOCK_ADVENT_PATH = '/aven.php';
const AFTERSHOCK_ORIGIN = 'https://aftershock.hu';
const AFTERSHOCK_ADVENT_COOLDOWN = 30 * MIN;
const aftershockAdventToday = () => getSiteToday('aftershock.hu');
const aftershockAdventDay = () => Number(aftershockAdventToday().split('-')[2]) || 0;
const aftershockAdventInSeason = () => {
    const p = aftershockAdventToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 24;
};
const aftershockAdventDone = () => dayDone(AFTERSHOCK_ADVENT_LAST_DATE_KEY, 'aftershock.hu', aftershockAdventToday());
const aftershockAdventCooling = () => isCooling(AFTERSHOCK_ADVENT_ATTEMPT_KEY, AFTERSHOCK_ADVENT_COOLDOWN);

function aftershockRewardFromTitle(title) {
    const raw = String(title || '').replace(/^\s*Jutalmad:\s*/i, '').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    // 匈牙利语 → 中文：2.67 GB feltöltés és 1035 bónuszpontot kapott.
    const zh = raw
        .replace(/(\d+(?:[.,]\d+)?)\s*GB\s*feltöltés/gi, '$1 GB 上传')
        .replace(/(\d+(?:[.,]\d+)?)\s*MB\s*feltöltés/gi, '$1 MB 上传')
        .replace(/(\d+)\s*bónuszpont(?:ot|ok)?/gi, '$1 奖励积分')
        .replace(/(\d+)\s*(?:pontot|pontok|pont)/gi, '$1 积分')
        .replace(/kapott\.?/gi, '')
        .replace(/\s*és\s*/gi, ' + ')
        .replace(/\s+/g, ' ')
        .replace(/[.,]\s*$/, '')
        .trim();
    return zh ? `${zh}（${raw}）` : raw;
}

// 解析 GET/POST 回执 HTML：只认「当天」那一格，避免昨天已开的门挡住今天的领取。
function aftershockParseAdvent(html, day = aftershockAdventDay()) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const opened = [...doc.querySelectorAll('img[alt]')].find(img => {
        const alt = img.getAttribute('alt') || '';
        return /kinyitott/i.test(alt) && new RegExp(`(^|\\s)${day}\\s*\\.`).test(alt);
    }) || null;
    const form = [...doc.querySelectorAll('form[action*="aven.php"]')].find(f => {
        const a = f.querySelector('input[name="action"]');
        const d = f.querySelector('input[name="advent_day"]');
        return a && a.value === 'claim_advent' && d && Number(d.value) === day;
    }) || null;
    const csrfEl = form && form.querySelector('input[name="csrf_token"]');
    return {
        hasCalendar: !!doc.querySelector('#table1') || !!opened || !!form,
        opened: !!opened,
        title: opened ? (opened.getAttribute('title') || '') : '',
        reward: opened ? aftershockRewardFromTitle(opened.getAttribute('title')) : '',
        form: !!form,
        csrf: csrfEl ? String(csrfEl.value || '').trim() : '',
    };
}

async function aftershockReadAdvent() {
    const res = await robustFetch(`${AFTERSHOCK_ORIGIN}${AFTERSHOCK_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `${AFTERSHOCK_ORIGIN}${AFTERSHOCK_ADVENT_PATH}`,
        },
        timeout: 15000,
    }, 0, 1);
    const html = await res.text();
    if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    return { html };
}

async function aftershockClaimAdvent(day, csrf) {
    const body = new URLSearchParams({
        csrf_token: csrf,
        action: 'claim_advent',
        advent_day: String(day),
    }).toString();
    return robustFetch(`${AFTERSHOCK_ORIGIN}${AFTERSHOCK_ADVENT_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded',
            'Origin': AFTERSHOCK_ORIGIN,
            'Referer': `${AFTERSHOCK_ORIGIN}${AFTERSHOCK_ADVENT_PATH}`,
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'same-origin',
            'Sec-Fetch-User': '?1',
            'Upgrade-Insecure-Requests': '1',
        },
        data: body,
        timeout: 20000,
    }, 0, 2);
}

async function aftershockAdventProbe() {
    if (!aftershockAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    const today = aftershockAdventToday(), day = aftershockAdventDay();
    if (aftershockAdventDone()) {
        const r = GM_getValue(AFTERSHOCK_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${r ? `（${r}）` : ''}` };
    }
    if (aftershockAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const page = await aftershockReadAdvent();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const before = aftershockParseAdvent(page.html, day);
    if (!before.hasCalendar) return { status: 'notopen', message: '未找到圣诞日历（页面结构可能已变化）' };
    if (before.opened) {
        const shown = before.reward || `第 ${day} 天礼物`;
        markDayDone(AFTERSHOCK_ADVENT_LAST_DATE_KEY, 'aftershock.hu', today);
        GM_setValue(AFTERSHOCK_ADVENT_LAST_REWARD_KEY, shown);
        return { status: 'already', message: `圣诞日历：今日已领（${shown}）` };
    }
    if (!before.form || !before.csrf) return { status: 'failed', message: `第 ${day} 天门没有可用的 csrf_token` };

    bumpRetryFail(AFTERSHOCK_ADVENT_ATTEMPT_KEY);
    try {
        log(`[Aftershock] POST ${AFTERSHOCK_ORIGIN}${AFTERSHOCK_ADVENT_PATH} · action=claim_advent · day=${day}`);
        let res = await aftershockClaimAdvent(day, before.csrf);
        // csrf_token 过期时重取页面 token 再提交一次
        if (res.status === 419 || res.status === 403) {
            const again = await aftershockReadAdvent();
            if (!again.auth && !again.error && !again.maintenance) {
                const st = aftershockParseAdvent(again.html, day);
                if (st.csrf) res = await aftershockClaimAdvent(day, st.csrf);
            }
        }
        const html = await res.text();
        if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };

        let after = aftershockParseAdvent(html, day);
        // 站点提交后通常是 302 → GET /aven.php；若回执里还没渲染出来，主动复核一次。
        if (!after.opened) {
            const verify = await aftershockReadAdvent();
            if (!verify.auth && !verify.error && !verify.maintenance) after = aftershockParseAdvent(verify.html, day);
        }
        if (after.opened) {
            const shown = after.reward || `第 ${day} 天礼物`;
            markDayDone(AFTERSHOCK_ADVENT_LAST_DATE_KEY, 'aftershock.hu', today);
            GM_setValue(AFTERSHOCK_ADVENT_LAST_REWARD_KEY, shown);
            return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
        }
        return { status: 'failed', message: `提交后未确认（第 ${day} 天门仍存在）` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const claimOnAftershockAdvent = guardLogin(aftershockAdventProbe);

// ---- ztracker.cc 圣诞日历（/aven.php?act=N，GET 链接领取，12/1–12/25）----
// 与 aftershock.hu 同为匈牙利站但协议不同：领取就是点击当天门链接 GET /aven.php?act=<当天日号>，
// 没有 POST 表单也没有 csrf。页面右栏状态文案（同页可判，2026-12-22 真实抓包）：
//   未领：Ez az ajándék még nem aktiv.（当天礼物尚未激活）
//   刚领成功：<N> Bonusz point a mai ajándék.（绿色 font 块，Bónusz 1227→1377）
//   已领过：Te már megkaptad az ajándékod!
// 服务端当天日期显示在页面 "A mai dátum: <b> December 22</b>"，优先用它校准日号，避免时差。
const ZT_HOST = 'ztracker.cc';
const ZT_ORIGIN = 'https://ztracker.cc';
const ZT_ADVENT_PATH = '/aven.php';
const ZT_ADVENT_COOLDOWN = 30 * MIN;
const ZT_MONTHS = {
    january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
    july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};
const ztAdventToday = () => getSiteToday(ZT_HOST);
const ztAdventDay = () => Number(ztAdventToday().split('-')[2]) || 0;
const ztAdventInSeason = () => {
    const p = ztAdventToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 25;
};
const ztAdventDone = () => dayDone(ZT_ADVENT_LAST_DATE_KEY, ZT_HOST, ztAdventToday());
const ztAdventCooling = () => isCooling(ZT_ADVENT_ATTEMPT_KEY, ZT_ADVENT_COOLDOWN);

// 从页面 "A mai dátum: <b> December 22</b>" 提取服务端 12 月日号（英文月份名，大小写不敏感）。
function ztServerDay(html) {
    const m = String(html || '').match(/A\s*mai\s*d[aá]tum\s*:\s*<b>\s*([A-Za-z]+)\s+(\d{1,2})/i);
    if (!m) return 0;
    return ZT_MONTHS[m[1].toLowerCase()] === 12 ? Number(m[2]) : 0;
}

// 解析 aven.php 状态文案。站点菜单也用 <font color="red">（带引号），这里只认
// 状态区不带引号的 color=green / color=red 写法，避免误匹配菜单。
function ztParseStatus(html) {
    // 状态文案块可能内嵌 <br >（成功页 "150 Bonusz point a mai ajándék.<br >A demain..."），
    // 惰性匹配整个 font 块后截断到第一个 <br，再去标签，取首段纯文本。
    const fonts = [...String(html || '').matchAll(/<font\s+color=(green|red)>([\s\S]{2,200}?)<\/font>/gi)]
        .map(m => ({
            color: m[1].toLowerCase(),
            text: m[2].split(/<br/i)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
        }));
    const hit = (re) => fonts.find(f => re.test(f.text)) || null;
    // 刚领取成功：绿色奖励文案（150 Bonusz point a mai ajándék.）
    const success = hit(/Bonusz\s+point\s+a\s+mai\s+aj[aá]nd[ée]k/i) || (fonts.find(f => f.color === 'green') || null);
    // 已领过：Te már megkaptad az ajándékod!
    const already = hit(/Te\s+m[aá]r\s+megkaptad\s+az\s+aj[aá]nd[ée]kod/i);
    // 未激活：Ez az ajándék még nem aktiv.
    const inactive = hit(/Ez\s+az\s+aj[aá]nd[ée]k\s+m[ée]g\s+nem\s+aktiv/i);
    return {
        success: !!success,
        reward: success ? success.text : '',
        already: !!already,
        inactive: !!inactive,
    };
}

async function ztReadAven() {
    const res = await robustFetch(`${ZT_ORIGIN}${ZT_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `${ZT_ORIGIN}${ZT_ADVENT_PATH}`,
        },
        timeout: 15000,
    }, 0, 1);
    const html = await res.text();
    if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    return { html, ...ztParseStatus(html), serverDay: ztServerDay(html) };
}

async function ztAdventProbe() {
    if (!ztAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–25 日）' };
    const today = ztAdventToday();
    if (ztAdventDone()) {
        const r = GM_getValue(ZT_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${r ? `（${r}）` : ''}` };
    }
    if (ztAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const page = await ztReadAven();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    // 服务端日号优先（页面 "A mai dátum"），本地时区推断只作兜底
    const day = page.serverDay || ztAdventDay();
    if (page.serverDay) noteServerDay(ZT_HOST, `#d${page.serverDay}`, 'page');
    if (page.already || page.success) {
        const shown = page.reward || `第 ${day} 天礼物`;
        markDayDone(ZT_ADVENT_LAST_DATE_KEY, ZT_HOST, today);
        GM_setValue(ZT_ADVENT_LAST_REWARD_KEY, shown);
        return { status: 'already', message: `圣诞日历：今日已领（${shown}）` };
    }

    bumpRetryFail(ZT_ADVENT_ATTEMPT_KEY);
    try {
        log(`[ZTracker] GET ${ZT_ADVENT_PATH}?act=${day}`);
        const res = await robustFetch(`${ZT_ORIGIN}${ZT_ADVENT_PATH}?act=${day}`, {
            credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': `${ZT_ORIGIN}${ZT_ADVENT_PATH}`,
                'Sec-Fetch-Dest': 'document',
                'Sec-Fetch-Mode': 'navigate',
                'Sec-Fetch-Site': 'same-origin',
                'Sec-Fetch-User': '?1',
                'Upgrade-Insecure-Requests': '1',
            },
            timeout: 20000,
        }, 0, 2);
        const html = await res.text();
        if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        const after = ztParseStatus(html);
        // 回执不明确时回读裸页复核（与 aftershock 同思路）
        const needVerify = !after.success && !after.already;
        if (needVerify) {
            const verify = await ztReadAven();
            if (!verify.auth && !verify.error && !verify.maintenance) {
                if (verify.success || verify.already) {
                    const shown = verify.reward || after.reward || `第 ${day} 天礼物`;
                    markDayDone(ZT_ADVENT_LAST_DATE_KEY, ZT_HOST, today);
                    GM_setValue(ZT_ADVENT_LAST_REWARD_KEY, shown);
                    return { status: verify.success ? 'claimed' : 'already', message: `圣诞日历：${verify.success ? '已领取' : '今日已领'}（${shown}）` };
                }
            }
        }
        if (after.success || after.already) {
            const shown = after.reward || `第 ${day} 天礼物`;
            markDayDone(ZT_ADVENT_LAST_DATE_KEY, ZT_HOST, today);
            GM_setValue(ZT_ADVENT_LAST_REWARD_KEY, shown);
            return { status: after.success ? 'claimed' : 'already', message: `圣诞日历：${after.success ? '已领取' : '今日已领'}（${shown}）` };
        }
        const tzNote = page.serverDay && page.serverDay !== ztAdventDay() ? `（服务端日号 ${page.serverDay}，本地推断 ${ztAdventDay()}）` : '';
        return { status: 'failed', message: `提交后未确认领取结果${tzNote}` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const claimOnZtrackerAdvent = guardLogin(ztAdventProbe);

// ---- API Platform Christmas week 门牌（speedapp.io / retroflix.net 同一套后端）----
// 协议（2026-12-22 两站真实抓包）：Symfony/API Platform + OAuth2 Bearer JWT（1h 有效，
// Vue SPA 落在 localStorage/sessionStorage）。同 Remote Address 同事件同 UI，领取协议一致。
// 读状态 GET /api/events/christmas_week/doors（accept: application/ld+json），
// 领取 POST 同路径 body {}。
// doors[].state：missed（过期未领）/ opened（已领，带 prize/prizeValue）/ later（未到）；
// 「今天可领」的 state 抓包未含（用户领后才抓的），凡非 opened/later/missed 一律尝试 POST。
// 门日期直接由 API 给出（两站均按 Europe/Bucharest），配合 siteTodayCandidates 做跨日兜底。
// 认证：优先带 OAuth access token（三段式 JWT，payload 带 scopes/exp）；拿不到或 401 时
// 退回纯 cookie 会话；两路都 401 才判会话过期。
const XMAS_DOORS_PATH = '/api/events/christmas_week/doors';
const XMAS_PRIZE_NAMES = {
    double_upload_token: '双传令牌',
    upload_token: '上传令牌',
    bonus_point: '积分',
    bonus_points: '积分',
    invite: '邀请名额',
    freeleech: '免费种',
    freeleech_token: '免费种令牌',
};
function xmasPrizeText(prize, value) {
    const name = XMAS_PRIZE_NAMES[prize] || String(prize || '').replace(/_/g, ' ').trim();
    const n = Number(value);
    if (!name) return '';
    return n > 1 ? `${name}×${n}` : name;
}

// 解 JWT payload（base64url），只认带 scopes 数组的 API access token 并检查有效期。
function xmasJwtPayload(tok) {
    try {
        const seg = String(tok || '').split('.');
        if (seg.length !== 3) return null;
        const json = atob(seg[1].replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(decodeURIComponent(escape(json)));
    } catch (e) { return null; }
}
function xmasFindBearerToken() {
    const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const found = [];
    for (const store of [w.localStorage, w.sessionStorage]) {
        try {
            if (!store || !store.length) continue;
            for (let i = 0; i < store.length; i++) {
                const raw = String(store.getItem(store.key(i)) || '');
                const m = raw.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+/);
                if (!m) continue;
                const p = xmasJwtPayload(m[0]);
                if (!p || !Array.isArray(p.scopes)) continue;
                if (p.exp && (p.exp * 1000) <= Date.now() + 30 * 1000) continue;
                if (p.scopes.some(s => /^torrent\./.test(String(s)))) found.push({ tok: m[0], exp: p.exp || 0 });
            }
        } catch (e) {}
    }
    // 多枚有效 JWT 时取 exp 最晚的一枚，避免命中已轮换的旧 token 导致 401 误报
    found.sort((a, b) => b.exp - a.exp);
    return found.length ? found[0].tok : '';
}

// 工厂：同平台各站 host 独立状态键与探针实例。
function makeXmasWeekDoors(host, keys) {
    const ORIGIN = `https://${host}`;
    const today = () => getSiteToday(host);
    const inSeason = () => {
        const p = today().split('-').map(Number);
        return p[1] === 12 && p[2] >= 19 && p[2] <= 25;
    };
    const done = () => dayDone(keys.date, host, today());
    const cooling = () => isCooling(keys.attempt, 30 * MIN);
    const rewardOf = d => xmasPrizeText(d.prize, d.prizeValue);

    // ★ 2026-12-23 误报修复：speedapp.io / retroflix.net 同属一个前端，登录态实际有效时
    //   GM_xmlhttpRequest 偶发 401/403（Bearer token 尚未刷新 / GM 请求上下文与页面不同步），
    //   日志实证：14:40 与 03:54 两站同时报 auth，13 分钟后打开首页不重新登录即正常已领。
    //   因此 401/403 不能单独判「会话已过期」，必须用页面同源 fetch 复核真实会话。
    async function pageFetchDoors() {
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                if (isOnLoginPageNow()) return { authFail: true, status: 401 };
                const r = await w.fetch(`${ORIGIN}${XMAS_DOORS_PATH}`, {
                    credentials: 'include',
                    headers: { Accept: 'application/ld+json' },
                });
                if (r.status === 401 || r.status === 403) {
                    // 自动领取 tab 可能在页面前端刷新 Bearer token 前就发起请求，
                    // 短暂等待后复核一次，避免把初始化竞态误判成「会话已过期」
                    if (attempt === 0) { await sleep(1500); continue; }
                    return { authFail: true, status: r.status };
                }
                if (r.status >= 500) return { maintenance: true, status: r.status };
                if (r.status === 404) return { notFound: true };
                if (!r.ok) return { error: `读取状态失败 (HTTP ${r.status})` };
                const data = await r.json();
                if (!data || !Array.isArray(data.doors)) return { error: '响应缺少 doors 数组' };
                return { data };
            } catch (e) {
                if (attempt === 0) { await sleep(1500); continue; }
                return { error: `页面复核失败（${e.message || e}）` };
            }
        }
        return { authFail: true, status: 401 };
    }

    async function readDoors(bearer) {
        const headers = {
            'Accept': 'application/ld+json',
            'Referer': `${ORIGIN}/`,
        };
        if (bearer) headers['Authorization'] = `Bearer ${bearer}`;
        return robustFetch(`${ORIGIN}${XMAS_DOORS_PATH}`, {
            credentials: 'include',
            headers,
            timeout: 15000,
        }, 0, 1).then(async res => {
            const text = await res.text();
            if (res.status === 401 || res.status === 403) {
                // GM 通道 401/403 先交页面同源 fetch 复核，避免把 token/上下文问题误判为未登录
                const verify = await pageFetchDoors();
                return verify.authFail ? { authFail: true, status: res.status } : verify;
            }
            if (res.status >= 500) return { maintenance: true, status: res.status };
            if (res.status === 404) return { notFound: true };
            if (!res.ok) return { error: `读取状态失败 (HTTP ${res.status})` };
            try {
                const data = JSON.parse(text);
                if (!data || !Array.isArray(data.doors)) return { error: '响应缺少 doors 数组' };
                return { data };
            } catch (e) { return { error: `响应不是 JSON（${e.message || e}）` }; }
        });
    }

    // 按 siteTodayCandidates 优先级找已开启（opened）的候选门；无 opened 时返回 null。
    function openedDoorOf(data) {
        for (const d of siteTodayCandidates(host)) {
            const door = (data.doors || []).find(x => x && x.date === d);
            if (door && door.state === 'opened') return door;
        }
        return null;
    }

    async function probe() {
        if (!inSeason()) return { status: 'notopen', message: 'Christmas week 未开放（12 月 19–25 日）' };
        const t = today();
        if (done()) {
            const r = GM_getValue(keys.reward, '');
            return { status: 'already', message: `Christmas week：今日已领${r ? `（${r}）` : ''}` };
        }
        if (cooling()) return { status: 'skip', message: 'Christmas week：刚尝试过，暂不重试' };

        let bearer = xmasFindBearerToken();
        let page = await readDoors(bearer);
        if (page.authFail) {
            // 页面同源复核也 401 时，前端可能刚刷新了 localStorage 里的 JWT，重扫一次再试
            const fresh = xmasFindBearerToken();
            if (fresh && fresh !== bearer) {
                bearer = fresh;
                page = await readDoors(bearer);
            }
        }
        if (page.authFail) return authResult(`会话已过期，请打开 ${host} 首页刷新登录`);
        if (page.notFound) return { status: 'notopen', message: 'Christmas week 活动不存在（未开始或已结束）' };
        if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
        if (page.error) return { status: 'failed', message: page.error };

        const data = page.data;
        // 按候选优先级收集全部候选门，再统一定案：
        // opened 优先（已领），其次任一「可领」门（state 不属于 opened/later/missed），最后才报
        // missed / later——主候选 missed 不该短路掉次候选日期的可领门。
        const candDoors = siteTodayCandidates(host)
            .map(d => (data.doors || []).find(x => x && x.date === d))
            .filter(Boolean);
        const openedDoor = candDoors.find(d => d.state === 'opened');
        const claimDoor = candDoors.find(d => d.state !== 'opened' && d.state !== 'later' && d.state !== 'missed');

        if (openedDoor) {
            const shown = rewardOf(openedDoor) || '今日门奖励';
            markDayDone(keys.date, host, t);
            GM_setValue(keys.reward, shown);
            return { status: 'already', message: `Christmas week：今日已领（${shown}）` };
        }
        if (!candDoors.length) {
            const dates = (data.doors || []).map(d => String(d.date || '')).filter(Boolean).sort();
            if (dates.length && dates[dates.length - 1] < t) {
                return { status: 'notopen', message: 'Christmas week 活动已结束' };
            }
            return { status: 'failed', message: '未在响应中找到今日门' };
        }
        if (!claimDoor && candDoors.some(d => d.state === 'missed')) {
            return { status: 'skip', message: '今日门已错过（当天未开不可再领）' };
        }
        if (!claimDoor) {
            return { status: 'notopen', message: '今日门尚未开放（活动窗口未到）' };
        }

        // 可领：POST 领取（body {}，与浏览器一致）
        bumpRetryFail(keys.attempt);
        try {
            log(`[${host}] POST ${XMAS_DOORS_PATH}`);
            const res = await robustFetch(`${ORIGIN}${XMAS_DOORS_PATH}`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Accept': 'application/ld+json',
                    'Content-Type': 'application/json',
                    'Referer': `${ORIGIN}/`,
                    'Origin': ORIGIN,
                    ...(bearer ? { 'Authorization': `Bearer ${bearer}` } : {}),
                },
                data: '{}',
                timeout: 20000,
            }, 0, 2);
            const text = await res.text();
            if (res.status === 401 || res.status === 403) {
                // POST 同样先做页面会话复核，避免领取阶段被 GM 通道 401/403 误判未登录
                const verify = await pageFetchDoors();
                if (verify.authFail) return authResult(`会话已过期，请打开 ${host} 首页刷新登录`);
                try {
                    const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                    const r2 = await w.fetch(`${ORIGIN}${XMAS_DOORS_PATH}`, {
                        method: 'POST',
                        credentials: 'include',
                        headers: { 'Accept': 'application/ld+json', 'Content-Type': 'application/json' },
                        body: '{}',
                    });
                    const t2 = await r2.text();
                    if (r2.status === 401 || r2.status === 403) return authResult(`会话已过期，请打开 ${host} 首页刷新登录`);
                    if (r2.ok) {
                        let after = null;
                        try { after = JSON.parse(t2); } catch (e) {}
                        const opened = after ? openedDoorOf(after) : null;
                        const prize = (after && after.lastPrize) || opened;
                        if (prize && prize.state === 'opened') {
                            const shown = rewardOf(prize) || '今日门奖励';
                            markDayDone(keys.date, host, t);
                            GM_setValue(keys.reward, shown);
                            return { status: 'claimed', message: `Christmas week：已领取（${shown}）` };
                        }
                        const verify2 = await readDoors('');
                        if (!verify2.error && !verify2.authFail && verify2.data) {
                            const vd = openedDoorOf(verify2.data);
                            if (vd) {
                                const shown = rewardOf(vd) || '今日门奖励';
                                markDayDone(keys.date, host, t);
                                GM_setValue(keys.reward, shown);
                                return { status: 'claimed', message: `Christmas week：已领取（${shown}）` };
                            }
                        }
                    }
                    return { status: 'failed', message: `领取失败 (HTTP ${r2.status})` };
                } catch (e) { return { status: 'failed', message: `领取失败（${e.message || e}）` }; }
            }
            if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
            let after = null;
            try { after = JSON.parse(text); } catch (e) {}
            const opened = after ? openedDoorOf(after) : null;
            const prize = (after && after.lastPrize) || opened;
            if (prize && prize.state === 'opened') {
                const shown = rewardOf(prize) || '今日门奖励';
                markDayDone(keys.date, host, t);
                GM_setValue(keys.reward, shown);
                return { status: 'claimed', message: `Christmas week：已领取（${shown}）` };
            }
            if (res.ok) {
                // 回执不明确时回读 GET 复核（与 ztracker 同思路）
                const verify = await readDoors(bearer);
                if (!verify.error && !verify.authFail && verify.data) {
                    const vd = openedDoorOf(verify.data);
                    if (vd) {
                        const shown = rewardOf(vd) || '今日门奖励';
                        markDayDone(keys.date, host, t);
                        GM_setValue(keys.reward, shown);
                        return { status: 'claimed', message: `Christmas week：已领取（${shown}）` };
                    }
                }
                return { status: 'failed', message: '提交后未确认领取结果' };
            }
            return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        } catch (e) {
            return { status: 'failed', message: `异常：${e.message || e}` };
        }
    }
    return { today, inSeason, done, cooling, probe };
}

const SA_HOST = 'speedapp.io';
const RF_HOST = 'retroflix.net';
const saXmasWeek = makeXmasWeekDoors(SA_HOST, {
    date: SA_ADVENT_LAST_DATE_KEY, reward: SA_ADVENT_LAST_REWARD_KEY, attempt: SA_ADVENT_ATTEMPT_KEY,
});
const rfXmasWeek = makeXmasWeekDoors(RF_HOST, {
    date: RF_ADVENT_LAST_DATE_KEY, reward: RF_ADVENT_LAST_REWARD_KEY, attempt: RF_ADVENT_ATTEMPT_KEY,
});
const saAdventToday = saXmasWeek.today;
const saAdventInSeason = saXmasWeek.inSeason;
const saAdventDone = saXmasWeek.done;
const saAdventCooling = saXmasWeek.cooling;
const saDoorsProbe = saXmasWeek.probe;
const claimOnSpeedAppDoors = guardLogin(saDoorsProbe);
const rfAdventToday = rfXmasWeek.today;
const rfAdventInSeason = rfXmasWeek.inSeason;
const rfAdventDone = rfXmasWeek.done;
const rfAdventCooling = rfXmasWeek.cooling;
const rfDoorsProbe = rfXmasWeek.probe;
const claimOnRetroFlixDoors = guardLogin(rfDoorsProbe);

// ---- seedfile.io Christmas gift（/gift，HTMX 表单 POST _csrf）----
// 协议（2026-12-22 真实抓包）：htmx 页面片段交换。GET /gift 读状态，领取 POST /gift
// application/x-www-form-urlencoded body `_csrf=<token>`，带 X-CSRF / HX-Request / HX-Target 头。
// 三态判定：
//   未领：econ-gift form（hx-post="/gift" + data-econ-once）内 _csrf，文案 Today's gift is waiting for you.
//   刚领成功：econ-gift-got 块（Congratulations! + You just got 43 GB upload!）
//   24h 内已领：You already claimed your gift in the last 24 hours! Please check back again in 23h 59m 46s.
// 活动季跨年：December 20 – January 15。csrf 取自 form 内 input（body hx-headers 同值兜底）。
const SF_HOST = 'seedfile.io';
const SF_ORIGIN = 'https://seedfile.io';
const SF_GIFT_PATH = '/gift';
const SF_GIFT_COOLDOWN = 30 * MIN;
const sfGiftToday = () => getSiteToday(SF_HOST);
const sfGiftInSeason = () => {
    const p = sfGiftToday().split('-').map(Number);
    return (p[1] === 12 && p[2] >= 20) || (p[1] === 1 && p[2] <= 15);
};
// 2026-12-28：站点按「滚动 24h」判定（不是自然日）。03:25 领取后，次日 03:00 仍会
// 回「already claimed in the last 24 hours（还剩 25 分钟）」，旧版直接 markDayDone 写成
// 当日已领，导致 03:25 之后整天不再探测、漏领。改为用服务器倒计时存下次可领时间戳；
// 到期由 NEXT_TS_TABS 1 分钟轮询打开 /gift#pt-claim 自动补领。旧日期键不再作为短路依据。
const sfGiftNext = () => Number(GM_getValue(SF_GIFT_NEXT_KEY, 0)) || 0;
const sfGiftDone = () => sfGiftNext() > Date.now();
const sfGiftCooling = () => isCooling(SF_GIFT_ATTEMPT_KEY, SF_GIFT_COOLDOWN);

/** 从页面文案解析「check back again in 23h 59m 46s」倒计时（毫秒），无则 0 */
function sfCountdownMs(html) {
    const text = String(html || '').replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;|&#160;/gi, ' ').replace(/\s+/g, ' ');
    const m = text.match(/check\s+back\s+again\s+in\s+(?:([0-9]+)\s*(?:hours?|hrs?|h)\s*)?(?:([0-9]+)\s*(?:minutes?|mins?|m)\s*)?(?:([0-9]+)\s*(?:seconds?|secs?|s))?/i);
    if (!m || (!m[1] && !m[2] && !m[3])) return 0;
    const num = s => (s ? Number(String(s).match(/\d+/)[0]) : 0);
    return num(m[1]) * HOUR + num(m[2]) * MIN + num(m[3]) * 1000;
}
/** 设置下次复查时间：有服务器倒计时用倒计时，否则用 fallbackMs（1h~48h 钳制） */
function sfSetGiftNext(remainMs, fallbackMs = 24 * HOUR) {
    let ms = Number(remainMs) > 0 ? Number(remainMs) : fallbackMs;
    ms = Math.min(48 * HOUR, Math.max(60 * 1000, ms));
    const ts = Date.now() + ms + 5000; // +5s 缓冲，避免倒计时取整导致提前触发再次 already
    GM_setValue(SF_GIFT_NEXT_KEY, ts);
    return ts;
}
function sfNextMsg(ts) {
    return `${Math.max(1, remainMin(ts))} 分钟后复查`;
}

function sfParseGift(html) {
    const h = String(html || '');
    const csrf = (h.match(/name="_csrf"\s+value="([0-9a-f]{16,64})"/i)
        || h.match(/X-CSRF(?:&quot;|")\s*:\s*(?:&quot;|")([0-9a-f]{16,64})/i) || [])[1] || '';
    const got = /econ-gift-got/i.test(h);
    const rewardM = h.match(/You\s+just\s+got\s+([^<]{2,80}?)\s*[!<]/i);
    const already = /already\s+claimed\s+your\s+gift/i.test(h);
    const openable = /hx-post="\/gift"|data-econ-once/i.test(h);
    return { csrf, got, reward: got && rewardM ? rewardM[1].trim() : '', already, openable, remainMs: sfCountdownMs(h) };
}

async function sfReadGift() {
    const res = await robustFetch(`${SF_ORIGIN}${SF_GIFT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `${SF_ORIGIN}/`,
        },
        timeout: 15000,
    }, 0, 1);
    const html = await res.text();
    if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `礼物页读取失败 (HTTP ${res.status})` };
    return { html, ...sfParseGift(html) };
}

async function sfGiftProbe() {
    if (!sfGiftInSeason()) return { status: 'notopen', message: 'Christmas gift 未开放（12 月 20 日 – 1 月 15 日）' };
    const next = sfGiftNext();
    if (next > Date.now()) {
        return { status: 'already', message: `圣诞礼物：已领（${sfNextMsg(next)}）` };
    }
    if (sfGiftCooling()) return { status: 'skip', message: '圣诞礼物：刚尝试过，暂不重试' };

    const page = await sfReadGift();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (page.got) {
        const shown = page.reward || GM_getValue(SF_GIFT_LAST_REWARD_KEY, '') || '圣诞礼物';
        if (page.reward) GM_setValue(SF_GIFT_LAST_REWARD_KEY, page.reward);
        const ts = sfSetGiftNext(page.remainMs, 24 * HOUR);
        return { status: 'already', message: `圣诞礼物：已领（${shown}，${sfNextMsg(ts)}）` };
    }
    if (page.already) {
        // 24h 滚动窗口：按页面倒计时排下次复查；倒计时缺失也只等 1h 再查，绝不锁整天
        const ts = sfSetGiftNext(page.remainMs, HOUR);
        return { status: 'already', message: `圣诞礼物：24 小时内已领（${sfNextMsg(ts)}）` };
    }
    if (!page.openable || !page.csrf) return { status: 'notopen', message: '页面无领取入口（活动未开始或已结束）' };

    bumpRetryFail(SF_GIFT_ATTEMPT_KEY);
    try {
        log(`[SeedFile] POST ${SF_GIFT_PATH}`);
        const res = await robustFetch(`${SF_ORIGIN}${SF_GIFT_PATH}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Accept': '*/*',
                'Content-Type': 'application/x-www-form-urlencoded',
                'Referer': `${SF_ORIGIN}${SF_GIFT_PATH}`,
                'Origin': SF_ORIGIN,
                'X-CSRF': page.csrf,
                'HX-Request': 'true',
                'HX-Target': 'econ-gift',
                'HX-Current-URL': `${SF_ORIGIN}${SF_GIFT_PATH}`,
            },
            data: `_csrf=${encodeURIComponent(page.csrf)}`,
            timeout: 20000,
        }, 0, 2);
        const html = await res.text();
        if (loginRedirected(res) || res.status === 401 || res.status === 403 || looksLikeLoginHtml(html)) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        const after = sfParseGift(html);
        if (after.got) {
            const shown = after.reward || '圣诞礼物';
            GM_setValue(SF_GIFT_LAST_REWARD_KEY, shown);
            sfSetGiftNext(after.remainMs, 24 * HOUR);
            return { status: 'claimed', message: `圣诞礼物：已领取（${shown}，24h 后可再领）` };
        }
        if (res.ok) {
            // 回执不明确时回读 /gift 复核（与 ztracker / speedapp 同思路）
            const verify = await sfReadGift();
            if (!verify.auth && !verify.error && !verify.maintenance) {
                if (verify.got || verify.already) {
                    const shown = verify.reward || GM_getValue(SF_GIFT_LAST_REWARD_KEY, '') || '圣诞礼物';
                    if (verify.reward) GM_setValue(SF_GIFT_LAST_REWARD_KEY, verify.reward);
                    sfSetGiftNext(verify.remainMs, verify.got ? 24 * HOUR : HOUR);
                    return { status: 'claimed', message: `圣诞礼物：已领取${verify.reward ? `（${shown}）` : ''}` };
                }
            }
            return { status: 'failed', message: '提交后未确认领取结果' };
        }
        return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const claimOnSeedFileGift = guardLogin(sfGiftProbe);

// ---- NordicBytes /games/calendar 圣诞日历（API 直领，与 Peergarden 同一套 Stardust 组件）----
// 页面：<calendar :today="3" :year="2026" :opened-days="[{day,reward_type,value,rarity}]" ...>
// 领取：POST /games/calendar  body {"day":3}，header x-xsrf-token / X-CSRF-TOKEN；
// 回执：{"day":3,"reward_type":"TOKEN","value":2,...}
// 旧实现靠等 Vue 组件渲染出 .calendar-today-btn 再点击，组件未挂载/在 shadow DOM 里就会
// 报「未找到圣诞日历组件」或「门尚未开放」（12/3 日志反复出现），改为 API 直领。
const NORDIC_HOST = 'nordicbytes.org';
const NORDIC_CALENDAR_PATH = '/games/calendar';
const NORDIC_CALENDAR_COOLDOWN = 30 * MIN;
const nordicCalendarToday = () => getSiteToday(NORDIC_HOST);
const nordicCalendarDay = () => Number(nordicCalendarToday().split('-')[2]) || 0;
const nordicCalendarInSeason = () => {
    const p = nordicCalendarToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 24;
};
const nordicCalendarDone = () => dayDone(NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_HOST, nordicCalendarToday());
const nordicCalendarCooling = () => isCooling(NORDIC_CALENDAR_ATTEMPT_KEY, NORDIC_CALENDAR_COOLDOWN);
const nordicDecodeEntities = s => String(s || '')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#039;/g, "'").replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function nordicCsrfFromHtml(html) {
    const s = String(html || '');
    const m = s.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || s.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i)
        || s.match(/"csrf"\s*:\s*"([^"]{20,})"/i);
    return m ? m[1].trim() : '';
}
// 后台静默领取时当前页往往是别的站点，document.cookie 读不到 NordicBytes 的 XSRF-TOKEN。
// Laravel 在 GET 日历页时会回 Set-Cookie: XSRF-TOKEN=...，从响应头取才是可靠来源。
function nordicXsrfFromHeaders(res) {
    const raw = res && res.headers;
    if (!raw) return '';
    for (const line of String(raw).split(/\r?\n/)) {
        if (!/^set-cookie:/i.test(line)) continue;
        const m = line.match(/XSRF-TOKEN=([^;]+)/i);
        if (m) {
            try { return decodeURIComponent(m[1].trim()); }
            catch (e) { return m[1].trim(); }
        }
    }
    return '';
}
function nordicXsrfFromCookie() {
    // 不再按 HOST 提前返回：后台领取时当前域不同，document.cookie 自然读不到，交由响应头兜底。
    try {
        const m = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
}
function nordicParseCalendar(html, fallbackDay) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const cal = doc.querySelector('calendar');
    let opened = [];
    try { opened = JSON.parse(nordicDecodeEntities(cal?.getAttribute(':opened-days') || '[]')) || []; } catch (e) {}
    const attrDay = Number(cal?.getAttribute(':today')) || 0;
    const day = attrDay >= 1 && attrDay <= 24 ? attrDay : fallbackDay;
    const openedDay = opened.find(x => Number(x.day) === day);
    return {
        day, hasCalendar: !!cal,
        opened: !!openedDay,
        rewardText: openedDay ? pgFormatReward(openedDay) : '',
        csrf: nordicCsrfFromHtml(html),
    };
}
async function nordicReadCalendar() {
    if (HOST === NORDIC_HOST && location.pathname === NORDIC_CALENDAR_PATH) {
        return { html: document.documentElement.outerHTML, xsrf: nordicXsrfFromCookie() };
    }
    const res = await robustFetch(`https://${NORDIC_HOST}${NORDIC_CALENDAR_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${NORDIC_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return { html, xsrf: nordicXsrfFromHeaders(res) };
}
function nordicOpenGift(day, cookieToken, metaToken) {
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json',
        'Origin': `https://${NORDIC_HOST}`,
        'Referer': `https://${NORDIC_HOST}${NORDIC_CALENDAR_PATH}`,
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
    };
    if (cookieToken) headers['x-xsrf-token'] = cookieToken;
    if (metaToken) headers['X-CSRF-TOKEN'] = metaToken;
    return robustFetch(`https://${NORDIC_HOST}${NORDIC_CALENDAR_PATH}`, {
        method: 'POST', credentials: 'include', headers,
        data: JSON.stringify({ day }), timeout: 15000,
    }, 0, 2);
}
async function nordicCalendarClaim() {
    if (!nordicCalendarInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    let refreshOnly = false;
    if (nordicCalendarDone()) {
        let r = GM_getValue(NORDIC_CALENDAR_LAST_REWARD_KEY, '');
        // 旧版把 COINS/BON 等计数奖励当字节或裸文本显示，清掉后只读刷新一次。
        if (/\b(?:COINS|BON|TOKEN|INVITE|VOUCHER|FREELEECH|UPLOAD|DOWNLOAD)\s+\d/i.test(r)) {
            GM_setValue(NORDIC_CALENDAR_LAST_REWARD_KEY, '');
            r = '';
            refreshOnly = true;
        }
        if (r) return { status: 'already', message: `圣诞日历：今日已领取（${r}）` };
    }
    if (!refreshOnly && nordicCalendarCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const page = await nordicReadCalendar();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const state = nordicParseCalendar(page.html, nordicCalendarDay());
    const day = state.day;
    log(`[NBCal] 日历解析 day=${day} opened=${state.opened} hasCalendar=${state.hasCalendar} from=${HOST === NORDIC_HOST && location.pathname === NORDIC_CALENDAR_PATH ? '当前页DOM' : 'GET抓取'}`);
    if (state.opened) {
        const shown = state.rewardText || `第 ${day} 天礼物`;
        markDayDone(NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_HOST, nordicCalendarToday());
        GM_setValue(NORDIC_CALENDAR_LAST_REWARD_KEY, shown);
        return { status: 'already', message: `圣诞日历：今日已领取（${shown}）` };
    }
    if (!state.hasCalendar) log('[NBCal] 未识别到 <calendar> 组件，仍按当天日期尝试 POST');

    let cookieToken = page.xsrf || nordicXsrfFromCookie();
    let metaToken = state.csrf;
    if (!cookieToken && !metaToken) return { status: 'failed', message: '未找到 XSRF Token，请先打开 NordicBytes 日历页' };
    log(`[NBCal] 提交 POST /games/calendar {day:${day}} token=${cookieToken ? 'cookie' : 'meta'}`);
    bumpRetryFail(NORDIC_CALENDAR_ATTEMPT_KEY);
    try {
        let res = await nordicOpenGift(day, cookieToken, metaToken);
        if (res.status === 419 || res.status === 403) {
            const again = await nordicReadCalendar();
            if (!again.auth && !again.error && !again.maintenance) {
                cookieToken = again.xsrf || nordicXsrfFromCookie() || cookieToken;
                metaToken = nordicCsrfFromHtml(again.html) || metaToken;
                res = await nordicOpenGift(day, cookieToken, metaToken);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null, raw = '';
        try { raw = (await res.text()).trim(); if (raw) data = JSON.parse(raw); } catch (e) {}
        log(`[NBCal] POST 回执 HTTP ${res.status} ${raw.slice(0, 160)}`);
        const message = String((data && (data.message || data.error)) || '').trim();
        // PDF 抓包：重复领取返回 422 + {"message":"You already opened that door."}，必须判已领而非失败。
        if (res.status === 422 && /already\s+opened\s+that\s+door/i.test(raw)) {
            const shown = state.rewardText || `第 ${day} 天礼物`;
            markDayDone(NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_HOST, nordicCalendarToday());
            GM_setValue(NORDIC_CALENDAR_LAST_REWARD_KEY, shown);
            bumpRetryFail(NORDIC_CALENDAR_ATTEMPT_KEY);
            return { status: 'already', message: `圣诞日历：今日已领取（${shown}）` };
        }
        if (res.ok && data && (data.day != null || data.reward_type || data.value != null)) {
            let shown = pgFormatReward(data) || `第 ${day} 天礼物`;
            // 成功凭据以页面为准：回读当天门确实变 opened，并取站点展示的真实奖励。
            const after = await nordicReadCalendar();
            if (!after.auth && !after.error && !after.maintenance) {
                const afterState = nordicParseCalendar(after.html, day);
                if (afterState.opened) shown = afterState.rewardText || shown;
            }
            markDayDone(NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_HOST, nordicCalendarToday());
            GM_setValue(NORDIC_CALENDAR_LAST_REWARD_KEY, shown);
            bumpRetryFail(NORDIC_CALENDAR_ATTEMPT_KEY);
            return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
        }
        if (/already|claimed|tomorrow|opened|已领|已经/i.test(message)) {
            markDayDone(NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_HOST, nordicCalendarToday());
            GM_setValue(NORDIC_CALENDAR_LAST_REWARD_KEY, state.rewardText || message || `第 ${day} 天礼物`);
            return { status: 'already', message: `圣诞日历：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? `：${message}` : ''}` };
        return { status: 'failed', message: `无法解析领取响应${raw ? `：${raw.slice(0, 120)}` : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnNordicCalendar = guardLogin(nordicCalendarClaim);

// ---- Peergarden /games/calendar 圣诞日历（POST /games/calendar {day}，XSRF-TOKEN）----
// 抓包：POST https://peergarden.org/games/calendar
//   accept application/json, text/plain, */*；content-type application/json；
//   x-xsrf-token = XSRF-TOKEN cookie 的解码值（Laravel 也接受 X-CSRF-TOKEN 明文）；
//   body {"day":2} → {day:2, reward_type:"UPLOAD", value:52914372911, rarity:"uncommon"}（49.29 GB 上传）。
// 与转盘共用 host，所以用独立状态键；API 直领，不开 tab。
const PG_HOST = 'peergarden.org';
const PG_CALENDAR_PATH = '/games/calendar';
const PG_CALENDAR_COOLDOWN = 30 * MIN;
const pgCalendarToday = () => getSiteToday(PG_HOST);
const pgCalendarDay = () => Number(pgCalendarToday().split('-')[2]) || 0;
const pgCalendarInSeason = () => {
    const p = pgCalendarToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 24;
};
const pgCalendarDone = () => dayDone(PG_CALENDAR_LAST_DATE_KEY, PG_HOST, pgCalendarToday());
const pgCalendarCooling = () => isCooling(PG_CALENDAR_ATTEMPT_KEY, PG_CALENDAR_COOLDOWN);

function pgXsrfFromCookie() {
    if (HOST !== PG_HOST) return '';
    try {
        const m = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
}
function pgCsrfFromHtml(html) {
    const s = String(html || '');
    const m = s.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || s.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i)
        || s.match(/(?:csrf[_-]?token|csrfToken)\s*[:=]\s*["']([^"']{20,})["']/i);
    return m ? m[1].trim() : '';
}
// Peergarden 站点 JS（rewardMeta）按 reward_type 分别格式化：
// UPLOAD/DOWNLOAD 是字节；TOKEN / INVITE / BON / COINS / VOUCHER / FREELEECH 都是计数。
// 旧版一律按字节算，导致 TOKEN value=2 显示成「0 GB TOKEN」。
function pgFormatReward(data) {
    if (!data) return '';
    const type = String(data.reward_type || '').toUpperCase();
    const n = Number(data.value);
    const val = Number.isFinite(n) ? n : 0;
    const s = val === 1 ? '' : 's';
    let text = '';
    if (type === 'UPLOAD' || type === 'DOWNLOAD') {
        const gb = val / 1073741824;
        const size = gb >= 1024 ? `${(gb / 1024).toFixed(2)} TB` : `${gb.toFixed(2).replace(/\.00$/, '')} GB`;
        text = `${size} ${type === 'UPLOAD' ? '上传' : '下载'}`;
    } else if (type === 'TOKEN') {
        text = `${val} 免费令（freeleech token${s}）`;
    } else if (type === 'INVITE') {
        text = `${val} 邀请（invite${s}）`;
    } else if (type === 'BON') {
        text = `${val} 奖励积分（bonus points）`;
    } else if (type === 'FREELEECH') {
        text = `${val} 天个人免费（personal freeleech）`;
    } else if (type === 'COINS') {
        text = `${val} 金币（gold coin${s}）`;
    } else if (type === 'VOUCHER') {
        text = `${val} 担保令（vouching token${s}）`;
    } else if (type === 'RANK') {
        text = `排名奖励${data.rank ? `：${data.rank}` : ''}`;
    } else {
        text = `${val}${type ? ` ${type}` : ''}`.trim();
    }
    if (data.label) text += ` · ${data.label}`;
    return text || '已领取';
}
function pgCalendarParse(html, fallbackDay) {
    const raw = String(html || '');
    const doc = new DOMParser().parseFromString(raw, 'text/html');
    // 1) Vue 组件 <calendar :today :opened-days>（NordicBytes 风格）
    const cal = doc.querySelector('calendar');
    let opened = [];
    let attrDay = 0;
    if (cal) {
        try { opened = JSON.parse((cal.getAttribute(':opened-days') || '[]').replace(/&quot;/g, '"')) || []; } catch (e) {}
        attrDay = Number(cal.getAttribute(':today')) || 0;
    }
    // 2) Peergarden 是 Livewire 站点：从 wire:snapshot 里读 today / opened_days。
    const wire = doc.querySelector('[wire\\:snapshot]');
    let wireDay = 0, wireOpened = [];
    if (wire) {
        try {
            const snap = (wire.getAttribute('wire:snapshot') || '').replace(/&quot;/g, '"').replace(/&#039;/g, "'");
            const m1 = snap.match(/"today"\s*:\s*(\d+)/i);
            if (m1) wireDay = Number(m1[1]);
            const m2 = snap.match(/"opened[_-]?days"\s*:\s*(\[[^\]]*\])/i);
            if (m2) wireOpened = JSON.parse(m2[1]) || [];
        } catch (e) {}
    }
    // 3) 「Open now」按钮所在格子 —— 用户明确要求点/认今天的那一格，最可靠。
    let buttonDay = 0;
    const openBtn = [...doc.querySelectorAll('button, a, [role="button"], [wire\\:click]')]
        .find(el => /open\s*(now|it|gift)|\bnyisd\s*meg\b|megnyitás/i.test(
            (el.textContent || '') + ' ' + (el.getAttribute('wire:click') || '')));
    if (openBtn) {
        let node = openBtn;
        for (let i = 0; i < 5 && node; i++, node = node.parentElement) {
            const attr = node.getAttribute && (node.getAttribute('data-day') || node.getAttribute('data-gift-day'));
            const m = attr && String(attr).match(/\b(\d{1,2})\b/);
            const own = !attr && (node.textContent || '').match(/(?:^|\s)(\d{1,2})(?:\.|\s|$)/);
            const n = m ? Number(m[1]) : (own ? Number(own[1]) : 0);
            if (n >= 1 && n <= 24) { buttonDay = n; break; }
        }
    }
    // 4) 页面文本兜底：Today / Mai / Nap 后面的数字（匈牙利/英语日历常见）
    let textDay = 0;
    const tm = (doc.body?.textContent || '').match(/(?:today|mai|nap)\D{0,20}\b(\d{1,2})\b/i);
    if (tm) textDay = Number(tm[1]);
    // 用户要求：12 月 3 日就认第 3 天。
    // 优先级 Open now 按钮所在格 > 页面组件 > Livewire > 文本 > 本地时区。
    const day = [buttonDay, attrDay, wireDay, textDay].find(d => d >= 1 && d <= 24) || fallbackDay;
    const tile = [...doc.querySelectorAll('.calendar-tile, [data-day], [data-gift-day]')].find(t => {
        const num = (t.getAttribute('data-day') || t.getAttribute('data-gift-day') ||
            (t.querySelector('.calendar-tile-num')?.textContent || '') || '').trim();
        return num === String(day) || (t.textContent || '').trim().startsWith(String(day) + '.');
    });
    const allOpened = [...opened, ...wireOpened];
    const openedDay = allOpened.find(x => Number(x.day) === day || Number(x) === day);
    // 只要页面像日历就算识别成功；即使识别失败也不再直接 skip ——
    // API 直领只依赖 XSRF + day，绝不能因为 DOM 假设不匹配而放弃发请求。
    const looksCalendar = !!cal || !!wire || !!tile || /\bcalendar\b|napt[aá]r/i.test(raw) || /open\s*now/i.test(raw);
    return {
        day, hasCalendar: looksCalendar,
        opened: !!openedDay || !!tile?.classList.contains('is-opened'),
        rewardText: openedDay ? pgFormatReward(openedDay) : '',
    };
}
async function pgReadCalendar() {
    if (HOST === PG_HOST && location.pathname === PG_CALENDAR_PATH) {
        return { html: document.documentElement.outerHTML };
    }
    const res = await robustFetch(`https://${PG_HOST}${PG_CALENDAR_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${PG_HOST}/`,
        },
        // 2026-12-23：缩短单次超时，避免流水线附加任务撞上看门狗
        timeout: 10000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return { html };
}
async function pgOpenGift(day, cookieToken, metaToken) {
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json',
        'Origin': `https://${PG_HOST}`,
        'Referer': `https://${PG_HOST}${PG_CALENDAR_PATH}`,
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
    };
    if (cookieToken) headers['x-xsrf-token'] = cookieToken;
    if (metaToken) headers['X-CSRF-TOKEN'] = metaToken;
    return robustFetch(`https://${PG_HOST}${PG_CALENDAR_PATH}`, {
        method: 'POST', credentials: 'include', headers,
        data: JSON.stringify({ day }),
        timeout: 10000,
    }, 0, 1);
}
async function pgCalendarClaim() {
    if (!pgCalendarInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    let refreshOnly = false;
    if (pgCalendarDone()) {
        let r = GM_getValue(PG_CALENDAR_LAST_REWARD_KEY, '');
        // 旧版把 TOKEN/INVITE 等计数奖励当字节算，缓存里可能留着「0 GB TOKEN」；
        // 清掉后往下走一次页面读取，用新格式化回填正确数值（只读，不重复 POST）。
        if (/\bGB\s+(?:TOKEN|INVITE|BON|COINS|VOUCHER|FREELEECH|RANK)\b/i.test(r)) {
            GM_setValue(PG_CALENDAR_LAST_REWARD_KEY, '');
            r = '';
            refreshOnly = true;
        }
        if (r) return { status: 'already', message: `圣诞日历：今日已领（${r}）` };
    }
    if (!refreshOnly && pgCalendarCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const page = await pgReadCalendar();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const state = pgCalendarParse(page.html, pgCalendarDay());
    const day = state.day;
    const known = state.rewardText;
    log(`[PGCal] 日历解析 day=${day} opened=${state.opened} hasCalendar=${state.hasCalendar} from=${HOST === PG_HOST && location.pathname === PG_CALENDAR_PATH ? '当前页DOM' : 'GET抓取'}`);
    if (state.opened) {
        markDayDone(PG_CALENDAR_LAST_DATE_KEY, PG_HOST, pgCalendarToday());
        if (known) GM_setValue(PG_CALENDAR_LAST_REWARD_KEY, known);
        return { status: 'already', message: `圣诞日历：今日已领${known ? `（${known}）` : ''}` };
    }
    if (!state.hasCalendar) log('[PGCal] 未识别到日历组件，仍按当天日期尝试 POST（不再静默跳过）');

    let cookieToken = pgXsrfFromCookie();
    let metaToken = pgCsrfFromHtml(page.html);
    if (!cookieToken && !metaToken) return { status: 'failed', message: '未找到 XSRF Token，请先打开 Peergarden 日历页' };
    log(`[PGCal] 提交 POST /games/calendar {day:${day}} token=${cookieToken ? 'cookie' : (metaToken ? 'meta' : 'none')}`);
    bumpRetryFail(PG_CALENDAR_ATTEMPT_KEY);
    try {
        let res = await pgOpenGift(day, cookieToken, metaToken);
        if (res.status === 419 || res.status === 403) {
            // Token 过期：重读页面取新 CSRF，只重试一次。
            const again = await pgReadCalendar();
            if (!again.auth && !again.error && !again.maintenance) {
                cookieToken = pgXsrfFromCookie() || cookieToken;
                metaToken = pgCsrfFromHtml(again.html) || metaToken;
                res = await pgOpenGift(day, cookieToken, metaToken);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null, raw = '';
        try { raw = (await res.text()).trim(); if (raw) data = JSON.parse(raw); } catch (e) {}
        log(`[PGCal] POST 回执 HTTP ${res.status} ${raw.slice(0, 160)}`);
        const message = String((data && (data.message || data.error)) || '').trim();
        if (res.ok && data && (data.day != null || data.reward_type || data.value != null)) {
            const shown = pgFormatReward(data) || `第 ${day} 天礼物`;
            markDayDone(PG_CALENDAR_LAST_DATE_KEY, PG_HOST, pgCalendarToday());
            GM_setValue(PG_CALENDAR_LAST_REWARD_KEY, shown);
            bumpRetryFail(PG_CALENDAR_ATTEMPT_KEY);
            return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
        }
        if (/already|claimed|tomorrow|opened|已领|已经/i.test(message)) {
            markDayDone(PG_CALENDAR_LAST_DATE_KEY, PG_HOST, pgCalendarToday());
            GM_setValue(PG_CALENDAR_LAST_REWARD_KEY, message || `第 ${day} 天礼物`);
            return { status: 'already', message: `圣诞日历：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? `：${message}` : ''}` };
        return { status: 'failed', message: `无法解析领取响应${raw ? `：${raw.slice(0, 120)}` : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnPeergardenCalendar = guardLogin(pgCalendarClaim);

// 短冷却：仅挡住「点击 → POST 回执渲染」这一瞬间的重复提交，60 秒后允许自愈重试。
// 注意：绝不能用「当日一次性锁」——一旦某次 POST 因网络/CSRF/页面慢没成功，
// 当天就再也不会点按钮，这正是 11.0.16~11.0.18 反复刷新却领不到的根因。
const RETROTOON_SUBMIT_KEY = 'pt_retrotoon_submit_pending_v1';
const RETROTOON_RETRY_MS = 60 * 1000;

// 2026-12-12：站点安全令牌失效回执（⚠ Security Error / Invalid security token）。
// 该回执页既不渲染签到按钮也不渲染日历格，旧逻辑会把它误判成「今日已领取」而永不重试。
// 实测 POST 同时带了两个 PHPSESSID（旧 Cookie 未清），服务端校验的 session 与发 token 的 session 不一致。
const RETRO_CSRF_RETRY_KEY = 'pt_retro_csrf_retry_v1';
const RETRO_CSRF_RETRY_TTL = 10 * 60 * 1000;
function retroSecurityError() {
    const text = document.body?.innerText || document.body?.textContent || '';
    return /Invalid\s+security\s+token|Security\s+Error/i.test(text);
}
/** 每项任务只允许自动刷新重试一次；返回 true 表示这次可以重试。 */
function retroCsrfRetryAllowed(kind) {
    try {
        const key = RETRO_CSRF_RETRY_KEY + '_' + kind;
        const rec = JSON.parse(sessionStorage.getItem(key) || 'null');
        if (rec && Date.now() - Number(rec.ts || 0) < RETRO_CSRF_RETRY_TTL && Number(rec.n || 0) >= 1) return false;
        sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), n: Number((rec && rec.n) || 0) + 1 }));
        return true;
    } catch (e) { return false; }
}
function retroCsrfRetryResult(kind, taskName) {
    return {
        status: 'failed',
        message: `${taskName}失败：站点安全令牌反复失效（Cookie 冲突？请清除 retrotoon.world Cookie 后重试）`,
    };
}

const parseCzBalance = t => parseFloat(String(t || '').replace(/,/g, '')) || 0;
function getCzCurrentBalance() {
    const g = document.querySelector('.gift-hero .balance b');
    if (g) return parseCzBalance(g.textContent);
    const s = document.querySelector('.cz-stats a[href="bonus.php"] b');
    return s ? parseCzBalance(s.textContent) : 0;
}
function buildCzMessage(beforeBal) {
    const after = getCzCurrentBalance();
    if (beforeBal != null && after > 0 && after >= beforeBal) {
        const diff = after - beforeBal;
        if (diff > 0) return `${diff.toFixed(2)} bonus points`;
    }
    return '今日礼物已领取';
}
function getSeedcoreBalance() {
    const clean = el => {
        if (!el) return 0;
        const c = el.cloneNode(true);
        const i = c.querySelector('i');
        if (i) i.remove();
        return parseFloat(String(c.textContent).replace(/[,\s]/g, '')) || 0;
    };
    return {
        pts: clean(document.querySelector('.ratio-bar__points a')),
        tok: clean(document.querySelector('.ratio-bar__tokens a')),
    };
}
/** 气泡奖励跨标签页/跨小时持久化：只按站点当天有效，避免被后续签到结果覆盖 */
function readSeedcoreBubbleReward() {
    const r = GM_getValue(SEEDCORE_BUBBLE_REWARD_KEY, null);
    if (!r || r.day !== getSiteToday('seedcore.net') || !r.text) return '';
    return r.text;
}
function saveSeedcoreBubbleReward(text) {
    if (!text) return;
    GM_setValue(SEEDCORE_BUBBLE_REWARD_KEY, { day: getSiteToday('seedcore.net'), text, ts: Date.now() });
    addCollectedReward('seedcore.net', 'bubble', text);
}

function buildSeedcoreBubbleMessage() {
    let before = gmGet(SEEDCORE_BUBBLE_BEFORE, TTL_SNAPSHOT);
    if (!before || typeof before !== 'object' || before.pts === undefined) {
        try {
            const raw = sessionStorage.getItem(SEEDCORE_BUBBLE_BEFORE);
            if (raw) {
                const { v, ts } = JSON.parse(raw);
                if (v && ts && Date.now() - ts < TTL_SNAPSHOT && v.pts !== undefined) before = v;
            }
        } catch (e) {}
    }
    if (!before || typeof before !== 'object' || before.pts === undefined) return '';
    const dateBefore = gmGet(SEEDCORE_DATE_BEFORE, TTL_SNAPSHOT);
    const final = getSeedcoreBalance();
    let bubblePts, bubbleTok;
    if (dateBefore && typeof dateBefore === 'object' && dateBefore.pts !== undefined) {
        bubblePts = Math.round((dateBefore.pts || 0) - (before.pts || 0));
        bubbleTok = Math.round((dateBefore.tok || 0) - (before.tok || 0));
    } else {
        bubblePts = Math.round((final.pts || 0) - (before.pts || 0));
        bubbleTok = Math.round((final.tok || 0) - (before.tok || 0));
    }
    const parts = [];
    const push = (label, pts, tok) => {
        if (pts <= 0 && tok <= 0) return;
        const sub = [];
        if (pts > 0) sub.push(`${pts} 魔力`);
        if (tok > 0) sub.push(`${tok} 免费令`);
        parts.push(`${label}：+${sub.join(' + ')}`);
    };
    push('气泡', bubblePts, bubbleTok);
    const computed = parts.join(' · ');
    if (computed) {
        saveSeedcoreBubbleReward(computed);
        return computed;
    }
    // 快照过期（跨小时/重新打开标签页）时，用当天持久化的气泡结果兜底
    return readSeedcoreBubbleReward();
}

// ============================================================
// 长期跳过表（刮刮卡 / 小游戏类「非奖励格」活动）—— 2026-12-12
// ------------------------------------------------------------
// 背景：samaritano.cc 的 /events/14 是「Raspadinha Samaritano」刮刮卡，
// 有效期 2026-01-28 ~ 2030-01-30，每天都会被 checkEventList 判成「今日活动」。
// 但它不是奖励格：页面会 302 到站点自己的游戏页 /raspadinha，
// 每打开一次就触发一次登录 → 反复登录 → 站点限制。
// 2026-12-11 那版「当日跳过缓存」每天失效（次日/跨年后又被捡起来），
// 必须改成长期表（按 host 存路径集合），并让列表页 / 探针 / 页内三处共用。
const EVENT_SKIP_PREFIX = 'pt_event_skip_v1_';
const EVENT_SKIP_LANDING_PREFIX = 'pt_event_skip_landing_v1_';
// 全局默认的小游戏活动名特征（列表页锚文本命中即长期跳过）。
// 刻意收得很紧：只认「刮刮卡」语义，不误伤 Loteria / Giveaway / Raffle 等正常奖励。
const DEFAULT_GAME_ACTIVITY_NAMES = ['raspadinha', 'scratch card', 'scratchcard', '刮刮卡', '刮奖'];
// 「仍属活动体系」的落地路径：这些路径不算游戏页（避免把正常跳转误判成小游戏）
const ACTIVITYISH_PATH_RE = /^\/(event|events|giveaway|giveaways|prize|prizes|reward|rewards|daily|bonus|check-?in|sign-?in|spin|raffle|lottery|loteria)/i;

const _gmArr = key => { try { const v = GM_getValue(key, null); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : null; } catch (e) { return null; } };
const _gmSetArr = (key, arr) => { try { GM_setValue(key, [...new Set(arr)]); } catch (e) {} };

/** 站点配置里写死的跳过路径（dist/pt-config.js 的 skipEventPaths），最优先、最可靠 */
function getConfiguredSkipPaths(host) {
    const cfg = (ALL_KNOWN_SITES && ALL_KNOWN_SITES[host]) || {};
    if (!Array.isArray(cfg.skipEventPaths)) return [];
    return cfg.skipEventPaths
        .filter(p => typeof p === 'string' && p)
        .map(p => { try { return new URL(p, 'https://x').pathname.replace(/\/+$/, '') || '/'; } catch (e) { return p.replace(/\/+$/, '') || '/'; } });
}

/** 站点专属的小游戏活动名正则（可用 pt-config.js 的 gameActivityNames 覆盖默认） */
function gameActivityNamePattern(host) {
    const cfg = (ALL_KNOWN_SITES && ALL_KNOWN_SITES[host]) || {};
    const names = (Array.isArray(cfg.gameActivityNames) && cfg.gameActivityNames.length)
        ? cfg.gameActivityNames : DEFAULT_GAME_ACTIVITY_NAMES;
    const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { return new RegExp(names.map(esc).join('|'), 'i'); } catch (e) { return /(?!)/; }
}

/** 读取该站长期跳过的活动路径（配置 ∪ 运行期发现 ∪ 旧版当日缓存） */
function getEventSkipPaths(host) {
    const set = new Set();
    getConfiguredSkipPaths(host).forEach(p => set.add(p));
    (_gmArr(EVENT_SKIP_PREFIX + host) || []).forEach(p => set.add(p.replace(/\/+$/, '') || '/'));
    // 兼容 2026-12-11 的「当日跳过」缓存：把今天仍有效的旧记录并进来
    try {
        const legacy = GM_getValue('pt_scratch_skip_v1_' + host, null);
        if (legacy && legacy.day === new Date().toISOString().slice(0, 10) && Array.isArray(legacy.paths)) {
            legacy.paths.forEach(p => { if (typeof p === 'string') set.add(p.replace(/\/+$/, '') || '/'); });
        }
    } catch (e) {}
    return [...set];
}

/** 把活动路径写入长期跳过表（跨天、跨年都有效） */
function addEventSkipPath(host, path, reason) {
    if (!host || !path) return;
    const norm = String(path).replace(/\/+$/, '') || '/';
    const list = _gmArr(EVENT_SKIP_PREFIX + host) || [];
    if (list.includes(norm)) return;
    list.push(norm);
    _gmSetArr(EVENT_SKIP_PREFIX + host, list);
    try { GM_deleteValue('pt_scratch_skip_v1_' + host); } catch (e) {}
    log(`[Skip] ${host} ${norm} 长期跳过${reason ? '（' + reason + '）' : ''}`);
}

/** 记录游戏落地页（如 /raspadinha），页内自愈时用来识别「又跳到游戏页了」 */
function addEventSkipLanding(host, landingPath) {
    if (!host || !landingPath) return;
    const list = _gmArr(EVENT_SKIP_LANDING_PREFIX + host) || [];
    if (!list.includes(landingPath)) { list.push(landingPath); _gmSetArr(EVENT_SKIP_LANDING_PREFIX + host, list); }
}
function getEventSkipLandings(host) { return _gmArr(EVENT_SKIP_LANDING_PREFIX + host) || []; }

/** 该活动路径是否在长期跳过表里（刮刮卡等非奖励格活动） */
function isEventPathSkipped(host, path) {
    if (!path) return false;
    return getEventSkipPaths(host).includes(String(path).replace(/\/+$/, '') || '/');
}

function checkEventList(doc, host) {
    const anyDateRe = new RegExp(`\\b(${MONTH_ABBR.join('|')})\\s*\\d+|${MONTH_CN.join('|')}\\s*\\d{1,2}日?|\\d{1,2}\\s*月\\s*\\d{1,2}日?`, 'i');
    // 每个候选日期一套 "Nov 14" / "14 Nov" / "Nov 14th" 正则
    // 2026-12-22：补中文本地化日期（12月20日 / 十二月20日 / 20日），与 findTodayArticle 口径一致。
    // 此前列表页只认英文月缩写，中文界面站（torrent.desi 等）会把今日活动误判成「已全部过期」。
    const mats = siteTodayCandidates(host).map(date => {
        const [, m, d] = date.split('-').map(Number);
        const mon = MONTH_ABBR[m - 1];
        const cn = MONTH_CN[m - 1];
        return {
            date,
            re: [new RegExp(`\\b${mon}\\s*${d}(?:st|nd|rd|th)?\\b`, 'i'),
                 new RegExp(`\\b${d}(?:st|nd|rd|th)?\\s*${mon}\\b`, 'i'),
                 new RegExp(`${m}\\s*月\\s*${d}\\s*日?`),
                 new RegExp(`${cn}\\s*${d}\\s*日?`)],
        };
    });
    const isToday = text => mats.some(x => x.re.some(re => re.test(text)));
    const inRange = (start, end) => mats.some(x => x.date >= start && x.date <= end);
    const isFuture = start => mats.every(x => start > x.date);

    let hasAnyEvent = false, hasFuture = false;
    const todayPaths = [], allPaths = new Set();
    // 2026-12-12：长期跳过表（刮刮卡等「非奖励格」活动）+ 小游戏名称特征
    const skipPaths = getEventSkipPaths(host);
    const gameNameRe = gameActivityNamePattern(host);
    let skippedGame = 0;

    for (const a of doc.querySelectorAll('a[href*="/events/"], a[href*="/giveaways/"]')) {
        const rawHref = a.getAttribute('href');
        if (!rawHref) continue;
        let p = rawHref;
        try { p = new URL(rawHref, location.origin).pathname; } catch (e) {}
        const match = p.match(ACTIVITY_PATH_RE);
        if (!match) continue;
        const path = `/${match[1]}/${match[2]}`;
        // 已在长期跳过表（站点配置 / 运行期发现）→ 直接剔除，不再探测、不再开 tab
        if (skipPaths.includes(path)) { hasAnyEvent = true; skippedGame++; continue; }
        // 名称特征命中（刮刮卡语义）→ 写入长期表并剔除（只认刮刮卡词，不误伤 Loteria 等）
        const linkText = (a.textContent || '').replace(/\s+/g, ' ').trim();
        if (linkText && gameNameRe.test(linkText)) {
            addEventSkipPath(host, path, `名称「${linkText}」命中小游戏特征`);
            skipPaths.push(path);
            hasAnyEvent = true; skippedGame++;
            continue;
        }
        allPaths.add(path);

        const container = a.closest('tr') || a.closest('li') || a.closest('div') || a.parentElement;
        if (!container) continue;
        const text = container.textContent || '';
        const times = [...container.querySelectorAll('time[datetime]')].map(t => t.getAttribute('datetime') || '');

        if (times.length) {
            hasAnyEvent = true;
            const start = times[0].slice(0, 10);
            const end = (times[1] || '').slice(0, 10);
            if (end) {
                if (start && inRange(start, end)) todayPaths.push(path);
                else if (start && isFuture(start)) hasFuture = true;
            } else if (mats.some(x => start.startsWith(x.date))) todayPaths.push(path);
            else if (isFuture(start)) hasFuture = true;
        } else if (isToday(text)) {
            hasAnyEvent = true;
            todayPaths.push(path);
        } else if (anyDateRe.test(text)) {
            hasAnyEvent = true;
        }
    }

    // 兜底：页面完全没有活动链接（纯卡片渲染）
    if (!allPaths.size) {
        if (ACTIVITY_PATH_RE.test(location.pathname)) {
            if (doc.querySelector(SEL_UNCLAIMED)) return { paths: [location.pathname], source: 'local-hint' };
        } else if (isToday(doc.body?.innerText || '')) {
            return { paths: ['/events'], source: 'remote-hint' };
        }
    }

    // 2026-12-12：剔除长期跳过的路径（刮刮卡等），避免反复探测/反复登录（samaritano.cc）
    const keep = p => !skipPaths.includes(p);
    const todayKept = todayPaths.filter(keep);
    if (hasAnyEvent) {
        if (todayKept.length) return { paths: todayKept, source: 'remote-hint' };
        if (hasFuture) return { status: 'notopen', message: '今日无活动，有未来预告' };
        if (skippedGame) return { status: 'notopen', message: '今日活动仅为刮刮卡类游戏，已跳过' };
        return { status: 'inactive', message: '活动已全部过期' };
    }
    const allKept = [...allPaths].filter(keep);
    if (allKept.length) return { paths: allKept, source: 'remote-hint' };
    return { status: 'inactive', message: '活动列表为空' };
}

const ACTIVITY_ICON_RE = /\bfa-(gift|calendar|calendar-star|calendar-check|calendar-day|star|bell|coin|coins|trophy|award|check-circle|hand-holding-heart|seedling)\b/i;
const ACTIVITY_ANIM_RE = /\b(fa-beat|fa-beat-fade|fa-fade|fa-pulse|fa-spin|fa-bounce|fa-shake|animate-pulse|animate-bounce|animate-ping|blink|pulse-dot|dot-blink)\b/i;
const ACTIVITY_HREF_RE = /\/(events?|giveaways?|daily|reward|bonus|check-?in|sign-?in|gift|claim|attendance)\b/i;
const ACTIVITY_NEGATIVE_RE = /(admin|staff|moderat|manage|dashboard|acp|mcp|control-?panel|notification|message|conversation|inbox|ticket|support|donate|公告|通知|消息|私信|工单|悬赏|request)/i;
const ACTIVITY_TEXT_HINTS = ['每日奖励','每日签到','签到','每日礼物','领取奖励','活动','Daily Reward','Daily Login','Daily Bonus','Daily Gift','Claim','Claim Reward','Check-in','Check in','Attendance'];
const scoreHint = r => (r.includes('svg-animate') ? 10 : 0) + (r.includes('text') ? 8 : 0) + (r.includes('icon') ? 5 : 0)
    + (r.includes('child-anim') ? 4 : 0) + (r.includes('self-anim') ? 4 : 0) + (r.includes('href') ? 3 : 0) + (r.includes('badge') ? 2 : 0);

function hintToEventPath(hint, base = location.origin) {
    if (!hint) return null;
    const raw = typeof hint === 'string' ? hint : (hint.href || hint.getAttribute?.('href') || '');
    if (!raw) return null;
    let u, baseOrigin;
    try { u = new URL(raw, base); baseOrigin = new URL(base).origin; } catch (e) { return null; }
    if (u.origin !== baseOrigin) return null;
    const m = u.pathname.match(ACTIVITY_PATH_RE);
    return m ? `/${m[1]}/${m[2]}` : null;
}

function detectActivityHints(root, base = location.origin) {
    const hits = new Map();
    let host = HOST;
    try { host = new URL(base).hostname.replace(/^www\./, ''); } catch (e) {}
    const siteCfg = ALL_KNOWN_SITES[host];
    if (siteCfg && siteCfg.activitySelector) {
        const el = root.querySelector(siteCfg.activitySelector);
        if (el) {
            const a = el.closest('a[href]') || (el.tagName === 'A' ? el : null);
            if (a) return [{ href: a.getAttribute('href'), base, reasons: ['site-custom'], score: 100, el: a }];
        }
    }
    let baseOrigin = location.origin;
    try { baseOrigin = new URL(base).origin; } catch (e) {}
    for (const a of root.querySelectorAll('a[href]')) {
        const href = a.getAttribute('href') || '';
        let absHref = '';
        try { absHref = new URL(href, base).href; } catch (e) { continue; }
        if (!absHref.startsWith(baseOrigin)) continue;
        const cls = a.getAttribute('class') || '';
        if (ACTIVITY_NEGATIVE_RE.test(href) || ACTIVITY_NEGATIVE_RE.test(cls)) continue;
        const inNav = !!a.closest('header, nav, .top-nav, .sidebar, aside, .menu, .navbar, .secondary-nav, .breadcrumbsV2, .navigation');
        const hrefMatch = ACTIVITY_HREF_RE.test(href);
        if (!inNav && !hrefMatch) continue;
        const reasons = [];
        if (a.querySelector('svg animate, svg animateTransform')) reasons.push('svg-animate');
        if (ACTIVITY_ANIM_RE.test(cls)) reasons.push('self-anim');
        for (const child of a.querySelectorAll('*')) {
            if (ACTIVITY_ANIM_RE.test(child.getAttribute('class') || '')) { reasons.push('child-anim'); break; }
        }
        if (a.querySelector('.badge, .dot, .indicator, .unread, [class*="badge"], [class*="dot"]')) reasons.push('badge');
        if (a.querySelector('i, svg, img') && (ACTIVITY_ICON_RE.test(a.innerHTML) || ACTIVITY_ICON_RE.test(cls))) reasons.push('icon');
        const textLower = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
        if (ACTIVITY_TEXT_HINTS.some(t => textLower.includes(t.toLowerCase()))) reasons.push('text');
        if (hrefMatch && inNav) reasons.push('href');
        if (reasons.length) {
            const prev = hits.get(absHref);
            if (!prev || prev.reasons.length < reasons.length) hits.set(absHref, { href: absHref, base, reasons, el: a });
        }
    }
    return [...hits.values()].map(h => ({ ...h, score: scoreHint(h.reasons) })).sort((a, b) => b.score - a.score);
}

function matchRewardTextScore(linkText, patterns) {
    const txt = (linkText || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!txt) return 0;
    let best = 0;
    for (const p of patterns) {
        const pat = p.toLowerCase();
        if (txt === pat) return 3;
        if (txt.startsWith(pat + ' ') || txt.endsWith(' ' + pat)) best = Math.max(best, 2);
        if (txt.includes(pat)) best = Math.max(best, 1);
    }
    return best;
}

// ==========================================
// 探测层
// ==========================================
/**
 * /events/N（或 /giveaways/N）被 302 到站点自带的独立游戏页 → 长期跳过。
 * 2026-12-12：samaritano.cc 的 /events/14（Raspadinha 刮刮卡）→ /raspadinha。
 * 这类页面不是奖励格，打开它只会触发反复登录 → 站点限制。
 * ⚠️ 必须在 diagnoseResponse 之前判定：跳游戏页往往同时带着 404 / 登录页特征，
 * 若先跑 diagnoseResponse 会被提前判成 auth / inactive，永远等不到跳过逻辑
 * （这正是 2026-12-11 那版「当日跳过缓存」从来没被写进去的原因）。
 */
function detectActivityGameJump(reqUrl, res, host) {
    if (!res) return null;
    let reqPath = '';
    try { reqPath = (new URL(reqUrl).pathname || '').replace(/\/+$/, '') || '/'; } catch (e) { return null; }
    if (!ACTIVITY_PATH_RE.test(reqPath)) return null;          // 只针对 /events/N、/giveaways/N
    const finalUrl = res.finalUrl || res.url || '';
    if (!finalUrl) return null;
    let finalPath = '';
    try { finalPath = (new URL(finalUrl).pathname || '').replace(/\/+$/, '') || '/'; } catch (e) { return null; }
    if (!finalPath || finalPath === reqPath) return null;      // 没有真正跳走
    if (ACTIVITY_PATH_RE.test(finalPath)) return null;         // 仍在活动体系内（/events/N → /giveaways/N）
    if (ACTIVITY_LIST_RE.test(finalPath)) return null;         // 跳回活动列表
    if (ACTIVITYISH_PATH_RE.test(finalPath)) return null;      // 跳到别的活动页（/event/14、/loteria…）→ 不误判
    if (LOGIN_PATH_RE.test(finalPath)) return null;            // 跳登录 = 需要登录，不是游戏
    if (ADMIN_PATH_RE.test(finalPath)) return null;            // 跳后台
    if (finalPath === '/') return null;                        // 跳首页 = 活动下线，不算游戏
    addEventSkipPath(host, reqPath, `重定向到游戏页 ${finalPath}`);
    addEventSkipLanding(host, finalPath);
    return { status: { status: 'skip', message: `活动页重定向到游戏页 ${finalPath}，已跳过` } };
}

async function loadEventPage(fetcher, url, host, opts) {
    let res;
    try { res = await fetcher(url, opts); }
    catch (e) { return { netError: e }; }
    // 先读 body 再单点判定：未登录站可能把详情页返回 404 且 body 是登录页。
    let html = '';
    try { html = await res.text(); } catch (e) {}
    // 2026-12-12：先判「跳游戏页」，再跑 diagnoseResponse（否则永远被 auth/404 抢先）
    const gameJump = detectActivityGameJump(url, res, host);
    if (gameJump) return gameJump;
    const bad = diagnoseResponse(res, html, host, url);
    if (bad) {
        if (bad.code === 'HTTP_429') return { status: { ...bad, rateLimited: true } };
        if (/^HTTP_\d+$/.test(bad.code || '') && !res.ok) return { httpError: true, httpStatus: res.status, status: bad };
        return { status: bad };
    }
    if (res.redirected && ADMIN_PATH_RE.test(new URL(res.url || res.finalUrl).pathname)) {
        return { status: { status: 'skip', message: '详情页被重定向到后台' } };
    }
    // 2026-12-12：兜底——页面本身就是游戏页（标题/头部含刮刮卡语义，且完全没有奖励格 DOM）
    // 旧版那套「刮刮卡组件类名」猜测标记是未经验证的（真实页面根本没有那些类名），已弃用；
    // 现在以「重定向到游戏页」为主信号，这里只做最后一次兜底。
    if (/(scratch[\s_-]?card|raspadinha|刮刮卡)/i.test(html.slice(0, 4000)) && !/events__prize/.test(html)) {
        try {
            const path = new URL(url).pathname;
            addEventSkipPath(host, path, '页面为刮刮卡游戏页');
            return { status: { status: 'skip', message: '刮刮卡游戏已跳过（不影响其他 /events）' } };
        } catch (e) {}
    }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const article = findTodayArticle(doc, host);
    return { html, doc, article, state: articleState(article) };
}

async function refreshTokenFrom(url) {
    try {
        const res = await robustFetch(url, { timeout: 6000 });
        if (!res.ok) return null;
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        const input = doc.querySelector('form[action*="/claims"] input[name="_token"]') || doc.querySelector('meta[name="csrf-token"]');
        return input ? (input.value || input.content || null) : null;
    } catch (e) { return null; }
}

async function postClaimToken(postUrl, token, referer) {
    try {
        return await robustFetch(postUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Referer': referer,
                // 2026-12-22：必须带 Origin。浏览器原生表单 POST 会自动携带 Origin，
                // 而 GM_xhr 不会；实测（pt-reward-log-2026-12-22-03-53-56）缺 Origin 的
                // /claims POST 在 25+ 个 UNIT3D 站全部 HTTP 405（45 次 / 0 成功），
                // 而各专用站点 POST（显式带 Origin）全部正常。带上了同源/目标源 Origin
                // 之后与原生表单一致，可恢复「后台极速领取」能力，省去每次开 tab。
                'Origin': new URL(postUrl, location.href).origin,
            },
            data: `_token=${encodeURIComponent(token)}`,
            timeout: DIRECT_CLAIM_TIMEOUT,
        });
    } catch (e) {
        log(`[Claim] POST 异常: ${e.message || e}`);
        return null;
    }
}

async function submitClaimPost(action, token, referer, refreshToken) {
    const postUrl = new URL(action, location.origin).href;
    let res = await postClaimToken(postUrl, token, referer);
    if (res && res.status === 419) {
        log('[Claim] 419 会话过期，刷新 Token 重试…');
        const fresh = await refreshToken().catch(() => null);
        if (fresh) {
            res = await postClaimToken(postUrl, fresh, referer);
            log(`[Claim] 使用新 Token 重试结果: ${res ? res.status : 'no-response'}`);
        }
    }
    if (!res) { log(`[Claim] POST ${postUrl} 无响应`); return { ok: false, status: 0 }; }
    if (res.status === 429) return { ok: false, status: 429, rateLimited: true };
    if (!res.ok) { log(`[Claim] POST ${postUrl} → HTTP ${res.status}`); return { ok: false, status: res.status }; }

    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');

    const errorCopy = doc.getElementById('ERROR_COPY');
    if (errorCopy && errorCopy.textContent.includes('Event is not active')) {
        return { ok: false, status: res.status, serverError: 'Event is not active' };
    }

    const todayArt = findTodayArticle(doc, HOST);
    const isTodayClaimed = todayArt && todayArt.querySelector('.events__prize-icon--today-claimed');
    if (!isTodayClaimed) log(`[Claim] POST ${postUrl} 返回 ${res.status}，但页面没有"已领"标记（回退整页提交）`);

    return isTodayClaimed ? { ok: true, html } : { ok: false, status: res.status };
}

async function submitFormSafe(form) {
    const action = form.getAttribute('action');
    const tokenInput = form.querySelector('input[name="_token"]');
    if (!action || !tokenInput) return { ok: false };
    return submitClaimPost(action, tokenInput.value, location.href, () => refreshTokenFrom(location.href));
}

async function directClaimFromArticle(base, host, targetPath, article) {
    const form = article.querySelector('form[action*="/claims"]');
    if (!form) return null;
    const action = form.getAttribute('action');
    const tokenInput = form.querySelector('input[name="_token"]');
    if (!action || !tokenInput) return null;
    const referer = `${base}${targetPath}`;
    const res = await submitClaimPost(action, tokenInput.value, referer, () => refreshTokenFrom(referer));
    if (res.rateLimited) return 'rate-limited';
    if (!res.ok) return null;
    const doc = new DOMParser().parseFromString(res.html, 'text/html');
    return { text: messagesOf(findTodayArticle(doc, host)).join('，') };
}

async function probeEventPaths(host, base, allPaths) {
    const paths = allPaths.slice(0, 5);
    const availablePaths = [], alreadyMsgs = [], directRewards = [];
    let hasAlready = false, hasNotopen = false, directClaimedCount = 0, rateLimited = false;
    const details = await Promise.allSettled(paths.map(p =>
        loadEventPage((u, o) => robustFetch(u, o), `${base}${p}`, host, { timeout: 6000 })
        .then(r => {
            if (r.status && r.status.rateLimited) return { targetPath: p, rateLimited: true };
            if (r.status && r.status.status === 'skip') return null;
            // 2026-12-22：区分「页面有标准日历格但无今日格（全 --past，已过期）」与
            // 「页面 DOM 通用探针认不出（自制日历/未渲染）」。前者不应算 available，
            // 否则会白开 tab 且把 inactive 掩盖成可领取（torrent.desi 20 日同类 bug）。
            if (!r.article) {
                const grid = r.doc && r.doc.querySelector('.events__prize, .events__prize-icon');
                return { targetPath: p, unknown: true, hasCalendarGrid: !!grid };
            }
            return { targetPath: p, article: r.article, state: r.state };
        })
    ));
    for (const r of details) {
        if (r.status !== 'fulfilled' || !r.value) continue;
        const v = r.value;
        if (v.rateLimited) { rateLimited = true; log(`[Probe] ${host} 429 限速，跳过本站剩余活动`); break; }
        if (v.unknown) {
            // 有标准日历格却没今日格 → 视为该路径无活动，不进 available
            if (v.hasCalendarGrid) continue;
            availablePaths.push(v.targetPath); continue;
        }
        const { targetPath, article, state } = v;
        if (state === 'unclaimed') {
            const claimed = await directClaimFromArticle(base, host, targetPath, article);
            if (claimed === 'rate-limited') { availablePaths.push(targetPath); break; }
            if (claimed) {
                directClaimedCount++;
                setCachedEventPath(host, targetPath, 'probe-unclaimed');
                if (claimed.text) { directRewards.push(claimed.text); addCollectedReward(host, targetPath, claimed.text); }
                log(`[DirectClaim] ${host} ${targetPath} 后台极速领取成功`);
            } else {
                availablePaths.push(targetPath);
            }
        } else if (state === 'claimed') {
            hasAlready = true;
            const text = messagesOf(article).join('，');
            if (text) { alreadyMsgs.push(text); addCollectedReward(host, targetPath, text); }
        } else if (state === 'future') {
            hasNotopen = true;
        }
    }
    if (availablePaths.length > 0) {
        setPendingEvents(host, availablePaths);
        setCachedEventPath(host, availablePaths[0], 'remote-hint');
        const msg = availablePaths.length > 1 ? `检测到 ${availablePaths.length} 个需开 tab 领取` : '检测到可领取';
        return { status: 'available', message: msg, eventPath: availablePaths[0] };
    }
    if (directClaimedCount > 0 || hasAlready) {
        const parts = [...alreadyMsgs, ...directRewards];
        return {
            status: directClaimedCount > 0 ? 'claimed' : 'already',
            message: parts.join('，') || (directClaimedCount > 0 ? '后台极速领取成功' : '今日已领'),
        };
    }
    if (rateLimited) return { status: 'timeout', message: '探测被限速 (429)，稍后重试' };
    if (hasNotopen) return { status: 'notopen', message: '今日未开放' };
    return { status: 'inactive', message: '无活动可领取' };
}

// ============================================================
// 通用「固定种子 + 动态候选发现」并行探测引擎（2026-12-22）
// 背景：torrent.desi 的 /events/5、/events/6 因列表页日期识别（英文月缩写 / <time>）与
// 详情页口径不一致而漏探。抽象出通用引擎：从一批固定种子路径 + 列表页挖出的 /events/N、
// /giveaways/N 链接汇总候选，全部并行走严格 UNIT3D 判定，多路径奖励合并、无今日格不误报。
// 任何走通用 /events 的 UNIT3D 站都可在 SITE_EVENT_SEEDS 里声明固定种子即可启用。
// ============================================================
// 站点固定种子路径（在列表页日期识别失效时保底直查）。留空则只走列表页动态发现。
const SITE_EVENT_SEEDS = {
    'torrent.desi': ['/events/5', '/events/6'],
};
// 从任意 HTML 挖 /events/N、/giveaways/N 候选（列表页 + 详情页导航栏都适用）
function eventPathsFromHtml(html, host, base = location.origin) {
    const paths = new Set();
    try {
        const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
        const skip = getEventSkipPaths(host);
        for (const a of doc.querySelectorAll('a[href*="/events/"], a[href*="/giveaways/"]')) {
            const raw = a.getAttribute('href');
            if (!raw) continue;
            let p = raw;
            try { p = new URL(raw, base).pathname; } catch (e) { continue; }
            const m = p.match(ACTIVITY_PATH_RE);
            if (!m) continue;
            const path = `/${m[1]}/${m[2]}`;
            if (!skip.includes(path)) paths.add(path);
        }
    } catch (e) {}
    return [...paths];
}
/**
 * 并行探测所有候选活动详情页。
 * @param {string} host 主域（已归一化）
 * @param {string} base 请求基址（含有效登录域）
 * @param {string[]} seeds 固定种子 + 列表页路径（列表页只挖链接、不判日期）
 * @param {object} opts { listPaths, fallback, timeout, maxPaths, listHost }
 *   listPaths: 只用来挖链接的种子路径（不计入详情判定）
 *   fallback: 全部无今日格时的回退 async () => status；默认返回 inactive
 */
async function probeEventPathsDynamic(host, base, seeds, opts = {}) {
    const {
        listPaths = [], fallback = null, timeout = 6000, maxPaths = 5,
        fetcher = (u, o) => robustFetch(u, o, timeout, 1),
    } = opts;
    const fetchOpts = { timeout, fastRetry: true };
    const candidates = new Set(seeds.filter(p => !listPaths.includes(p)));
    const results = [];
    let netErrors = 0, diagStatus = null, firstNetError = null;

    // 1) 固定种子 + 列表页并行拉取；同时从所有响应 HTML 挖候选
    const seedResults = await Promise.all(seeds.map(async p => {
        try {
            const res = await fetcher(`${base}${p}`, fetchOpts);
            let html = '';
            try { html = await res.text(); } catch (e) {}
            return { path: p, res, html };
        } catch (e) { return { path: p, netError: e }; }
    }));
    for (const item of seedResults) {
        if (item.netError) {
            netErrors++;
            if (!firstNetError) firstNetError = item.netError;
            if (!listPaths.includes(item.path)) results.push({ path: item.path, detail: { netError: item.netError } });
            continue;
        }
        const jump = detectActivityGameJump(`${base}${item.path}`, item.res, host);
        if (jump) {
            if (!listPaths.includes(item.path)) results.push({ path: item.path, detail: jump });
            continue;
        }
        const bad = diagnoseResponse(item.res, item.html, host, item.path);
        if (bad) {
            if (['auth', 'ssl', 'maintenance'].includes(bad.status)) diagStatus = bad;
            if (!listPaths.includes(item.path)) results.push({ path: item.path, detail: {
                status: bad, httpError: /^HTTP_\d+$/.test(bad.code || '') && !item.res.ok,
            } });
            continue;
        }
        for (const p of eventPathsFromHtml(item.html, host, base)) candidates.add(p);
        if (!listPaths.includes(item.path)) {
            const doc = new DOMParser().parseFromString(item.html, 'text/html');
            const article = findTodayArticle(doc, host);
            results.push({ path: item.path, detail: { doc, article, state: article ? articleState(article) : 'none' } });
        }
    }
    // 2) 新发现的候选补探（总详情数上限 maxPaths）
    const extra = [...candidates].filter(p => !seeds.includes(p)).slice(0, maxPaths - seeds.filter(p => !listPaths.includes(p)).length);
    const extras = await Promise.all(extra.map(async p => {
        try { return { path: p, detail: await loadEventPage(fetcher, `${base}${p}`, host, fetchOpts) }; }
        catch (e) { return { path: p, detail: { netError: e } }; }
    }));
    results.push(...extras);

    // 3) 汇总：后台直领 / pendingEvents / 奖励合并（严格：无今日格不进 available）
    const availablePaths = [], alreadyMsgs = [], directRewards = [];
    let hasAlready = false, hasNotopen = false, directClaimedCount = 0, rateLimited = false;
    for (const { path, detail } of results) {
        if (detail.netError) { netErrors++; continue; }
        if (detail.status && detail.status.rateLimited) { rateLimited = true; continue; }
        if (detail.httpError || detail.status) {
            if (!detail.httpError) diagStatus = detail.status;
            continue;
        }
        const art = detail.article;
        if (!art) continue; // 无今日格（全 --past / 无活动）→ 不进 available
        const state = articleState(art);
        if (state === 'unclaimed') {
            const claimed = await directClaimFromArticle(base, host, path, art);
            if (claimed === 'rate-limited') { availablePaths.push(path); rateLimited = true; continue; }
            if (claimed) {
                directClaimedCount++;
                setCachedEventPath(host, path, 'probe-unclaimed');
                if (claimed.text) { directRewards.push(claimed.text); addCollectedReward(host, path, claimed.text); }
                log(`[DirectClaim] ${host} ${path} 后台极速领取成功`);
            } else {
                availablePaths.push(path);
            }
        } else if (state === 'claimed') {
            hasAlready = true;
            const text = messagesOf(art).join('，');
            if (text) { alreadyMsgs.push(text); addCollectedReward(host, path, text); }
        } else if (state === 'future') {
            hasNotopen = true;
        }
    }
    if (availablePaths.length) {
        setPendingEvents(host, availablePaths);
        setCachedEventPath(host, availablePaths[0], 'remote-hint');
        return {
            status: 'available',
            message: availablePaths.length > 1 ? `检测到 ${availablePaths.length} 个需开 tab 领取` : '检测到可领取',
            eventPath: availablePaths[0],
        };
    }
    if (directClaimedCount > 0 || hasAlready) {
        const parts = [...alreadyMsgs, ...directRewards];
        return {
            status: directClaimedCount > 0 ? 'claimed' : 'already',
            message: parts.join('，') || (directClaimedCount > 0 ? '后台极速领取成功' : '今日已领'),
        };
    }
    if (rateLimited) return { status: 'timeout', message: '探测被限速 (429)，稍后重试', needsTab: true };
    if (hasNotopen) return { status: 'notopen', message: '今日未开放' };
    if (diagStatus && ['auth', 'ssl', 'maintenance'].includes(diagStatus.status)) return diagStatus;
    if (netErrors === seeds.length) return probeErrorToStatus(firstNetError, host);
    return fallback ? await fallback() : { status: 'inactive', message: '活动列表为空' };
}

const REWARD_TEXT_PATTERNS_DEFAULT = ['Daily Reward'];

function probeErrorToStatus(e, host = HOST) {
    if (e instanceof CFBlockedError) return { status: STATUS.MAINTENANCE, code: e.code, message: e.message };
    if (e instanceof NeedLoginError) return authResult(e.message, e.code);
    if (e instanceof SiteError) return { status: STATUS.FAILED, code: e.code, message: e.message };
    return classifyFetchError(e, host);
}

// ==========================================
// 站点探针：不依赖当前页面 DOM，可在任意站点标签页里远程探测
// ==========================================
/** 统一校验响应：CF → 登录契约 → HTTP → 正文；正常 → {html} */
async function readPage(res, path, host = HOST) {
    // 先读 body 再判 HTTP 状态：未登录时很多站（含 jme-reunit3d.de）把 /events 也返回
    // 404，但 body 其实是登录页。若先按 404 判 inactive，就永远看不到登录页。
    let html = '';
    try { html = await res.text(); } catch (e) {}
    const bad = diagnoseResponse(res, html, host, path);
    if (bad) return { status: bad };
    // 服务端日观测：探测阶段读到的页面统一记录服务端日标识，供日期判定使用。
    // 失败不影响主流程，best-effort。
    try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const mark = detectServerDayMark(doc, host);
        if (mark) noteServerDay(host, mark, 'probe');
    } catch (e) {}
    return { html };
}

/** 列表页 → {result}（有今日活动）/ {list,doc}（无活动，doc 供上层继续找线索）/ {error} */
async function probeEventsList(base, host, path) {
    let res;
    // 常规站点：单次 7s、最多 2 次、短退避；最坏 ~15s，不会吃满 20s 探测预算。
    // jme-reunit3d.de 已知极慢，保留原来的 40s 长超时。
    const slowHost = host === 'jme-reunit3d.de';
    const fetchOpts = slowHost ? { timeout: 40000 } : { timeout: 7000, fastRetry: true };
    try { res = await robustFetch(`${base}${path}`, fetchOpts, 0, slowHost ? 3 : 2); }
    catch (e) { return { error: probeErrorToStatus(e, host) }; }
    const page = await readPage(res, path, host);
    if (page.status) return { error: page.status };
    const doc = new DOMParser().parseFromString(page.html, 'text/html');
    const list = checkEventList(doc, host);
    if (list.paths && list.paths.length) return { result: await probeEventPaths(host, base, list.paths) };
    return { list, doc };
}

/** 详情页探测（可选后台直领）：三个调用分支共用 */
async function probeDetail(base, host, path, { directClaim = false, cacheSource = null } = {}) {
    const detail = await loadEventPage((u, o) => robustFetch(u, o, 0, 2), `${base}${path}`, host,
        host === 'jme-reunit3d.de' ? { timeout: 40000 } : { timeout: 7000, fastRetry: true });
    if (detail.netError) return { status: 'failed', message: 'fetch 详情页超时', eventPath: path };
    if (detail.httpError) return { status: 'failed', message: `GET ${path} → HTTP ${detail.httpStatus}`, eventPath: path };
    if (detail.status) return { ...detail.status, eventPath: path };
    if (!detail.article) return { status: 'inactive', message: '未找到今日格子', eventPath: path };
    if (cacheSource) setCachedEventPath(host, path, cacheSource);
    const text = messagesOf(detail.article).join('，');
    if (detail.state === 'claimed') {
        if (text) addCollectedReward(host, path, text);
        return { status: 'already', message: text || '今日已领', eventPath: path };
    }
    if (detail.state === 'future') return { status: 'notopen', message: '今日未开放', eventPath: path };
    if (detail.state === 'unclaimed' && directClaim) {
        const claimed = await directClaimFromArticle(base, host, path, detail.article);
        if (claimed === 'rate-limited') return { status: 'available', message: '限速，需开 tab', eventPath: path };
        if (claimed) {
            if (claimed.text) addCollectedReward(host, path, claimed.text);
            log(`[DirectClaim] ${host} ${path} 后台极速领取成功`);
            return { status: 'claimed', message: claimed.text || '后台极速领取成功', eventPath: path };
        }
    }
    if (detail.state === 'unclaimed') return { status: 'available', message: '检测到可领取', eventPath: path };
    return { status: 'skip', message: '状态未知', eventPath: path };
}

/** 只关心"有今日活动"的探针（myfunzone / polishtorrent / yu-scene 共用） */
async function probeEventsPage(host, base) {
    const r = await probeEventsList(base, host, '/events');
    return r.result || null;
}

/** znth.cx：活动可能在 /events，也可能在 /giveaways（当前在 /giveaways/7），两条通路并行探测，谁有今日活动就领谁。 */
async function znthProbe() {
    const host = 'znth.cx', base = `https://${host}`;
    // 清除旧版写入的 /events/N 缓存，避免 tab 流程被带回 404 通路。
    const stale = getCachedEventPath(host);
    if (stale && /^\/events\//.test(stale)) clearCachedEventPath(host);
    const results = await Promise.allSettled([
        probeEventsList(base, host, '/events'),
        probeEventsList(base, host, '/giveaways'),
    ]);
    const pick = r => (r.status === 'fulfilled' && r.value && !r.value.error && r.value.result) ? r.value.result : null;
    const hit = pick(results[0]) || pick(results[1]);
    if (hit) return hit;
    // 两条列表都读不到今日活动时，再直查已知的活动详情（GET 页面即自动领取）。
    const detail = await probeDetail(base, host, '/giveaways/7', { cacheSource: 'config' });
    if (/^(already|claimed|available|notopen)$/.test(detail.status || '')) return detail;
    return { status: 'inactive', message: '/events 与 /giveaways 均无今日活动' };
}

// ---- bitporn.eu：2026-12-13 起改为 SvelteKit 新架构，旧 UNIT3D 适配全部作废 ----
// 每日签到：GET /api/daily 读 claimed，未领则 POST /api/daily/claim（body {}），
// 服务端按 UTC 00:00 自动重置 claimed，因此不需要本地日期键缓存。
const BP_HOST = 'bitporn.eu';
const BP_DAILY_PATH = '/arcade/daily';
const BP_API_BASE = `https://${BP_HOST}/api/daily`;
async function bpApi(claim = false) {
    let res;
    try {
        res = await robustFetch(BP_API_BASE + (claim ? '/claim' : ''), {
            method: claim ? 'POST' : 'GET',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-Locale': 'hu',
                'Origin': `https://${BP_HOST}`,
                'Referer': `https://${BP_HOST}${BP_DAILY_PATH}`,
            },
            data: claim ? '{}' : undefined,
            timeout: 10000,
        }, 0, 2);
    } catch (e) { return { error: `调用每日签到 API 失败：${e.message || e}` }; }
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    let text = '';
    try { text = await res.text(); } catch (e) {}
    // 409 = 服务端已领（并发/状态同步延迟），仍解析 JSON 当作已领处理。
    if (!res.ok && res.status !== 409) return { error: `/api/daily${claim ? '/claim' : ''} → HTTP ${res.status}` };
    let data = null;
    try { data = JSON.parse(text); } catch (e) {}
    if (!data || typeof data !== 'object') {
        return { error: text && looksLikeLoginHtml(text) ? '会话已过期，需要重新登录' : '每日签到 API 返回异常' };
    }
    return { data, conflict: res.status === 409 };
}
function bpRewardLabel(d) {
    if (!d) return '';
    const amt = Number(d.amount);
    const kind = String(d.kind || '').toLowerCase();
    const unit = kind === 'bon' ? 'BON' : (kind === 'hnr_token' ? 'H&R 令牌' : kind === 'global_token' ? '全局令牌' : kind === 'personal_fl' ? '24 小时免费上传' : kind === 'personal_du' ? '24 小时免费下载' : kind || '奖励');
    const parts = [];
    if (Number.isFinite(amt) && amt > 0) parts.push(`+${amt} ${unit}`);
    if (d.cycle_day) parts.push(`第 ${d.cycle_day} 天`);
    if (d.streak) parts.push(`连续 ${d.streak} 天`);
    return parts.join(' · ');
}
async function bpDailyRun() {
    const state = await bpApi(false);
    if (state.auth) return authResult('会话已过期，需要重新登录');
    if (state.error) return { status: 'failed', message: state.error };
    if (state.data.enabled === false) return { status: 'inactive', message: '每日签到未开放' };
    const log = Array.isArray(state.data.log) ? state.data.log[0] : null;
    if (state.data.claimed) return { status: 'already', message: `每日签到：今日已领${bpRewardLabel(log) ? `（${bpRewardLabel(log)}）` : ''}` };
    const post = await bpApi(true);
    if (post.auth) return authResult('会话已过期，需要重新登录');
    if (post.error) return { status: 'failed', message: post.error };
    if (post.conflict) return { status: 'already', message: '每日签到：今日已领（并发重复提交）' };
    return { status: 'claimed', message: `每日签到：${bpRewardLabel(post.data) || '领取成功'}` };
}
const bpDailyProbe = () => bpDailyRun();
const claimOnBitpornDaily = guardLogin(async () => bpDailyRun());

// ---- 站点私有探针 ----
const v3xPost = url => robustFetch(url, {
    method: 'POST', credentials: 'include',
    headers: { 'Accept': '*/*', 'Origin': 'https://v3x.club', 'Referer': 'https://v3x.club/' },
});
const v3xReward = j => (j ? (j.reward ?? j.points ?? j.amount ?? j.value) : undefined);

// ---- v3x.club 降临节日历（/calendrier → POST api.v3x.club/advent/claim）----
// 页面明确：每天一格，12/1–24 按巴黎时间当天开启，错过不可补；expected 就是当天日期。
// 2026-12-25：站点新增「Calendrier de l'Après 2026」圣诞后日历（12/25–1/1，巴黎时间），
// 复用同一端点 /advent/claim，expected 仍为当天日号（12/25→25 … 12/31→31，1/1→1）；
// 1/2 起活动结束，不触发请求，避免把过期日号 POST 出去。
const V3X_ADVENT_HOST = 'v3x.club';
const V3X_ADVENT_PATH = '/calendrier';
const v3xAdventDay = () => {
    const d = getSiteToday(V3X_ADVENT_HOST);
    const m = Number(d.slice(5, 7)), day = Number(d.slice(8, 10));
    if (m === 12 && day >= 1 && day <= 31) return day; // 1–24 降临节；25–31 圣诞后日历
    if (m === 1 && day === 1) return 1;                // 1/1 圣诞后日历最后一扇门
    return 0;
};
const v3xAdventIsApres = () => {
    const d = getSiteToday(V3X_ADVENT_HOST);
    const m = Number(d.slice(5, 7)), day = Number(d.slice(8, 10));
    return (m === 12 && day >= 25) || (m === 1 && day === 1);
};
async function v3xAdventClaim() {
    const day = v3xAdventDay();
    if (!day) return null; // 非活动季：静默跳过，不在面板制造噪音
    const apres = v3xAdventIsApres();
    const labelPrefix = apres ? '圣诞后日历' : '日历';
    try {
        const res = await robustFetch('https://api.v3x.club/advent/claim', {
            method: 'POST', credentials: 'include', timeout: 15000,
            headers: {
                'Accept': '*/*',
                'Content-Type': 'application/json',
                'Origin': 'https://v3x.club',
                'Referer': 'https://v3x.club/',
            },
            data: JSON.stringify({ expected: day }),
        });
        if (res.status === 401 || res.status === 403) return { text: `${labelPrefix}：需要登录`, auth: true };
        let j = null;
        try { const t = (await res.text()).trim(); if (t) j = JSON.parse(t); } catch (e) {}
        if (res.ok && j && j.ok === true && j.day != null) {
            // 圣诞后日历回执例：{ ok, day, reward: { tokens: 1000, freeleechTokens: 1 }, ... }
            const tokens = Number(((j.reward && j.reward.tokens) ?? j.tokens) || 0);
            const fl = Number(((j.reward && j.reward.freeleechTokens) ?? j.freeleechTokens) || 0);
            const parts = [];
            if (tokens > 0) parts.push(`+${tokens} 代币`);
            if (fl > 0) parts.push(`+${fl} 免费令`);
            return { text: `${labelPrefix}：${parts.length ? parts.join(' ') : '已领取'}`, claimed: true };
        }
        const msg = String((j && (j.message || j.error)) || '').trim();
        if (!res.ok || (j && j.ok === false) || /already|claimed|expired|past|已领/i.test(msg)) {
            return { text: `${labelPrefix}：今日已领` };
        }
        return { text: `${labelPrefix}异常(${res.status})` };
    } catch (e) { return { text: `${labelPrefix}异常：${e.message || e}` }; }
}

async function v3xProbe() {
    try {
        const msgs = [];
        let claimed = false;
        const daily = await v3xPost('https://api.v3x.club/me/daily/claim-login');
        if (daily.status === 401 || daily.status === 403) return { status: 'auth', message: '需要登录' };
        if (daily.status === 200 || daily.status === 204) {
            let r;
            try { const t = (await daily.text()).trim(); if (t) r = v3xReward(JSON.parse(t)); } catch (e) {}
            msgs.push(r !== undefined && r !== null ? `签到：+${r}` : '签到：成功');
            claimed = true;
        } else if (daily.status === 400 || daily.status === 409) msgs.push('签到：今日已领');
        else msgs.push(`签到异常(${daily.status})`);

        const wheel = await v3xPost('https://api.v3x.club/me/wheel/spin');
        if (wheel.status === 200) {
            let label = '';
            try {
                const t = (await wheel.text()).trim();
                if (t) {
                    const j = JSON.parse(t);
                    if (j.ok) {
                        const r = v3xReward(j);
                        label = (r !== undefined && r !== null) ? `转盘：+${r}` : `转盘：${j.label || '成功'}`;
                    }
                }
            } catch (e) {}
            if (label) { msgs.push(label); claimed = true; } else msgs.push('转盘：已转');
        } else if (wheel.status === 400 || wheel.status === 409) msgs.push('转盘：今日已转');
        else msgs.push(`转盘异常(${wheel.status})`);

        // 降临节日历：与签到/转盘同属 v3x 私有 API 探针，阶段 1 一并完成。
        const advent = await v3xAdventClaim();
        if (advent) {
            if (advent.auth) return { status: 'auth', message: '需要登录' };
            msgs.push(advent.text);
            if (advent.claimed) claimed = true;
        }
        return { status: claimed ? 'claimed' : 'already', message: msgs.join('，') };
    } catch (e) { return { status: 'failed', message: `异常：${e.message}` }; }
}
// v3x 的「探针」与「领取」是同一件事：直接 POST 两个 API，不需要开 tab / 访问 /events
const claimOnV3x = guardLogin(v3xProbe);

// ---- ShadoW（shadow.vip3ra.org / shadow-hd.org）每日礼物 ----
// 站点页面左下角有 🎁 悬浮按钮，点击后 POST /daily-gift/claim。
// 响应 JSON 只有 { success, message }，具体数量藏在 message 里
// （例如 "You received 161 bonus points!"），没有独立的数字字段。
// 2026-12-28：站点启用同站新主域 shadow-hd.org，两域同后端但 Cookie / CSRF 完全隔离。
// 统一走 activeHostFor(有效登录域)；419/403/405 先刷新 token 重试，再故障转移到另一域。
const SHADOW_GIFT_HOST = 'shadow.vip3ra.org';
const SHADOW_DOMAINS = [SHADOW_GIFT_HOST, 'shadow-hd.org'];
const shadowBases = () => {
    const active = activeHostFor(SHADOW_GIFT_HOST);
    return [active, ...SHADOW_DOMAINS.filter(h => h !== active)].map(h => `https://${h}`);
};
const shadowRememberBase = base => {
    try { GM_setValue(activeDomainKey(SHADOW_GIFT_HOST), String(base).replace(/^https:\/\//, '').replace(/\/.*$/, '')); } catch (e) {}
};
async function shadowGiftCsrf(base) {
    let res;
    try { res = await robustFetch(`${base}/rules`, { timeout: 7000, fastRetry: true }, 0, 2); }
    catch (e) { return { error: `获取页面失败：${e.message || e}` }; }
    if (loginRedirected(res)) return { auth: true };
    if (!res.ok) return { error: `GET /rules → HTTP ${res.status}` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const m = html.match(/<meta\s+name=["']csrf-token["']\s+content=["']([^"']+)["']/i)
           || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    return m ? { token: m[1] } : { error: '页面未找到 CSRF Token' };
}
function shadowGiftAmount(data, message) {
    for (const k of ['reward', 'points', 'amount', 'bonus', 'value', 'bonusPoints', 'bonus_points']) {
        const v = data && data[k];
        if (typeof v === 'number' && Number.isFinite(v)) return v;
        if (typeof v === 'string' && /^\s*\d[\d,]*\s*$/.test(v)) return Number(v.replace(/,/g, ''));
    }
    // 站点当前只返回 message，从 "You received 161 bonus points!" 里取数字
    const m = String(message || '').replace(/,/g, '').match(/\b(\d+)\b/);
    return m ? Number(m[1]) : null;
}
async function shadowGiftProbe() {
    let lastErr = '', sawAuth = false;
    for (const base of shadowBases()) {
        const post = token => robustFetch(`${base}/daily-gift/claim`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': token,
                'Origin': base,
                'Referer': `${base}/rules`,
            },
            data: '',
            timeout: 10000,
        }, 0, 2);
        try {
            let csrf = await shadowGiftCsrf(base);
            if (csrf.auth) { sawAuth = true; lastErr = `${base} 未登录`; continue; }
            if (csrf.error) { lastErr = csrf.error; continue; }
            let res = await post(csrf.token);
            // 419/403/405 多半是 Token 过期或跨域上下文被拒，重新取一次再试
            if (res.status === 419 || res.status === 403 || res.status === 405) {
                csrf = await shadowGiftCsrf(base);
                if (csrf.auth) { sawAuth = true; lastErr = `${base} 未登录`; continue; }
                if (!csrf.error) res = await post(csrf.token);
            }
            if (loginRedirected(res) || res.status === 401 || res.status === 403) {
                sawAuth = true; lastErr = `HTTP ${res.status}`; continue;
            }
            if (res.status === 419 || res.status === 405) { lastErr = `HTTP ${res.status}`; continue; }
            let data = null;
            try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
            const message = String((data && data.message) || '').trim();
            const claimedToday = /already|claimed|tomorrow|next time|24 hours|今日|已领|已经/i.test(message);
            if (data && data.success === true) {
                shadowRememberBase(base);
                const n = shadowGiftAmount(data, message);
                return { status: 'claimed', message: `每日礼物：${n !== null ? `+${n} 魔力` : (message || '领取成功')}` };
            }
            // 站点用 HTTP 400 + "already claimed in the last 24 hours" 表示当日已领，不能算失败。
            if (claimedToday && (res.status >= 400 || (data && data.success === false))) {
                shadowRememberBase(base);
                return { status: 'already', message: `每日礼物：${message || '今日已领'}` };
            }
            if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
            if (!res.ok) { lastErr = `HTTP ${res.status}${message ? '：' + message : ''}`; continue; }
            if (data && data.success === false) {
                return { status: 'skip', message: `每日礼物：${message || '今日无礼物'}` };
            }
            return { status: 'failed', message: `无法解析领取响应${message ? '：' + message : ''}` };
        } catch (e) { lastErr = e.message || String(e); }
    }
    if (sawAuth) return authResult('会话已过期，需要重新登录');
    return { status: 'failed', message: `领取失败：${lastErr || '所有域均不可用'}` };
}
// 与 v3x 一样：探针即领取，不依赖开 tab 或 /events 页面
const claimOnShadowGift = guardLogin(shadowGiftProbe);

// ---- ShadoW（shadow.vip3ra.org / shadow-hd.org）降临节日历（/advent-calendar）----
// 用户材料真实协议：当天格是 .shadow-advent__day[data-state="today"]，
// 领取前格内含 <form class="shadow-day-claim" action="/advent-calendar/collect">，
//   hidden _token（与 meta csrf-token 同值）+ hidden day=N，
//   dialog 里 <strong>1 invite</strong> 是奖励文案；
// 领取后同格只剩 <small>Collected</small> + <small class="shadow-advent__prize">1 invite</small>，表单消失。
// 与同站每日礼物（shadowgift）是两个独立任务：本日历在 12/6–12/31 开放。
const SHADOW_ADVENT_HOST = 'shadow.vip3ra.org';
const SHADOW_ADVENT_PATH = '/advent-calendar';
const SHADOW_ADVENT_COOLDOWN = 30 * MIN;
const shadowAdventToday = () => getSiteToday(SHADOW_ADVENT_HOST);
const shadowAdventInSeason = () => {
    const [, m, d] = shadowAdventToday().split('-').map(Number);
    return m === 12 && d >= 6 && d <= 31; // 页面：Collect your daily reward every day from December 6 through December 31
};
const shadowAdventDone = () => dayDone(SHADOW_ADVENT_LAST_DATE_KEY, SHADOW_ADVENT_HOST, shadowAdventToday());
const shadowAdventCooling = () => isCooling(SHADOW_ADVENT_ATTEMPT_KEY, SHADOW_ADVENT_COOLDOWN);

function shadowAdventClean(el) {
    return el ? String(el.textContent || el.innerText || '').replace(/\s+/g, ' ').trim() : '';
}
/** 解析日历页：返回当天格状态、奖励、可提交表单的 action/token/day */
function shadowAdventParse(html, base) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const section = doc.querySelector('.shadow-advent');
    if (!section) return { found: false };
    let token = '';
    const meta = doc.querySelector('meta[name="csrf-token"]');
    if (meta) token = String(meta.getAttribute('content') || '').trim();
    const days = [...section.querySelectorAll('.shadow-advent__day')];
    const todayEl = section.querySelector('.shadow-advent__day[data-state="today"]')
        || days.find(el => /today/i.test(String(el.getAttribute('data-state') || '')));
    const out = { found: true, token, today: null, days: days.length };
    if (!todayEl) return out;
    const numEl = todayEl.querySelector('strong');
    const day = Number(shadowAdventClean(numEl));
    const text = shadowAdventClean(todayEl);
    // 领取后：出现 Collected/Collectat 或 .shadow-advent__prize，且不再有可提交表单
    const prizeEl = todayEl.querySelector('.shadow-advent__prize');
    const collected = /collected|collectat|colectat/i.test(text) || !!prizeEl;
    const form = todayEl.querySelector('form.shadow-day-claim');
    let action = null;
    if (form && !collected) {
        let url = '';
        try { url = new URL(String(form.getAttribute('action') || ''), base || `https://${SHADOW_ADVENT_HOST}`).href; }
        catch (e) { url = ''; }
        const tInput = form.querySelector('input[name="_token"]');
        const dInput = form.querySelector('input[name="day"]');
        const tok = tInput ? String(tInput.getAttribute('value') || '').trim() : '';
        const dNum = Number(dInput ? dInput.getAttribute('value') : day);
        // dialog 里的 <strong> 是奖励文案，取首个非数字包裹的强标签
        let reward = '';
        for (const strong of form.querySelectorAll('dialog strong, strong')) {
            const s = shadowAdventClean(strong);
            if (s && !/^\d+$/.test(s)) { reward = s; break; }
        }
        if (url && dNum && (tok || token)) action = { url, token: tok || token, day: dNum, reward };
    }
    out.today = {
        day,
        collected,
        reward: prizeEl ? shadowAdventClean(prizeEl) : '',
        action,
    };
    return out;
}

async function shadowAdventRead(base) {
    const b = base || shadowBases()[0];
    const res = await robustFetch(`${b}${SHADOW_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `${b}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const parsed = shadowAdventParse(html, b);
    if (!parsed.found) return { error: '未找到降临节日历格子（页面结构可能已变化）' };
    return parsed;
}

async function shadowAdventClaim() {
    if (!shadowAdventInSeason()) return { status: 'notopen', message: '降临节日历未开放（12/6–12/31）' };
    // 2026-12-14：兼容旧版 #dN 日期键——历史版本 markDayDone() 把日期键写成 "#d13"，
    // 与 shadowAdventDone() 的本地日期基准（YYYY-MM-DD）不一致：37h 后服务端日标识过期/被清时
    // 恒判「未领」，而网页当天门明明是 Collected（用户 12-14 实测 14 号 1 invite 却报未领）。
    // 检测到旧格式即清掉日期键与服务端日标识，让本轮重新读页并写入正确的本地日期键。
    const legacyStored = String(GM_getValue(SHADOW_ADVENT_LAST_DATE_KEY, '') || '');
    if (/^#d\d{1,2}$/.test(legacyStored)) {
        clearDayDone(SHADOW_ADVENT_LAST_DATE_KEY);
        GM_setValue(SERVER_DAY_KEY_PREFIX + SHADOW_ADVENT_HOST, { mark: '', ts: 0 });
        GM_deleteValue(SHADOW_ADVENT_ATTEMPT_KEY);
        log(`[ShadowAdvent] 清理旧版 #dN 日期键（${legacyStored}），重新校准`);
    }
    // 日期键命中且本轮已做过服务端复核才短路；否则继续读页确认，
    // 避免跨日界把昨天的记录当成今天，或服务端已领却因键失效报未领。
    if (shadowAdventDone() && !dayNeedsReverify(SHADOW_ADVENT_HOST)) {
        const reward = GM_getValue(SHADOW_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `降临节日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (shadowAdventCooling()) return { status: 'skip', message: '降临节日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    // 2026-12-28：两域 Cookie/CSRF 隔离，按有效登录域优先；419/405 刷新 token 重试 +
    // 浏览器同源 fetch 兜底，再故障转移另一域；全部失败写 skip 而非 failed，避免耗尽当日快速重试次数。
    let lastErr = '', sawAuth = false;
    for (const base of shadowBases()) {
        let page;
        try { page = await shadowAdventRead(base); }
        catch (e) { lastErr = `日历页读取异常：${e.message || e}`; continue; }
        if (page.auth) { sawAuth = true; lastErr = `${base} 未登录`; continue; }
        if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
        if (page.error) { lastErr = page.error; continue; }
        const today = page.today;
        if (!today) return { status: 'notopen', message: '未找到今日日历格' };
        // 服务端日标识观测：当天门数字优先于本地时区推算，并标记本轮已复核
        noteServerDay(SHADOW_ADVENT_HOST, `#d${today.day}`, 'page');
        markDayVerified(SHADOW_ADVENT_HOST);
        // 服务端页面标记优先：已领直接采信并写本地日期键
        if (today.collected) {
            const reward = today.reward || `第 ${today.day} 天礼物`;
            GM_setValue(SHADOW_ADVENT_LAST_DATE_KEY, shadowAdventToday()); // 与 shadowAdventDone 的本地日期基准一致，勿用 markDayDone（会被 #dN 污染）
            GM_setValue(SHADOW_ADVENT_LAST_REWARD_KEY, reward);
            shadowRememberBase(base);
            return { status: 'already', message: `降临节日历：今日已领（${reward}）` };
        }
        if (!today.action) return { status: 'skip', message: `第 ${today.day} 天未找到可提交的表单` };
        const postAction = async (action, browserFetch) => {
            const body = new URLSearchParams({ _token: action.token, day: String(action.day) }).toString();
            const headers = {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'X-CSRF-TOKEN': action.token,
                'Origin': base,
                'Referer': `${base}${SHADOW_ADVENT_PATH}`,
            };
            if (browserFetch && typeof W !== 'undefined' && W && typeof W.fetch === 'function') {
                try {
                    const r = await W.fetch(action.url, { method: 'POST', credentials: 'same-origin', headers, body });
                    return { ok: r.ok, status: r.status, redirected: r.redirected, url: r.url, text: () => r.text() };
                } catch (e) { return { ok: false, status: 0, error: e.message }; }
            }
            return robustFetch(action.url, {
                method: 'POST', credentials: 'include', headers, data: body, timeout: 15000,
            }, 0, browserFetch ? 1 : 2);
        };
        let res = await postAction(today.action, false);
        if (res.status === 419 || res.status === 403 || res.status === 405) {
            // Token 过期/被拒：回读页面确认是否已领，并取最新 _token 重提一次
            let fresh = null;
            try { fresh = await shadowAdventRead(base); } catch (e) {}
            if (fresh && !fresh.auth && !fresh.error && fresh.today && fresh.today.collected) {
                const reward = fresh.today.reward || `第 ${today.day} 天礼物`;
                GM_setValue(SHADOW_ADVENT_LAST_DATE_KEY, shadowAdventToday());
                GM_setValue(SHADOW_ADVENT_LAST_REWARD_KEY, reward);
                shadowRememberBase(base);
                return { status: 'already', message: `降临节日历：今日已领（${reward}）` };
            }
            const nextAction = (fresh && fresh.today && fresh.today.action) || today.action;
            res = await postAction(nextAction, false);
            if (res.status === 419 || res.status === 403 || res.status === 405) {
                // GM_xmlhttpRequest 同源仍被拒时，用页面浏览器 fetch 提交（Cookie/CSRF 与真实表单一致）
                res = await postAction(nextAction, true);
            }
        }
        if (form405NeedsTab(res, activeHostFor(SHADOW_ADVENT_HOST))) return { status: 'available', message: '降临节日历：跨站提交被拒，需在站点页面领取' };
        if (loginRedirected(res) || res.status === 401 || res.status === 403) {
            sawAuth = true; lastErr = `HTTP ${res.status}`; continue;
        }
        if (res.status === 419 || res.status === 405) { lastErr = `HTTP ${res.status}`; continue; }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        // 回读确认：同格必须变 Collected / 出现 prize
        const after = await shadowAdventRead(base);
        if (after.auth) { sawAuth = true; lastErr = '会话已过期'; continue; }
        if (after.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${after.status})` };
        if (after.error) { lastErr = after.error; continue; }
        const card = after.today;
        if (!card || !card.collected) { lastErr = `提交后第 ${today.day} 天仍显示未领取`; continue; }
        const reward = card.reward || today.action.reward || `第 ${today.day} 天礼物`;
        noteServerDay(SHADOW_ADVENT_HOST, `#d${today.day}`, 'advent-claimed');
        markDayVerified(SHADOW_ADVENT_HOST);
        GM_setValue(SHADOW_ADVENT_LAST_DATE_KEY, shadowAdventToday()); // 写本地日期，勿用 markDayDone（会被 #dN 污染）
        GM_setValue(SHADOW_ADVENT_LAST_REWARD_KEY, reward);
        shadowRememberBase(base);
        bumpRetryFail(SHADOW_ADVENT_ATTEMPT_KEY);
        return { status: 'claimed', message: `降临节日历：已领取 ${reward}` };
    }
    bumpRetryFail(SHADOW_ADVENT_ATTEMPT_KEY);
    if (sawAuth) return authResult('会话已过期，需要重新登录');
    return { status: 'skip', message: `降临节日历：Token 已过期或提交被拒（${lastErr || '稍后重试'}），暂不重试` };
}
const shadowAdventProbe = () => shadowAdventClaim();
const claimOnShadowAdvent = guardLogin(shadowAdventProbe);

// ---- hdturk.club 每日礼物盒（首页 Hediye Kutusu → POST /giftbox/claim）----
// 真实回执（用户提供 PDF）：空 body，header X-CSRF-TOKEN / X-Requested-With，
// 响应 {"ok":true,"type":"bonus","label":"18,310 puan"}。
// 只认 ok===true 为成功；HTTP 200 但 ok!=true 一律不算领取成功。
const HDT_HOST = 'hdturk.club';
const HDT_GIFT_PATH = '/';
const HDT_GIFT_CLAIM_PATH = '/giftbox/claim';
const HDT_GIFT_COOLDOWN = 30 * MIN;

const hdtGiftToday = () => getSiteToday(HDT_HOST);
const hdtGiftDone = () => dayDone(HDT_GIFT_LAST_DATE_KEY, HDT_HOST, hdtGiftToday());
const hdtGiftCooling = () => isCooling(HDT_GIFT_ATTEMPT_KEY, HDT_GIFT_COOLDOWN);
const hdtGiftMarkDone = label => {
    markDayDone(HDT_GIFT_LAST_DATE_KEY, HDT_HOST, hdtGiftToday());
    if (label) GM_setValue(HDT_GIFT_LAST_REWARD_KEY, String(label));
    bumpRetryFail(HDT_GIFT_ATTEMPT_KEY);
};
async function hdtGiftCsrf() {
    let res;
    try { res = await robustFetch(`https://${HDT_HOST}${HDT_GIFT_PATH}`, { timeout: 7000, fastRetry: true }, 0, 2); }
    catch (e) { return { error: `获取页面失败：${e.message || e}` }; }
    if (loginRedirected(res)) return { auth: true };
    if (!res.ok) return { error: `GET / → HTTP ${res.status}` };
    const html = await res.text();
    // 已登录首页正文也会出现 Giriş/Kullanıcı 等土耳其语词，不能单凭词判 auth。
    // 礼物盒组件 + csrf-token meta 同时存在即视为登录态，避免误报。
    const giftBoxPage = /Hediye Kutusu|giftbox/i.test(html)
        && /<meta[^>]+name=["']csrf-token["']/i.test(html);
    if (!giftBoxPage && looksLikeLoginHtml(html)) return { auth: true };
    const m = html.match(/<meta\s+name=["']csrf-token["']\s+content=["']([^"']+)["']/i)
           || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i)
           || html.match(/<meta\s+name=["']csrf_token["']\s+content=["']([^"']+)["']/i)
           || html.match(/csrf[-_]token["']?\s*[:=]\s*["']([A-Za-z0-9_\-]{20,})["']/i);
    // 页面没有 token 时再试 XSRF-TOKEN cookie（Laravel 有时只下发 cookie）
    if (!m) {
        try {
            const raw = String(document.cookie || '').split(/;\s*/).find(s => s.startsWith('XSRF-TOKEN='));
            if (raw) {
                const v = decodeURIComponent(raw.slice('XSRF-TOKEN='.length));
                if (/^[A-Za-z0-9_-]{20,}$/.test(v)) return { token: v };
            }
        } catch (e) {}
    }
    return m ? { token: m[1] } : { error: '页面未找到 CSRF Token' };
}
async function hdtGiftProbe() {
    if (hdtGiftDone()) {
        const reward = GM_getValue(HDT_GIFT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `每日礼物盒：今日已领${reward ? '（' + reward + '）' : ''}` };
    }
    if (hdtGiftCooling()) return { status: 'skip', message: '每日礼物盒：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    const post = token => robustFetch(`https://${HDT_HOST}${HDT_GIFT_CLAIM_PATH}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'X-CSRF-TOKEN': token,
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${HDT_HOST}`,
            'Referer': `https://${HDT_HOST}/`,
        },
        data: '',
        timeout: 10000,
    }, 0, 2);
    try {
        let csrf = await hdtGiftCsrf();
        if (csrf.auth) return authResult('会话已过期，需要重新登录');
        if (csrf.error) return { status: 'failed', message: csrf.error };
        bumpRetryFail(HDT_GIFT_ATTEMPT_KEY);
        let res = await post(csrf.token);
        // 419/403 多为 token 过期，重取一次本页 token 再试
        if (res.status === 419 || res.status === 403) {
            csrf = await hdtGiftCsrf();
            if (csrf.auth) return authResult('会话已过期，需要重新登录');
            if (!csrf.error) res = await post(csrf.token);
        }
        if (loginRedirected(res)) return authResult('会话已过期，需要重新登录');
        if (res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const label = String((data && (data.label || data.message)) || '').trim();
        if (data && data.ok === true) {
            hdtGiftMarkDone(label || '领取成功');
            return { status: 'claimed', message: `每日礼物盒：${label || data.type || '领取成功'}` };
        }
        const msg = String((data && (data.message || data.error)) || '').trim();
        if (res.status === 409 || /already|claimed|tomorrow|next time|24 hours|bugün|alınmış|今日|已领/i.test(msg)) {
            hdtGiftMarkDone(msg || '今日已领');
            return { status: 'already', message: `每日礼物盒：${msg || '今日已领'}` };
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${msg ? '：' + msg : ''}` };
        return { status: 'failed', message: `无法解析领取响应${msg ? '：' + msg : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnHdtGift = guardLogin(hdtGiftProbe);

// ---- clearjav.com 圣诞日历（/events/9 → POST /events/9/claims，_token）----
// 自制 31 天日历（12/2–12/31），DOM 没有 .events__prize-icon，通用 UNIT3D 探针认不出。
// 真实 DOM（用户提供「领取礼物前后网页代码变化.txt」）：
//   未领：<article class="events__prize is-today"> <h3>Dec 4 · today</h3>
//         <form action="https://clearjav.com/events/9/claims" method="POST">
//           <input type="hidden" name="_token" value="..."> <button>Claim</button>
//   已领：同一格变 class="events__prize is-claimed is-today"，表单消失，
//         出现 <i class="events__prize-message">725 BON</i>，顶部 toast「Congrats! ... 725 BON!」。
// 只认服务端标记的 is-today 格子，绝不点 is-future / is-missed；POST 后必须回读 is-claimed。
const CJ_HOST = 'clearjav.com';
const CJ_EVENT_PATH = '/events/9';
const CJ_CLAIM_PATH = '/events/9/claims';
const CJ_ADVENT_COOLDOWN = 30 * MIN;

const cjAdventToday = () => getSiteToday(CJ_HOST);
const cjAdventDone = () => dayDone(CJ_ADVENT_LAST_DATE_KEY, CJ_HOST, cjAdventToday());
const cjAdventCooling = () => isCooling(CJ_ADVENT_ATTEMPT_KEY, CJ_ADVENT_COOLDOWN);
const cjAdventInSeason = () => {
    const date = cjAdventToday();
    const month = Number(date.slice(5, 7)), day = Number(date.slice(8, 10));
    return month === 12 && day >= 2 && day <= 31;
};
const cjAdventMarkDone = text => {
    markDayDone(CJ_ADVENT_LAST_DATE_KEY, CJ_HOST, cjAdventToday());
    if (text) GM_setValue(CJ_ADVENT_LAST_REWARD_KEY, String(text));
    bumpRetryFail(CJ_ADVENT_ATTEMPT_KEY);
};
function cjAdventFindToday(doc) {
    if (!doc || typeof doc.querySelectorAll !== 'function') return null;
    return doc.querySelector('article.events__prize.is-today') || null;
}
function cjAdventState(art) {
    if (!art) return 'none';
    const cl = art.classList;
    if (cl && cl.contains('is-claimed')) return 'claimed';
    if (cl && cl.contains('is-missed')) return 'missed';
    if (cl && cl.contains('is-future')) return 'future';
    return 'unclaimed';
}
function cjAdventReward(art) {
    if (!art || typeof art.querySelectorAll !== 'function') return '';
    return [...art.querySelectorAll('.events__prize-message')]
        .map(m => String(m.textContent || '').replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .join('，');
}
function cjAdventForm(art) {
    const form = art && typeof art.querySelector === 'function' ? art.querySelector('form[action*="/claims"]') : null;
    if (!form) return null;
    let url;
    try { url = new URL(form.getAttribute('action') || CJ_CLAIM_PATH, `https://${CJ_HOST}`); }
    catch (e) { return null; }
    if (url.origin !== `https://${CJ_HOST}`) return null;
    const input = form.querySelector('input[name="_token"]');
    const token = input && input.value ? String(input.value).trim() : '';
    if (!token) return null;
    return { url: url.href, token, referer: `https://${CJ_HOST}${CJ_EVENT_PATH}` };
}
async function cjAdventFetchHtml() {
    const res = await robustFetch(`https://${CJ_HOST}${CJ_EVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${CJ_HOST}/`,
        },
        timeout: 10000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `站点错误 (HTTP ${res.status})` };
    const page = await readPage(res, CJ_EVENT_PATH, CJ_HOST);
    if (page.status) return page;
    if (looksLikeLoginHtml(page.html)) return authResult('会话已过期，需要重新登录');
    return { html: page.html };
}
async function cjAdventLoad() {
    const got = await cjAdventFetchHtml();
    if (got.status) return got;
    const doc = new DOMParser().parseFromString(got.html, 'text/html');
    const article = cjAdventFindToday(doc);
    if (!article) return { status: 'notopen', message: '圣诞日历：页面没有今日格子' };
    return { doc, article, state: cjAdventState(article), reward: cjAdventReward(article), form: cjAdventForm(article) };
}
async function cjAdventPost(info) {
    return robustFetch(info.url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'X-CSRF-TOKEN': info.token,
            'Origin': `https://${CJ_HOST}`,
            'Referer': info.referer,
        },
        data: `_token=${encodeURIComponent(info.token)}`,
        timeout: 10000,
    }, 0, 2);
}
async function cjAdventProbe() {
    if (!cjAdventInSeason()) return { status: 'skip', message: '圣诞日历：当前非 12/2–12/31 活动期' };
    if (cjAdventDone()) {
        const reward = GM_getValue(CJ_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? '（' + reward + '）' : ''}` };
    }
    if (cjAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    try {
        let loaded = await cjAdventLoad();
        if (loaded.status) return loaded;
        if (loaded.state === 'claimed') {
            cjAdventMarkDone(loaded.reward);
            return { status: 'already', message: `圣诞日历：${loaded.reward || '今日已领'}` };
        }
        if (loaded.state === 'missed') return { status: 'already', message: '圣诞日历：今日格已过期' };
        if (loaded.state === 'future' || !loaded.form) {
            return { status: 'notopen', message: '圣诞日历：今日格未开放或没有领取表单' };
        }
        bumpRetryFail(CJ_ADVENT_ATTEMPT_KEY);
        let res = await cjAdventPost(loaded.form);
        // 419/403 重新拉页面取新 token，最多再试一次
        if (res && (res.status === 419 || res.status === 403)) {
            const again = await cjAdventLoad();
            if (again.status) return again;
            if (again.form && again.form.token !== loaded.form.token) {
                loaded.form = again.form;
                res = await cjAdventPost(loaded.form);
            }
        }
        if (!res) return { status: 'failed', message: '领取请求无响应' };
        if (res.status === 405 && form405NeedsTab(res, CJ_HOST)) return { status: 'available', message: '圣诞日历：跨站提交被拒，需在站点页面领取' };
        if (res.status === 405) {
            // Laravel 表单「重复领取」常回 405；同源 worker 必须回读页面确认，
            // 否则把「今日已领」误记成 failed 并吃满当日快速重试次数。
            const verify = await cjAdventLoad().catch(() => null);
            if (verify && !verify.status && verify.state === 'claimed') {
                cjAdventMarkDone(verify.reward);
                return { status: 'already', message: `圣诞日历：今日已领（${verify.reward || '已领取'}）` };
            }
            return { status: 'failed', message: '领取失败 (HTTP 405，回读未确认已领)' };
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        // HTTP 200 不算数：回读当天格必须变 is-claimed
        const verify = await cjAdventLoad();
        if (verify.status) return verify;
        if (verify.state !== 'claimed') return { status: 'failed', message: `领取后回读未确认（HTTP ${res.status}）` };
        cjAdventMarkDone(verify.reward);
        return { status: 'claimed', message: `圣诞日历：${verify.reward || '领取成功'}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnCjAdvent = guardLogin(cjAdventProbe);

// ---- huntorrent.org 圣诞日历（/advent → POST /advent?year=，action=open 免费门）----
// 自制 24 天 advent-door 日历，真实 DOM（用户提供「领取礼物前后网页代码变化.txt」）：
//   可领：<form class="advent-door advent-door-today advent-door-ready" method="post"
//           action="https://huntorrent.org/advent?year=2026">
//           <input name="csrf_token" value="..."> <input name="action" value="open">
//           <input name="year" value="2026"> <input name="day" value="4">
//           <button type="submit" aria-label="December 4. Ajándék kibontása">（未 disabled）
//   已领：同门变 class="advent-door advent-door-opened advent-door-opened"，button disabled，
//         出现 <small>30 perc reklámmentesség</small>；进度 3/24 → 4/24。
//   锁定：class="advent-door advent-door-locked"，button disabled，aria-label 含「Még nem nyitható」。
// 安全：只认服务端标记的「今日且 ready」门；action 必须严格等于 open，
//      绝不提交 open_paid / use_hnr / buy（付费或兑换券动作）。同源 action 白名单。
// 回执：JSON {success:true, already_open:false, reward:{id,win,win_type},
//            reward_label, message}；HTTP 200 未确认（无 JSON / success!==true）一律失败。
const HT_HOST = 'huntorrent.org';
const HT_ADVENT_PATH = '/advent';
const HT_ADVENT_COOLDOWN = 30 * MIN;

/** 年度活动季终判定（12 月开启、当月或次年某日结束）：
 *  true = 本季已结束，等明年 12 月再开；不占探测预算、不计失败、不写 notopen。
 *  无状态按站点时区日期判定，跨年季（endMonth=1）与同年内季（endMonth=12）均适用。 */
const annualSeasonEnded = (host, endMonth, endDay) => {
    const d = getSiteToday(host);
    const md = Number(d.slice(5, 7)) * 100 + Number(d.slice(8, 10));
    const end = endMonth * 100 + endDay;
    return end < 1201 ? (md > end && md < 1201) : (md > end || md < 1201);
};

const htAdventToday = () => getSiteToday(HT_HOST);
const htAdventDone = () => dayDone(HT_ADVENT_LAST_DATE_KEY, HT_HOST, htAdventToday());
const htAdventCooling = () => isCooling(HT_ADVENT_ATTEMPT_KEY, HT_ADVENT_COOLDOWN);
const htAdventInSeason = () => {
    const date = htAdventToday();
    const month = Number(date.slice(5, 7)), day = Number(date.slice(8, 10));
    return month === 12 && day <= 24; // 24 天日历：12/1–12/24，12/25 起本季结束
};
const htAdventSeasonEnded = () => annualSeasonEnded(HT_HOST, 12, 24);
const htAdventMarkDone = text => {
    markDayDone(HT_ADVENT_LAST_DATE_KEY, HT_HOST, htAdventToday());
    if (text) GM_setValue(HT_ADVENT_LAST_REWARD_KEY, String(text));
    bumpRetryFail(HT_ADVENT_ATTEMPT_KEY);
};
function htAdventFindReady(doc) {
    if (!doc || typeof doc.querySelector !== 'function') return null;
    return doc.querySelector('form.advent-door.advent-door-today.advent-door-ready') || null;
}
// 2026-12-12：领取后站点会移除 today/ready 类，只剩 advent-door-opened。
// 必须按 input[name=day] 精确定位「今天」那扇门，不能拿任意 opened 门（如维护期补开的 1/2 日）当判据。
function htAdventFindDay(doc, day) {
    if (!doc || typeof doc.querySelectorAll !== 'function') return null;
    const want = String(day || Number(htAdventToday().slice(8, 10))).replace(/^0/, '');
    for (const form of doc.querySelectorAll('form.advent-door')) {
        const el = form.querySelector('input[name="day"]');
        if (el && String(el.value || '').replace(/^0/, '') === want) return form;
    }
    return null;
}
function htAdventDoorReward(form) {
    if (!form) return '';
    const small = form.querySelector('.advent-door-reveal small, small');
    const text = small && String(small.textContent || '').replace(/\s+/g, ' ').trim();
    if (text) return text;
    const btn = form.querySelector('button');
    const label = btn && String(btn.getAttribute('aria-label') || '');
    const m = label && label.match(/December\s+\d+\.?\s+(.+)$/i);
    return m ? m[1].trim() : '';
}
function htAdventDoorState(form) {
    if (!form) return 'none';
    const cl = form.classList;
    if (cl && cl.contains('advent-door-opened')) return 'opened';
    if (cl && cl.contains('advent-door-ready')) return 'ready';
    if (cl && cl.contains('advent-door-locked')) return 'locked';
    return 'unknown';
}
function htAdventForm(form) {
    if (!form) return null;
    let url;
    try { url = new URL(form.getAttribute('action') || HT_ADVENT_PATH, `https://${HT_HOST}`); }
    catch (e) { return null; }
    if (url.origin !== `https://${HT_HOST}` || url.pathname !== HT_ADVENT_PATH) return null;
    const read = name => {
        const el = form.querySelector(`input[name="${name}"]`);
        return el && el.value ? String(el.value).trim() : '';
    };
    // 只提交免费开门：action 必须严格是 open，绝不接受 open_paid / use_hnr / buy。
    if (read('action') !== 'open') return null;
    const token = read('csrf_token');
    const year = read('year');
    const day = read('day');
    if (!token || !year || !/^\d{1,2}$/.test(day)) return null;
    return { url: url.href, token, year, day, referer: `https://${HT_HOST}${HT_ADVENT_PATH}` };
}
async function htAdventFetchHtml() {
    const res = await robustFetch(`https://${HT_HOST}${HT_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${HT_HOST}/`,
        },
        timeout: 10000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `站点错误 (HTTP ${res.status})` };
    const page = await readPage(res, HT_ADVENT_PATH, HT_HOST);
    if (page.status) return page;
    if (looksLikeLoginHtml(page.html)) return authResult('会话已过期，需要重新登录');
    return { html: page.html };
}
async function htAdventLoad() {
    const got = await htAdventFetchHtml();
    if (got.status) return got;
    const doc = new DOMParser().parseFromString(got.html, 'text/html');
    const day = Number(htAdventToday().slice(8, 10));
    const form = htAdventFindReady(doc);
    const todayDoor = htAdventFindDay(doc, day);
    if (!form) {
        return {
            doc, form: null, todayDoor,
            state: todayDoor ? htAdventDoorState(todayDoor) : '-',
            reward: htAdventDoorReward(todayDoor), info: null,
        };
    }
    return { doc, form, todayDoor, state: htAdventDoorState(form), reward: htAdventDoorReward(form), info: htAdventForm(form) };
}
async function htAdventPost(info) {
    const body = `csrf_token=${encodeURIComponent(info.token)}`
        + `&action=open&year=${encodeURIComponent(info.year)}&day=${encodeURIComponent(info.day)}`;
    return robustFetch(info.url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${HT_HOST}`,
            'Referer': info.referer,
        },
        data: body,
        timeout: 10000,
    }, 0, 2);
}
async function htAdventProbe() {
    if (htAdventSeasonEnded()) return { status: 'skip', message: '圣诞日历：本季已结束，明年 12 月再开' };
    if (!htAdventInSeason()) return { status: 'skip', message: '圣诞日历：当前非 12 月活动期' };
    if (htAdventDone()) {
        const reward = GM_getValue(HT_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? '（' + reward + '）' : ''}` };
    }
    if (htAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    try {
        let loaded = await htAdventLoad();
        if (loaded.status) return loaded;
        if (!loaded.form) {
            // 2026-12-12：领取后 today/ready 类会被移除，今天那扇门只剩 advent-door-opened。
            // 先按 day=N 精确确认今天门，避免拿维护期补开的 1/2 日门误判成「未到时间」。
            if (loaded.state === 'opened') {
                htAdventMarkDone(loaded.reward || '今日已领');
                return { status: 'already', message: `圣诞日历：今日门已开启${loaded.reward ? '（' + loaded.reward + '）' : ''}` };
            }
            const opened = loaded.doc && typeof loaded.doc.querySelector === 'function'
                ? loaded.doc.querySelector('form.advent-door.advent-door-opened') : null;
            return { status: 'notopen', message: opened ? '圣诞日历：今日门已开启（非今日）' : '圣诞日历：页面没有可领取的今日门' };
        }
        if (loaded.state === 'opened') {
            htAdventMarkDone(loaded.reward || '今日已领');
            return { status: 'already', message: `圣诞日历：今日门已开启${loaded.reward ? '（' + loaded.reward + '）' : ''}` };
        }
        if (loaded.state !== 'ready' || !loaded.info) {
            return { status: 'notopen', message: '圣诞日历：今日门未开放或不是免费 open 表单' };
        }
        bumpRetryFail(HT_ADVENT_ATTEMPT_KEY);
        let res = await htAdventPost(loaded.info);
        // 419/403 重新拉页面取新 token，最多再试一次
        if (res && (res.status === 419 || res.status === 403)) {
            const again = await htAdventLoad();
            if (again.status) return again;
            if (again.info && again.info.token !== loaded.info.token) {
                loaded.info = again.info;
                res = await htAdventPost(loaded.info);
            }
        }
        if (!res) return { status: 'failed', message: '领取请求无响应' };
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const label = String((data && (data.reward_label || data.message)) || '').trim();
        const alreadyMsg = String((data && (data.message || data.error)) || '').trim();
        // success 必须为 true 才认领；HTTP 200 但无 JSON / success!==true 一律失败。
        if (data && data.success === true && (data.reward || data.reward_label)) {
            // 回读确认同一 day 的门变 opened，避免误判。
            const verify = await htAdventLoad();
            if (verify.status) return verify;
            const check = verify.doc && typeof verify.doc.querySelector === 'function'
                ? verify.doc.querySelector(`form.advent-door input[name="day"][value="${loaded.info.day}"]`) : null;
            const verifyForm = check && check.closest ? check.closest('form.advent-door') : null;
            if (verifyForm && htAdventDoorState(verifyForm) !== 'opened') {
                return { status: 'failed', message: '领取后回读未确认门已开启' };
            }
            htAdventMarkDone(label || '领取成功');
            return { status: 'claimed', message: `圣诞日历：${label || '领取成功'}` };
        }
        if (data && data.already_open === true) {
            htAdventMarkDone(alreadyMsg || '今日已领');
            return { status: 'already', message: `圣诞日历：${alreadyMsg || '今日已领'}` };
        }
        if (res.status === 409 || /already|kibontva|已领|claimed/i.test(alreadyMsg)) {
            htAdventMarkDone(alreadyMsg || '今日已领');
            return { status: 'already', message: `圣诞日历：${alreadyMsg || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${alreadyMsg ? '：' + alreadyMsg : ''}` };
        return { status: 'failed', message: `无法解析领取回执${alreadyMsg ? '：' + alreadyMsg : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnHtAdvent = guardLogin(htAdventProbe);

// ---- diablotorrent.net 圣诞日历（/advent → POST /advent/open?c=<token>）----
// 页面根节点 <section class="diablo-advent" data-advent-calendar
//   data-endpoint="/advent/open?c=1bae1b6c4cf...afdcd04" data-test="0">。
// 当天门是 button.da-door.is-today（可点），领取后变 button.da-door.is-open。
// 注意：历史已领的门（如 5 号）同样带 is-open，且排在 DOM 前面；
// 绝不能用第一个 is-open 当「今日已领」，必须按服务端标记的 is-today / 当天 data-day 判定。
// 浏览器实际请求：POST /advent/open?c=<token>，content-type urlencoded，body day=5&test=0，
//   带 X-Requested-With: XMLHttpRequest；回执 JSON：
//   {"reward_code":"ad_free_2h","reward_type":"ad_free","amount":7200,"label":"2 óra reklámmentesség","day":5,"already":false,"test":false}
// 安全：只认服务端标记的 is-today 门；endpoint 必须同源且 pathname 精确为 /advent/open；
//       test 恒为 0；只提交当天 day；POST 后必须回读 is-open 才写已领，不凭 HTTP 200 判成功。
const DB_HOST = 'diablotorrent.net';
const DB_ADVENT_PATH = '/advent';
const DB_ADVENT_COOLDOWN = 30 * MIN;

const dbAdventToday = () => getSiteToday(DB_HOST);
const dbAdventDone = () => dayDone(DB_ADVENT_LAST_DATE_KEY, DB_HOST, dbAdventToday());
const dbAdventCooling = () => isCooling(DB_ADVENT_ATTEMPT_KEY, DB_ADVENT_COOLDOWN);
const dbAdventInSeason = () => {
    const date = dbAdventToday();
    const month = Number(date.slice(5, 7));
    const day = Number(date.slice(8, 10));
    return month === 12 && day >= 1 && day <= 24; // 12/1–12/24
};
const dbAdventMarkDone = text => {
    markDayDone(DB_ADVENT_LAST_DATE_KEY, DB_HOST, dbAdventToday());
    if (text) GM_setValue(DB_ADVENT_LAST_REWARD_KEY, String(text));
    bumpRetryFail(DB_ADVENT_ATTEMPT_KEY);
};
// 从页面读取当天门与 endpoint：data-endpoint 里带 ?c=<token>，token 是服务端下发的会话锁。
function dbAdventParse(doc) {
    if (!doc || typeof doc.querySelector !== 'function') return { state: 'none', info: null };
    const root = doc.querySelector('section.diablo-advent');
    const endpoint = root && root.getAttribute && root.getAttribute('data-endpoint');
    const test = root && root.getAttribute && root.getAttribute('data-test');
    let token = '';
    try {
        const u = new URL(endpoint || '', `https://${DB_HOST}`);
        if (u.origin === `https://${DB_HOST}` && u.pathname === '/advent/open') token = u.searchParams.get('c') || '';
    } catch (e) { token = ''; }
    const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
    // 服务端权威「今日日号」：
    //  ① 未领时今天门带 .is-today，直接取其 data-day；
    //  ② 领取后今天门变 .is-open、.is-today 消失，改从历史记录最新一条（站点只允许开当天门）推断；
    //  ③ 兜底本地日期日号（可能与服务端差一天，仅当页面无标记时用）。
    const todayBtn = doc.querySelector('button.da-door.is-today');
    let todayDay = todayBtn ? Number(todayBtn.getAttribute('data-day') || 0) : 0;
    let historyLabel = '';
    if (!todayDay) {
        let maxDay = 0;
        for (const row of [...doc.querySelectorAll('.da-history-row')]) {
            const cell = row.querySelector('.da-history-day');
            const m = clean(cell && cell.textContent).match(/(\d{1,2})\.\s*ablak/i);
            if (!m) continue;
            const n = Number(m[1]);
            if (n > maxDay) { maxDay = n; historyLabel = clean(row.querySelector('strong') && row.querySelector('strong').textContent); }
        }
        todayDay = maxDay;
    }
    if (!todayDay) todayDay = Number(dbAdventToday().slice(-2));
    if (!(todayDay >= 1 && todayDay <= 24)) return { state: 'none', day: '', token, test, openedLabel: '' };
    const day = String(todayDay);
    // 关键：按当天日号精确匹配门，绝不能用第一个 .is-open（那是历史已领的门，如 5 号）。
    const todayDoor = doc.querySelector(`button.da-door[data-day="${todayDay}"]`);
    if (!todayDoor) return { state: 'none', day, token, test, openedLabel: '' };
    const isOpen = todayDoor.classList.contains('is-open');
    const isToday = todayDoor.classList.contains('is-today');
    const reward = todayDoor.getAttribute('data-reward') || (todayDoor.querySelector('.da-door-caption') || {}).textContent;
    const openedLabel = clean(reward) || historyLabel;
    return { state: isOpen ? 'opened' : (isToday ? 'today' : 'none'), day, token, test, openedLabel };
}
async function dbAdventFetchHtml() {
    const res = await robustFetch(`https://${DB_HOST}${DB_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${DB_HOST}/`,
        },
        timeout: 10000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `站点错误 (HTTP ${res.status})` };
    const page = await readPage(res, DB_ADVENT_PATH, DB_HOST);
    if (page.status) return page;
    if (looksLikeLoginHtml(page.html)) return authResult('会话已过期，需要重新登录');
    return { html: page.html };
}
async function dbAdventPost(token, day, test) {
    return robustFetch(`https://${DB_HOST}/advent/open?c=${encodeURIComponent(token)}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': '*/*',
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'Origin': `https://${DB_HOST}`,
            'Referer': `https://${DB_HOST}${DB_ADVENT_PATH}`,
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: `day=${encodeURIComponent(day)}&test=${encodeURIComponent(test)}`,
        timeout: 10000,
    }, 0, 2);
}
async function dbAdventProbe() {
    if (!dbAdventInSeason()) return { status: 'skip', message: '圣诞日历：当前非 12 月活动期' };
    if (dbAdventDone()) {
        const reward = GM_getValue(DB_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? '（' + reward + '）' : ''}` };
    }
    if (dbAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    try {
        let got = await dbAdventFetchHtml();
        if (got.status) return got;
        const parsed = dbAdventParse(new DOMParser().parseFromString(got.html, 'text/html'));
        if (parsed.state === 'none') {
            return { status: 'notopen', message: '圣诞日历：页面没有可领取的今日门' };
        }
        if (parsed.state === 'opened') {
            dbAdventMarkDone(parsed.openedLabel || '');
            return { status: 'already', message: `圣诞日历：今日门已开启${parsed.openedLabel ? '（' + parsed.openedLabel + '）' : ''}` };
        }
        // state === today：必须有 endpoint token + 合法 day，才发请求；否则视为未开放。
        if (!parsed.token || !/^\d{1,2}$/.test(parsed.day)) {
            return { status: 'notopen', message: '圣诞日历：今日门未开放或缺少 endpoint token' };
        }
        bumpRetryFail(DB_ADVENT_ATTEMPT_KEY);
        let res = await dbAdventPost(parsed.token, parsed.day, '0');
        // 419/403 重取页面拿新 token，最多再试一次
        if (res && (res.status === 419 || res.status === 403)) {
            const again = await dbAdventFetchHtml();
            if (again.status) return again;
            const againParsed = dbAdventParse(new DOMParser().parseFromString(again.html, 'text/html'));
            if (againParsed.token && againParsed.token !== parsed.token) {
                res = await dbAdventPost(againParsed.token, parsed.day, '0');
            }
        }
        if (!res) return { status: 'failed', message: '领取请求无响应' };
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const label = String((data && data.label) || '').trim();
        const errMsg = String((data && (data.error || data.message)) || '').trim();
        // 成功判据：回执含 label 且 already !== true；仍须回读当天门变 is-open 才算真正入账。
        if (data && data.label && data.already === false) {
            const verify = await dbAdventFetchHtml();
            if (verify.status) return verify;
            const vp = dbAdventParse(new DOMParser().parseFromString(verify.html, 'text/html'));
            if (vp.state !== 'opened') {
                return { status: 'failed', message: '领取后回读未确认当天门已开启' };
            }
            dbAdventMarkDone(label);
            return { status: 'claimed', message: `圣诞日历：${label}` };
        }
        if (data && data.already === true) {
            dbAdventMarkDone(label || '今日已领');
            return { status: 'already', message: `圣诞日历：${label || '今日已领'}` };
        }
        if (res.status === 409 || /already|már|kibontva|已领/i.test(errMsg)) {
            dbAdventMarkDone(errMsg || '今日已领');
            return { status: 'already', message: `圣诞日历：${errMsg || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${errMsg ? '：' + errMsg : ''}` };
        return { status: 'failed', message: `无法解析领取回执${errMsg ? '：' + errMsg : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnDbAdvent = guardLogin(dbAdventProbe);

// ---- VietMediaF Rigged Lucky Spin（tracker.vietmediaf.store/giveaways/2） ----
// 真实回执：POST /giveaways/2/claims，body 恒为 {}，带 X-CSRF-TOKEN / X-Requested-With。
// 站点每天只有 1 次免费，免费用完后下一次要 6000 BON —— 用户明确禁止付费转盘。
// 因此必须先读页面 data-config 的 remainingFreeToday > 0 才发请求，且绝不点页面 Spin 按钮
// （站点自带 canSpin() 在 BON 足够时会继续允许付费）。
const VMF_SPIN_HOST = 'tracker.vietmediaf.store';
const VMF_SPIN_PATH = '/giveaways/2';
const VMF_SPIN_CLAIM_PATH = '/giveaways/2/claims';
const VMF_SPIN_COOLDOWN = 30 * MIN;

const vmfSpinDone = () => dayDone(VMF_SPIN_LAST_DATE_KEY, VMF_SPIN_HOST, getSiteToday(VMF_SPIN_HOST));
const vmfSpinCooling = () => isCooling(VMF_SPIN_ATTEMPT_KEY, VMF_SPIN_COOLDOWN);
const vmfDecodeHtml = s => String(s || '')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

async function vmfReadSpinPage() {
    const page = await robustFetch(`https://${VMF_SPIN_HOST}${VMF_SPIN_PATH}`, {
        credentials: 'include',
        headers: { 'Accept': 'text/html', 'Referer': `https://${VMF_SPIN_HOST}/` },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(page) || page.status === 401 || page.status === 403) return { auth: true };
    if (page.status >= 500) return { maintenance: true, status: page.status };
    if (!page.ok) return { error: `页面读取失败 (HTTP ${page.status})` };
    const html = await page.text();
    const cm = html.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    const token = cm ? cm[1] : '';
    const raw = [...html.matchAll(/\sdata-config="([^"]+)"/gi)]
        .map(m => m[1]).find(v => /claimUrl/.test(v));
    let cfg = null;
    if (raw) { try { cfg = JSON.parse(vmfDecodeHtml(raw)); } catch (e) {} }
    return { token, cfg };
}

async function vmfSpinProbe() {
    if (vmfSpinDone()) {
        const r = GM_getValue(VMF_SPIN_LAST_REWARD_KEY, '');
        return { status: 'already', message: `幸运转盘：今日已领${r ? `（${r}）` : ''}` };
    }
    if (vmfSpinCooling()) return { status: 'skip', message: '幸运转盘：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    let pageInfo;
    try { pageInfo = await vmfReadSpinPage(); }
    catch (e) { return { status: 'failed', message: `页面读取异常：${e.message || e}` }; }
    if (pageInfo.auth) return authResult('会话已过期，需要重新登录');
    if (pageInfo.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${pageInfo.status})` };
    if (pageInfo.error) return { status: 'failed', message: pageInfo.error };

    const cfg = pageInfo.cfg;
    if (!cfg) return { status: 'failed', message: '未找到 luckyWheel 配置（活动可能已结束）' };
    const freeLeft = Math.max(0, Number(cfg.remainingFreeToday) || 0);
    if (freeLeft <= 0) {
        markDayDone(VMF_SPIN_LAST_DATE_KEY, VMF_SPIN_HOST, getSiteToday(VMF_SPIN_HOST));
        return { status: 'already', message: '幸运转盘：今日免费次数已用完（不花费 BON）' };
    }
    if (cfg.isAvailable === false) return { status: 'skip', message: '幸运转盘：活动当前不可用' };
    let token = pageInfo.token || String(cfg.csrfToken || '');
    if (!token) return { status: 'failed', message: '未找到 CSRF Token' };

    const post = tk => robustFetch(`https://${VMF_SPIN_HOST}${VMF_SPIN_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': tk,
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${VMF_SPIN_HOST}`,
            'Referer': `https://${VMF_SPIN_HOST}${VMF_SPIN_PATH}`,
        },
        data: '{}',
        timeout: 15000,
    }, 0, 2);

    try {
        let res = await post(token);
        if (res.status === 419 || res.status === 403) {
            // Token 过期：重新读一次页面取新 CSRF，只重试一次
            const again = await vmfReadSpinPage();
            if (!again.auth && again.token) { token = again.token; res = await post(token); }
        }
        if (loginRedirected(res)) return authResult('会话已过期，需要重新登录');
        if (res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const message = String((data && data.message) || '').trim();
        const label = String((data && data.reward_label) || '').trim();
        const type = String((data && data.prize_type) || '').trim();
        // 站点可能用 400/422 返回「今日已领」；先按文案归类，别误报失败。
        if (!res.ok && /already|claimed|tomorrow|used|已领|已经/i.test(message)) {
            markDayDone(VMF_SPIN_LAST_DATE_KEY, VMF_SPIN_HOST, getSiteToday(VMF_SPIN_HOST));
            return { status: 'already', message: `幸运转盘：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? `：${message}` : ''}` };
        if (data && (data.claim_row || label || type)) {
            markDayDone(VMF_SPIN_LAST_DATE_KEY, VMF_SPIN_HOST, getSiteToday(VMF_SPIN_HOST));
            GM_setValue(VMF_SPIN_LAST_REWARD_KEY, label || message || '已领取');
            bumpRetryFail(VMF_SPIN_ATTEMPT_KEY);
            const display = type === 'none' ? `未中奖（${label || message || '下次好运'}）` : (label || message || '领取成功');
            return { status: 'claimed', message: `幸运转盘：${display}` };
        }
        if (/already|claimed|tomorrow|used|已领/i.test(message)) {
            markDayDone(VMF_SPIN_LAST_DATE_KEY, VMF_SPIN_HOST, getSiteToday(VMF_SPIN_HOST));
            return { status: 'already', message: `幸运转盘：${message || '今日已领'}` };
        }
        return { status: 'failed', message: `无法解析领取响应${message ? `：${message}` : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
// 探针即领取：直接 POST claims，不开 tab、不点 Spin 按钮，避免误触 6000 BON 付费转盘
const claimOnVmfSpin = guardLogin(vmfSpinProbe);

// ---- c411.org Noël 圣诞日历（12/1–12/24）----
// 页面：/community/noel/calendrier，按钮「Récupérer mon cadeau」，领后变「Revenez demain pour le suivant」。
// 接口：GET /api/advent/calendar 读当天 slot/状态；POST /api/advent/gifts/open
//       body {kind:'daily', slot:<today>}，header csrf-token（来自页面 meta[name=csrf-token]）。
// 回执 draw.rewards[].detail.bytes 按 1024^3 换算 GB（161061273600 = 150 GB）。
const C411_HOST = 'c411.org';
const C411_CALENDAR_PATH = '/community/noel/calendrier';
const C411_API_CALENDAR = '/api/advent/calendar';
const C411_API_OPEN = '/api/advent/gifts/open';
const C411_CALENDAR_COOLDOWN = 30 * MIN;
const c411CalendarToday = () => getSiteToday(C411_HOST);
const c411CalendarInSeason = () => {
    const p = c411CalendarToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 24;
};
const c411CalendarDone = () => GM_getValue(C411_CALENDAR_LAST_DATE_KEY, '') === c411CalendarToday();
const c411CalendarCooling = () => isCooling(C411_CALENDAR_ATTEMPT_KEY, C411_CALENDAR_COOLDOWN);

function c411FormatReward(r) {
    const effect = String((r && r.effect) || '');
    const d = (r && r.detail) || {};
    if (effect === 'go_credit' && d.bytes != null) {
        const gb = Number(d.bytes) / 1073741824;
        return `${Number.isFinite(gb) ? gb.toFixed(2).replace(/\.00$/, '') : d.bytes} GB`;
    }
    if (effect === 'dl_unitaire_free' && d.count != null) return `${d.count} 个免费下载`;
    if (effect === 'zen_credit' && d.amount != null) return `${d.amount} Zen`;
    if (effect === 'win_item' && d.pool) return `物品：${String(d.pool).split(':')[0]}`;
    if (effect === 'win_pack' && d.pack_slug) return `礼包：${d.pack_slug}`;
    return effect || String((r && r.label) || '') || '';
}
function c411RewardText(rewards) {
    const parts = (Array.isArray(rewards) ? rewards : []).map(c411FormatReward).filter(Boolean);
    return parts.slice(0, 3).join(' + ');
}
function c411MetaToken(html) {
    const m = String(html || '').match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || String(html || '').match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    return m ? m[1].trim() : '';
}
async function c411CsrfToken() {
    if (HOST === C411_HOST) {
        const m = document.querySelector('meta[name="csrf-token"]');
        if (m && m.content) return { token: String(m.content).trim() };
    }
    const page = await robustFetch(`https://${C411_HOST}${C411_CALENDAR_PATH}`, {
        credentials: 'include',
        headers: { 'Accept': 'text/html', 'Referer': `https://${C411_HOST}/` },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(page) || page.status === 401 || page.status === 403) return { auth: true };
    if (!page.ok) return { error: `日历页读取失败 (HTTP ${page.status})` };
    const html = await page.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const token = c411MetaToken(html);
    return token ? { token } : { error: '未找到 csrf-token' };
}
async function c411ReadCalendar() {
    const res = await robustFetch(`https://${C411_HOST}${C411_API_CALENDAR}`, {
        credentials: 'include',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json',
            'Referer': `https://${C411_HOST}${C411_CALENDAR_PATH}`,
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历状态读取失败 (HTTP ${res.status})` };
    try { return { data: JSON.parse((await res.text()).trim()) }; }
    catch (e) { return { error: '日历状态不是合法 JSON' }; }
}
async function c411OpenGift(day, token) {
    return robustFetch(`https://${C411_HOST}${C411_API_OPEN}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'csrf-token': token,
            'X-CSRF-TOKEN': token,
            'Origin': `https://${C411_HOST}`,
            'Referer': `https://${C411_HOST}${C411_CALENDAR_PATH}`,
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: JSON.stringify({ kind: 'daily', slot: day }),
        timeout: 15000,
    }, 0, 2);
}
async function c411CalendarProbe() {
    if (!c411CalendarInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (c411CalendarDone()) {
        const r = GM_getValue(C411_CALENDAR_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${r ? `（${r}）` : ''}` };
    }
    if (c411CalendarCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const cal = await c411ReadCalendar();
    if (cal.auth) return authResult('会话已过期，需要重新登录');
    if (cal.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${cal.status})` };
    if (cal.error) return { status: 'failed', message: cal.error };
    const data = cal.data || {};
    if (data.live === false) return { status: 'notopen', message: '圣诞日历未开放' };
    const day = Number(data.today) || 0;
    if (day < 1 || day > 24) return { status: 'notopen', message: `今日无日历礼物（slot=${day || '?'}）` };
    const gift = (Array.isArray(data.gifts) ? data.gifts : []).find(g => Number(g.day) === day);
    if (!gift) return { status: 'notopen', message: `未找到第 ${day} 天的礼物` };
    const known = c411RewardText(gift.rewards);
    if (gift.state === 'opened') {
        GM_setValue(C411_CALENDAR_LAST_DATE_KEY, c411CalendarToday());
        GM_setValue(C411_CALENDAR_LAST_REWARD_KEY, known || `第 ${day} 天礼物`);
        return { status: 'already', message: `圣诞日历：今日已领${known ? `（${known}）` : ''}` };
    }
    if (gift.state === 'locked') return { status: 'notopen', message: `第 ${day} 天的礼物尚未解锁` };

    let csrf = await c411CsrfToken();
    if (csrf.auth) return authResult('会话已过期，需要重新登录');
    if (csrf.error) return { status: 'failed', message: csrf.error };
    bumpRetryFail(C411_CALENDAR_ATTEMPT_KEY);

    try {
        let res = await c411OpenGift(day, csrf.token);
        if (res.status === 419 || res.status === 403) {
            csrf = await c411CsrfToken();
            if (csrf.auth) return authResult('会话已过期，需要重新登录');
            if (!csrf.error) { csrf = { token: csrf.token }; res = await c411OpenGift(day, csrf.token); }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let out = null;
        try { const t = (await res.text()).trim(); if (t) out = JSON.parse(t); } catch (e) {}
        const message = String((out && out.message) || '').trim();
        if (res.ok && out && out.success === true) {
            const shown = c411RewardText(out.draw && out.draw.rewards) || known || `第 ${day} 天礼物`;
            GM_setValue(C411_CALENDAR_LAST_DATE_KEY, c411CalendarToday());
            GM_setValue(C411_CALENDAR_LAST_REWARD_KEY, shown);
            bumpRetryFail(C411_CALENDAR_ATTEMPT_KEY);
            return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
        }
        if (/already|claimed|tomorrow|opened|已领|已经/i.test(message)) {
            GM_setValue(C411_CALENDAR_LAST_DATE_KEY, c411CalendarToday());
            GM_setValue(C411_CALENDAR_LAST_REWARD_KEY, known || message || `第 ${day} 天礼物`);
            return { status: 'already', message: `圣诞日历：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? '：' + message : ''}` };
        return { status: 'failed', message: `无法解析领取响应${message ? '：' + message : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnC411Calendar = guardLogin(c411CalendarProbe);

// ---- happyfappy.net 圣诞日历（events.php?id=5，12/1–12/24）----
// 页面：https://www.happyfappy.net/events.php?id=5，区块 section#gift-event-calendar。
// 未领：form[data-event-claim][action="/events.php"]，hidden token / event=5 / date=YYYY-MM-DD；
// 已领：section#gift-open.is-open + p.gift-event-reward[data-event-reward]（如 "10,000 credits"）。
// 接口：POST /events.php，application/x-www-form-urlencoded，body token/event/date。
// 页脚明确「One gift per day · Resets at 00:00 UTC」，所以用 UTC 日期；
// date 优先取页面表单 hidden 值，避免本地时钟与站点不一致。
const HAPPY_HOST = 'happyfappy.net';
const HAPPY_EVENT_PATH = '/events.php?id=5';
const HAPPY_CLAIM_PATH = '/events.php';
const HAPPY_ADVENT_COOLDOWN = 30 * MIN;
const happyAdventToday = () => getSiteToday(HAPPY_HOST);
const happyAdventInSeason = () => {
    const d = new Date();
    return d.getUTCMonth() === 11 && d.getUTCDate() >= 1 && d.getUTCDate() <= 24;
};
const happyAdventDone = () => dayDone(HAPPY_ADVENT_LAST_DATE_KEY, HAPPY_HOST, happyAdventToday());
const happyAdventCooling = () => isCooling(HAPPY_ADVENT_ATTEMPT_KEY, HAPPY_ADVENT_COOLDOWN);

function happyParseCalendar(html, date) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const calendar = doc.querySelector('#gift-event-calendar');
    if (!calendar) return { found: false };
    const form = calendar.querySelector('form[data-event-claim]')
        || calendar.querySelector('#gift-open form[method="post"][action*="events.php"]');
    const val = name => {
        const el = form && form.querySelector(`input[name="${name}"]`);
        return el ? String(el.value || '').trim() : '';
    };
    const token = val('token');
    const event = val('event') || '5';
    const formDate = val('date') || date || happyAdventToday();
    // 只认 date 对应的那一格，避免像 Aftershock 那样把旧门回执当成今天已领。
    const dayNum = Number(String(formDate).slice(-2));
    const cells = [...calendar.querySelectorAll('.gift-event-day')];
    const dayCell = (Number.isFinite(dayNum) && dayNum >= 1 && dayNum <= 24
        ? cells.find(el => new RegExp(`(^|\\s)${dayNum}\\s+Dec\\b`, 'i').test((el.textContent || '').replace(/\s+/g, ' ').trim()))
        : null) || calendar.querySelector('.gift-event-day.is-today');
    const cellState = dayCell && dayCell.classList.contains('is-open') ? 'opened'
        : (dayCell && dayCell.classList.contains('is-today') ? 'today' : 'locked');
    const gift = calendar.querySelector('#gift-open') || doc.querySelector('#gift-open');
    const rewardEl = gift && (gift.querySelector('[data-event-reward]') || gift.querySelector('.gift-event-reward'));
    const reward = rewardEl ? (rewardEl.textContent || rewardEl.innerText || '').replace(/\s+/g, ' ').trim() : '';
    const notices = [...calendar.querySelectorAll('.gift-event-message, .alert, .error, .success, [role="status"]')]
        .map(el => (el.textContent || el.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    return {
        found: true, hasForm: !!form, token, event, date: formDate, dayNum, cellState,
        openedCount: cells.filter(el => el.classList.contains('is-open')).length,
        reward, openedGift: !!(gift && gift.classList.contains('is-open')),
        notice: notices.join(' | ').slice(0, 240),
    };
}
async function happyReadCalendar() {
    const res = await robustFetch(`https://${HAPPY_HOST}${HAPPY_EVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${HAPPY_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const s = happyParseCalendar(html, happyAdventToday());
    if (!s.found) return { error: '未找到圣诞日历区块（页面结构可能已变化）' };
    return s;
}
async function happyOpenGift(s) {
    const body = new URLSearchParams({ token: s.token, event: s.event, date: s.date }).toString();
    return robustFetch(`https://${HAPPY_HOST}${HAPPY_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded',
            'Origin': `https://${HAPPY_HOST}`,
            'Referer': `https://${HAPPY_HOST}${HAPPY_EVENT_PATH}`,
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'same-origin',
            'Sec-Fetch-User': '?1',
            'Upgrade-Insecure-Requests': '1',
        },
        data: body,
        timeout: 15000,
    }, 0, 2);
}
async function happyAdventProbe() {
    if (!happyAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (happyAdventDone()) {
        const r = GM_getValue(HAPPY_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${r ? `（${r}）` : ''}` };
    }
    if (happyAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const page = await happyReadCalendar();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const known = page.reward || (page.cellState === 'opened' ? `第 ${page.dayNum} 天礼物` : '');
    if (page.cellState === 'opened' || (page.openedGift && page.reward)) {
        markDayDone(HAPPY_ADVENT_LAST_DATE_KEY, HAPPY_HOST, happyAdventToday());
        if (known) GM_setValue(HAPPY_ADVENT_LAST_REWARD_KEY, known);
        return { status: 'already', message: `圣诞日历：今日已领${known ? `（${known}）` : ''}` };
    }
    if (!page.hasForm || !page.token) {
        if (page.cellState === 'locked') return { status: 'notopen', message: `第 ${page.dayNum || '?'} 天的礼物尚未解锁` };
        return { status: 'skip', message: '未找到今日礼物表单（页面结构可能已变化）' };
    }

    bumpRetryFail(HAPPY_ADVENT_ATTEMPT_KEY);
    try {
        let res = await happyOpenGift(page);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        const html = await res.text();
        const out = happyParseCalendar(html, page.date);
        const notice = out.found && out.notice ? out.notice : page.notice;
        if (res.ok && out.found && (out.cellState === 'opened' || (out.openedGift && out.reward) || (!out.hasForm && out.reward))) {
            const shown = out.reward || `第 ${page.dayNum} 天礼物`;
            markDayDone(HAPPY_ADVENT_LAST_DATE_KEY, HAPPY_HOST, happyAdventToday());
            GM_setValue(HAPPY_ADVENT_LAST_REWARD_KEY, shown);
            bumpRetryFail(HAPPY_ADVENT_ATTEMPT_KEY);
            return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
        }
        if (/already|claimed|tomorrow|opened|已领|已经/i.test(notice)) {
            markDayDone(HAPPY_ADVENT_LAST_DATE_KEY, HAPPY_HOST, happyAdventToday());
            GM_setValue(HAPPY_ADVENT_LAST_REWARD_KEY, (out.found && out.reward) || notice || `第 ${page.dayNum} 天礼物`);
            return { status: 'already', message: `圣诞日历：${notice || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${notice ? `：${notice}` : ''}` };
        return { status: 'failed', message: '提交后未确认礼物状态，请手动检查' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnHappyAdvent = guardLogin(happyAdventProbe);

// ---- mese-vilag.net 圣诞日历（/adventinaptar.php，12/1–12/24）----
// 真实请求：POST /adventinaptar.php，application/x-www-form-urlencoded，body kat=yes&day=N。
// 成功提示：A mai napon az adventi naptár +60 perc seed időt rejtett!（当日奖励显示在提示框/DOM）。
// 已领取 JSON：{"wrong":true,"text":"Ezt a napot már kinyitottad!"}。
// 该接口没有 CSRF 字段；只提交当天日期，不补领往日。成功回执可能为空，因此回读页面奖励表。
const MESE_HOST = 'mese-vilag.net';
const BIGCORE_HOST = 'bigcore.eu';
const PUNCK_HOST = 'punck-tracker.net';
// 2026-12-18：beload.org 圣诞日历，同一套匈牙利日历脚本（POST /adventinaptar.php，kat=yes&day=N）。
const BL_HOST = 'beload.org';
// 2026-12-12：torrentmasters.org 域名已关停（/advent/ 实测 HTTP 503），圣诞日历迁到 torrentmasters.pro。
const TM_HOST = 'torrentmasters.pro';
const TM_OLD_HOST = 'torrentmasters.org';
// bitbazis.net 3D 日历：展示页（GET/回读/手动链接）与领取接口（POST）是两个不同路径。
const BB_HOST = 'bitbazis.net';
const BB_READ_PATH = '/advent/naptar.php';
const BB_POST_PATH = '/adventinaptar.php';
const HU_ADVENT_PATH = '/adventinaptar.php';
const MESE_ADVENT_PATH = HU_ADVENT_PATH;
const BIGCORE_ADVENT_PATH = HU_ADVENT_PATH;
const PUNCK_ADVENT_PATH = HU_ADVENT_PATH;
const BL_ADVENT_PATH = HU_ADVENT_PATH;
// torrentmasters.pro 用同一套匈牙利日历脚本，但入口是 /advent/（不是 /adventinaptar.php）。
const TM_ADVENT_PATH = '/advent/';
const MESE_ADVENT_COOLDOWN = 30 * MIN;
// mese-vilag.net 与 bigcore.eu 是同一套匈牙利日历脚本：POST kat=yes&day=N。
// bigcore 抓包回执：{"wrong":false,"text":"A mai napon az adventi naptár +7,200 bónuszpont rejtett!","type":"seedbonus","price":"7,200 bónuszpont"}。
// 两站状态键隔离；bigcore 的 POST Referer 按抓包用 /index.php，mese 沿用原 /adventinaptar.php。
const HU_ADVENT_HOSTS = {
    [MESE_HOST]: {
        date: MESE_ADVENT_LAST_DATE_KEY, reward: MESE_ADVENT_LAST_REWARD_KEY,
        attempt: MESE_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest', path: MESE_ADVENT_PATH,
        postReferer: `https://${MESE_HOST}${HU_ADVENT_PATH}`,
    },
    [BIGCORE_HOST]: {
        date: BIGCORE_ADVENT_LAST_DATE_KEY, reward: BIGCORE_ADVENT_LAST_REWARD_KEY,
        attempt: BIGCORE_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest', path: BIGCORE_ADVENT_PATH,
        postReferer: `https://${BIGCORE_HOST}/index.php`,
    },
    // punck-tracker 抓包 Referer 就是 /adventinaptar.php（与 mese 一致）。
    [PUNCK_HOST]: {
        date: PUNCK_ADVENT_LAST_DATE_KEY, reward: PUNCK_ADVENT_LAST_REWARD_KEY,
        attempt: PUNCK_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest', path: PUNCK_ADVENT_PATH,
        postReferer: `https://${PUNCK_HOST}${HU_ADVENT_PATH}`,
    },
    // beload.org 抓包 Referer 就是 /adventinaptar.php；门用 .da-door.is-today/is-open 标记。
    [BL_HOST]: {
        date: BL_ADVENT_LAST_DATE_KEY, reward: BL_ADVENT_LAST_REWARD_KEY,
        attempt: BL_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest', path: BL_ADVENT_PATH,
        postReferer: `https://${BL_HOST}${HU_ADVENT_PATH}`,
    },
    // torrentmasters.pro 抓包：POST /advent/，Referer 也是 /advent/；格子用 #nyeremeny_N。
    [TM_HOST]: {
        date: TM_ADVENT_LAST_DATE_KEY, reward: TM_ADVENT_LAST_REWARD_KEY,
        attempt: TM_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest', path: TM_ADVENT_PATH,
        postReferer: `https://${TM_HOST}${TM_ADVENT_PATH}`,
    },
    // bitbazis.net：3D 日历展示页 /advent/naptar.php（内嵌 #advent-state JSON），
    // 领取 POST /adventinaptar.php，Referer 按抓包为展示页，且不带 X-Requested-With / Accept: */*。
    // 回执虽给 wrong:false，仍强制回读展示页确认 claims[day] 真正入账。
    [BB_HOST]: {
        date: BB_ADVENT_LAST_DATE_KEY, reward: BB_ADVENT_LAST_REWARD_KEY,
        attempt: BB_ADVENT_ATTEMPT_KEY, tz: 'Europe/Budapest',
        path: BB_POST_PATH, readPath: BB_READ_PATH,
        postReferer: `https://${BB_HOST}${BB_READ_PATH}`,
        postAccept: '*/*', noXhr: true, requireReadback: true,
    },
};
const huAdventCfg = host => {
    const cfg = HU_ADVENT_HOSTS[host] || HU_ADVENT_HOSTS[MESE_HOST];
    return { ...cfg, path: cfg.path || HU_ADVENT_PATH };
};
const meseAdventToday = (host = MESE_HOST) => getSiteToday(host);
const meseAdventInSeason = (host = MESE_HOST) => {
    const d = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: huAdventCfg(host).tz, year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(d);
    const get = t => Number((parts.find(p => p.type === t) || {}).value || 0);
    return get('month') === 12 && get('day') >= 1 && get('day') <= 24;
};
const meseAdventDone = (host = MESE_HOST) => GM_getValue(huAdventCfg(host).date, '') === meseAdventToday(host);
const meseAdventCooling = (host = MESE_HOST) => isCooling(huAdventCfg(host).attempt, MESE_ADVENT_COOLDOWN);
// 匈牙利站常写「7,200 bónuszpont」（逗号是千分位）；统一成 7200 BON 便于面板显示。
const huNormalizeReward = raw => {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    const m = s.match(/([\d][\d\s.,]*)\s*(?:bónuszpont|bonuszpont|bonus\s*points?|BON)/i);
    if (!m) return s;
    const numText = m[1].replace(/\s/g, '').replace(/,(?=\d{3}(?:\D|$))/g, '');
    const num = parseFloat(numText);
    return Number.isFinite(num) ? `${Math.round(num)} BON` : s;
};

function meseParseCalendar(html, day) {
    const rawHtml = String(html || '');
    // bitbazis.net 等 3D 日历：当天是否已领只由 <script id="advent-state"> 的 claims 决定，
    // 页面没有 #nyeremeny_N / "N. nap" 表格，通用 DOM 解析会误判成未领而重复 POST。
    const stateMatch = rawHtml.match(/<script[^>]+id=["']advent-state["'][^>]*>([\s\S]*?)<\/script>/i);
    if (stateMatch) {
        try {
            const st = JSON.parse(stateMatch[1].trim());
            const claim = st && st.claims && st.claims[String(day)];
            const label = claim && (claim.label || (claim.amount ? `${claim.amount} bónuszpont` : ''));
            return {
                reward: claim ? (label || '') : '',
                already: !!claim,
                success: false,
                stateJson: true,
                serverTime: Number(st && st.time) || 0,
            };
        } catch (e) { /* 状态 JSON 异常时落回通用 DOM 解析 */ }
    }
    const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
    const clean = el => (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();
    let reward = '';
    // 2026-12-18 beload.org 风格：24 扇门 <button class="da-door is-today|is-open|is-locked" data-day="N">
    // DOM 乱序，必须按 data-day 精确匹配当天门，不能按位置推算。
    // is-open（无 disabled）且 caption 是奖励文案 → 已领；is-today → 当天可领；is-locked → 未开放。
    const blDoor = doc.querySelector(`.da-door[data-day="${day}"]`);
    if (blDoor) {
        const cls = String(blDoor.className || '');
        const caption = clean(blDoor.querySelector('.da-door-caption'));
        // is-open 且 caption 变奖励文案（不再是 "December N."）才算已领；
        // is-today 是当天可领，必须 already/success 都为 false 才能继续 POST 领取。
        const opened = /is-open/.test(cls);
        const rewardTxt = opened && caption && !/^December\b/i.test(caption) ? caption : '';
        return { reward: rewardTxt, already: !!rewardTxt, success: false, blDoor: true };
    }
    // torrentmasters / punck-tracker 风格：td.elem + #nyeremeny_N，
    // 未开为 "(Nincs nyitva)"，已开为 "(3,600 bónuszpont)" / "(500,00 MB feltöltés)"。
    const gift = doc.getElementById(`nyeremeny_${day}`);
    if (gift) {
        const txt = clean(gift).replace(/^\(/, '').replace(/\)$/, '').trim();
        const unopened = /Nincs\s+nyitva/i.test(txt) || !txt;
        return { reward: unopened ? '' : txt, already: !unopened, success: false, nyeremeny: true };
    }
    // 页面表格两列：Nyeremény（奖励） / Nap（日期），日期文本为“2. nap”。
    for (const row of [...doc.querySelectorAll('tr')]) {
        const cells = [...row.children].map(clean);
        const dayCell = cells.find(t => new RegExp(`^${day}\\.\\s*nap$`, 'i').test(t));
        if (dayCell) {
            reward = cells.find(t => t && t !== dayCell) || '';
            if (reward) break;
        }
    }
    // 兼容非 table 结构：只取同一容器中紧邻“N. nap”的短文本，避免扫到整页。
    if (!reward) {
        for (const el of [...doc.querySelectorAll('div, li, p, span')]) {
            if (new RegExp(`^${day}\\.\\s*nap$`, 'i').test(clean(el))) {
                const box = clean(el.parentElement);
                const m = box.match(new RegExp(`^${day}\\.\\s*nap\\s+(.{2,100}?)(?:\\s+\\d+\\.\\s*nap|$)`, 'i'));
                if (m) { reward = m[1].trim(); break; }
            }
        }
    }
    const text = clean(doc.body);
    return {
        reward,
        already: /Ezt\s+a\s+napot\s+m[aá]r\s+kinyitottad/i.test(text),
        success: /A\s+mai\s+napon\s+az\s+adventi\s+napt[aá]r/i.test(text),
    };
}

async function meseReadCalendar(day, host = MESE_HOST) {
    const cfg = huAdventCfg(host);
    const readPath = cfg.readPath || cfg.path;
    const res = await robustFetch(`https://${host}${readPath}`, {
        credentials: 'include',
        headers: {
            'Accept': cfg.readAccept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': cfg.readReferer || `https://${host}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return meseParseCalendar(html, day);
}

async function meseOpenGift(day, host = MESE_HOST) {
    const cfg = huAdventCfg(host);
    const headers = {
        'Accept': cfg.postAccept || 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'Origin': `https://${host}`,
        'Referer': cfg.postReferer,
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
    };
    // 多数匈牙利站带 XHR 头；bitbazis 抓包里没有，按 cfg 关闭以免被服务端拒绝。
    if (!cfg.noXhr) headers['X-Requested-With'] = 'XMLHttpRequest';
    return robustFetch(`https://${host}${cfg.path}`, {
        method: 'POST', credentials: 'include',
        headers,
        data: new URLSearchParams({ kat: 'yes', day: String(day) }).toString(),
        timeout: 15000,
    }, 0, 2);
}

async function meseAdventProbe(host = MESE_HOST) {
    const cfg = huAdventCfg(host);
    if (!meseAdventInSeason(host)) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    // 兼容旧版错误键：历史版本 noteServerDay('#dN') 后 markDayDone 会把日期键写成
    // "#d6"，而 meseAdventDone() 用严格等于本地日期（YYYY-MM-DD）判定，两者不匹配 →
    // 回执明明「今日已领」，面板却一直显示未领/领取中，还会反复扫描到重试次数用尽。
    // 检测到旧格式即清除日期键、服务端日标识与失败冷却，让本轮重新读页并写入正确日期键。
    const legacyStored = String(GM_getValue(cfg.date, '') || '');
    if (/^#d\d{1,2}$/.test(legacyStored)) {
        clearDayDone(cfg.date);
        GM_setValue(SERVER_DAY_KEY_PREFIX + host, { mark: '', ts: 0 });
        GM_deleteValue(cfg.attempt);
        log(`[HUAdvent] ${host} 清理旧版 #dN 日期键（${legacyStored}），重新校准`);
    }
    // 服务端日优先：日期键命中但本轮未做过服务端复核时，继续读页面确认，
    // 避免跨日界时把昨天的记录误判为今天已领（复核后写回，当日不再重复读页）。
    if (meseAdventDone(host) && !dayNeedsReverify(host)) {
        const reward = GM_getValue(cfg.reward, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (meseAdventCooling(host)) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    const today = meseAdventToday(host);
    const day = Number(today.slice(-2));
    let page;
    try { page = await meseReadCalendar(day, host); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    // 服务端日标识观测：页面给出的当天 day 数字优先于本地时区推算
    noteServerDay(host, '#d' + day, 'page');
    markDayVerified(host);
    if (page.already || page.success) {
        const reward = huNormalizeReward(page.reward) || `第 ${day} 天礼物`;
        GM_setValue(cfg.date, today); // 与 meseAdventDone 的本地日期基准一致，勿用 markDayDone（会被 #dN 污染）
        GM_setValue(cfg.reward, reward);
        return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
    }

    bumpRetryFail(cfg.attempt);
    try {
        log(`[HUAdvent] ${host} POST ${cfg.path} · kat=yes&day=${day}`);
        const res = await meseOpenGift(day, host);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        const raw = (await res.text()).trim();
        let out = null;
        try { if (raw) out = JSON.parse(raw); } catch (e) {}
        const notice = String((out && (out.text || out.message)) || raw || '').trim();
        const responseReward = huNormalizeReward(out && (out.price || out.reward || out.prize));
        if (out && (out.wrong === true || /Ezt\s+a\s+napot\s+m[aá]r\s+kinyitottad/i.test(notice))) {
            // bitbazis 等以 claims 为准的站：回执说「已领」也必须回读确认当天确实入账，
            // 防止把「日期不对 / 未开放」误记成已领而漏领。
            if (cfg.requireReadback) {
                const reread = await meseReadCalendar(day, host);
                if (reread.auth) return authResult('会话已过期，需要重新登录');
                if (!(reread.already || reread.success)) {
                    return { status: 'failed', message: `回执称已领但页面未确认：${notice.slice(0, 120)}` };
                }
                const reward = huNormalizeReward(reread.reward || page.reward) || `第 ${day} 天礼物`;
                GM_setValue(cfg.date, today); // 与 meseAdventDone 的本地日期基准一致，勿用 markDayDone（会被 #dN 污染）
                GM_setValue(cfg.reward, reward);
                return { status: 'already', message: `圣诞日历：${notice || '今日已领'}（${reward}）` };
            }
            const reward = huNormalizeReward(page.reward) || `第 ${day} 天礼物`;
            GM_setValue(cfg.date, today); // 与 meseAdventDone 的本地日期基准一致，勿用 markDayDone（会被 #dN 污染）
            GM_setValue(cfg.reward, reward);
            return { status: 'already', message: `圣诞日历：${notice || '今日已领'}（${reward}）` };
        }
        if (out && (out.ok === false || out.success === false || out.error)) {
            return { status: 'failed', message: `领取失败：${notice || '站点返回错误'}` };
        }
        let reward = responseReward || huNormalizeReward(page.reward);
        // wrong:false 明确表示站点未报错；torrentmasters 只回 HTTP 200，正文可能为空或无 price。
        let confirmed = !!(out && (out.ok === true || out.success === true || out.wrong === false))
            || /A\s+mai\s+napon\s+az\s+adventi\s+napt[aá]r/i.test(notice);
        // 未在回执中明确成功时，一律回读页面确认当天格子确实已开，避免 HTTP 200 误判。
        // requireReadback（bitbazis）：即便回执 wrong:false，也必须回读 #advent-state.claims 确认入账。
        if (!confirmed || cfg.requireReadback) {
            const after = await meseReadCalendar(day, host);
            if (after.auth) return authResult('会话已过期，需要重新登录');
            let readbackOk = false;
            if (!after.error && !after.maintenance) {
                reward = huNormalizeReward(after.reward) || reward;
                readbackOk = !!(after.already || after.success);
                // 该站成功时不输出 JSON，只由页面 JS 弹提示；空回执 + 可正常回读即视为成功。
                confirmed = confirmed || after.already || after.success || !raw;
            }
            if (cfg.requireReadback && !readbackOk) {
                return { status: 'failed', message: '提交后回读未确认当天礼物已入账，不写已领' };
            }
        }
        if (!confirmed) return { status: 'failed', message: `提交后未确认领取结果${notice ? `：${notice.slice(0, 160)}` : ''}` };
        const shown = reward || `第 ${day} 天礼物`;
        GM_setValue(cfg.date, today); // 与 meseAdventDone 的本地日期基准一致，勿用 markDayDone（会被 #dN 污染）
        GM_setValue(cfg.reward, shown);
        bumpRetryFail(cfg.attempt);
        return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const bigcoreAdventProbe = () => meseAdventProbe(BIGCORE_HOST);
const punckAdventProbe = () => meseAdventProbe(PUNCK_HOST);
const blAdventProbe = () => meseAdventProbe(BL_HOST);
const tmAdventProbe = () => meseAdventProbe(TM_HOST);
const bbAdventProbe = () => meseAdventProbe(BB_HOST);
// dispatchHandler 会传入 cfg；这里固定 host，避免 cfg 被误当 host 参数。
const claimOnMeseAdvent = guardLogin(() => meseAdventProbe(MESE_HOST));
const claimOnBigcoreAdvent = guardLogin(() => meseAdventProbe(BIGCORE_HOST));
const claimOnPunckAdvent = guardLogin(() => meseAdventProbe(PUNCK_HOST));
const claimOnBlAdvent = guardLogin(() => meseAdventProbe(BL_HOST));
const claimOnTmAdvent = guardLogin(() => meseAdventProbe(TM_HOST));
const claimOnBbAdvent = guardLogin(() => meseAdventProbe(BB_HOST));

// ---- midnightscene.cc /events 双任务（Daily login + Advent Calendar）----
// 2026-12-05 重写：通用 UNIT3D /events 探针不认识这两个子页的 DOM（Daily 用
// .events__prize-icon--today-unclaimed，Advent 用 li[data-event-status]），导致两个奖励都领不到。
// 两个页面都是 Laravel 原生表单：POST /events/<daily|advent>/claims，body _token=<该页自己的 token>。
// 实测两个页面 _token 不同（见抓取材料），必须各自从各自页面提取，绝不混用。
// 日界：Advent 页面 data-event-countdown 的 datetime 是 2026-12-06T00:00:00+00:00 → UTC 00:00。
const MSE_HOST = 'midnightscene.cc';
const MSE_DAILY_PATH = '/events/daily';
const MSE_ADVENT_PATH = '/events/advent';
const MSE_CLAIM_PATHS = { daily: '/events/daily/claims', advent: '/events/advent/claims' };
const MSE_LABELS = { daily: 'Daily login', advent: '圣诞日历' };
const MSE_COOLDOWN = 30 * MIN;
const MSE_PROBE_BUDGET = 10000;
const MSE_STATE_KEYS = {
    daily: { date: 'pt_mse_daily_last_date', reward: 'pt_mse_daily_last_reward', attempt: 'pt_mse_daily_last_attempt' },
    advent: { date: 'pt_mse_advent_last_date', reward: 'pt_mse_advent_last_reward', attempt: 'pt_mse_advent_last_attempt' },
};
const mseToday = () => getSiteToday(MSE_HOST); // UTC（SITE_TIMEZONE_OVERRIDES）
const mseText = v => {
    if (v == null) return '';
    if (typeof v === 'string') return v.replace(/\s+/g, ' ').trim();
    return String((v.textContent || v.innerText || '')).replace(/\s+/g, ' ').trim();
};
const mseInSeason = kind => {
    if (kind === 'daily') return true;
    const d = mseToday();
    const month = Number(d.slice(5, 7)), day = Number(d.slice(8, 10));
    return month === 12 && day >= 1 && day <= 25; // 页面标注 Dec 1 – Dec 25, 2026
};
const mseDone = kind => GM_getValue(MSE_STATE_KEYS[kind].date, '') === mseToday();
const mseCooling = kind => isCooling(MSE_STATE_KEYS[kind].attempt, MSE_COOLDOWN);
const mseDailyLabel = () => {
    const d = mseToday();
    const dt = new Date(`${d}T12:00:00Z`);
    return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' })
        .format(dt).replace(',', ''); // "Dec 5"
};

function mseParseDaily(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const label = mseDailyLabel();
    let found = false, state = 'unknown', reward = '', token = '', action = '';
    for (const art of [...doc.querySelectorAll('.events__list-item .events__prize')]) {
        if (mseText(art.querySelector('.events__prize-heading')) !== label) continue;
        found = true;
        const icon = art.querySelector('[class*="events__prize-icon--"]');
        const cls = icon ? String(icon.getAttribute('class') || '') : '';
        const form = art.querySelector('form'); // 不依赖 action 文案；同源校验在 mseSubmit 做
        const input = form && form.querySelector('input[name="_token"]');
        token = input ? String(input.getAttribute('value') || '') : '';
        action = form ? String(form.getAttribute('action') || '') : '';
        reward = [...art.querySelectorAll('.events__prize-winnings-list li')]
            .map(mseText).filter(Boolean).join('，');
        if (/events__prize-icon--today-claimed\b/.test(cls)) state = 'claimed';
        else if (/events__prize-icon--today-unclaimed\b/.test(cls)) state = token ? 'available' : 'unknown';
        else if (/events__prize-icon--past\b/.test(cls)) state = 'missed';
        else if (/events__prize-icon--future\b/.test(cls)) state = 'waiting';
        break;
    }
    return { found, state, label, token, action, reward };
}

function mseParseAdvent(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const today = mseToday();
    const item = [...doc.querySelectorAll('li[data-event-item="true"]')]
        .find(n => n.getAttribute('data-event-day') === today);
    if (!item) return { found: false, state: 'unknown', token: '', action: '', reward: '' };
    const status = String(item.getAttribute('data-event-status') || '');
    const cls = String(item.getAttribute('class') || '');
    const isToday = /themed-event__item--today\b/.test(cls);
    const form = item.querySelector('form');
    const input = form && form.querySelector('input[name="_token"]');
    const token = input ? String(input.getAttribute('value') || '') : '';
    const action = form ? String(form.getAttribute('action') || '') : '';
    const reward = [...item.querySelectorAll('.themed-event__winnings li')]
        .map(mseText).filter(Boolean).join('，');
    let state;
    if (status === 'claimed') state = 'claimed';
    else if (status === 'available' && isToday) state = token ? 'available' : 'unknown';
    else if (status === 'available') state = 'missed'; // 补领日不碰
    else if (status === 'upcoming') state = 'waiting';
    else state = 'unknown';
    return { found: true, state, today, isToday, token, action, reward };
}

const mseParse = (kind, html) => (kind === 'daily' ? mseParseDaily(html) : mseParseAdvent(html));

async function mseRead(kind) {
    const path = kind === 'daily' ? MSE_DAILY_PATH : MSE_ADVENT_PATH;
    const res = await robustFetch(`https://${MSE_HOST}${path}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${MSE_HOST}/events`,
        },
        timeout: 15000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `读取 ${path} 失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return { html, ...mseParse(kind, html) };
}

async function mseSubmit(kind, token, action) {
    let url;
    try { url = new URL(action || `https://${MSE_HOST}${MSE_CLAIM_PATHS[kind]}`, `https://${MSE_HOST}`); }
    catch (e) { return { failed: true, message: '领取链接无效' }; }
    if (url.origin !== `https://${MSE_HOST}`) return { failed: true, message: '领取链接非同源，已拒绝' };
    const path = kind === 'daily' ? MSE_DAILY_PATH : MSE_ADVENT_PATH;
    let res;
    try {
        res = await robustFetch(url.href, {
            method: 'POST', credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'X-CSRF-TOKEN': token,
                'Origin': `https://${MSE_HOST}`,
                'Referer': `https://${MSE_HOST}${path}`,
            },
            data: `_token=${encodeURIComponent(token)}`,
            timeout: 15000,
        }, 0, 2);
    } catch (e) { return { failed: true, message: `领取请求异常：${e.message || e}` }; }
    return { res };
}

async function mseClaim(kind) {
    const label = MSE_LABELS[kind];
    const keys = MSE_STATE_KEYS[kind];
    if (!mseInSeason(kind)) return { status: 'notopen', message: `${label}：活动未开放` };
    if (mseDone(kind)) {
        const reward = GM_getValue(keys.reward, '');
        return { status: 'already', message: `${label}：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (mseCooling(kind)) {
        // 2026-12-14：冷却只用于阻止重复 POST，不能代替服务端状态核实。
        // 用户可能已在网页手动领取，或此前 POST 成功但本地日期键未写入（回读失败）；
        // 此时必须只读一次页面，确认 claimed 就补写日期键，否则面板会停在「未领/冷却中」。
        const sub = getSiteStatus(MSE_HOST, kind);
        if (sub && ['claimed', 'already'].includes(sub.status)) {
            const reward = GM_getValue(keys.reward, '');
            return { status: 'already', message: `${label}：今日已领${reward ? `（${reward}）` : ''}` };
        }
        try {
            const verify = await mseRead(kind);
            if (verify.auth) return authResult('会话已过期，需要重新登录');
            if (verify.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${verify.status})` };
            if (verify.error) return { status: 'failed', message: verify.error };
            if (verify.state === 'claimed') {
                markDayDone(keys.date, MSE_HOST, mseToday());
                if (verify.reward) GM_setValue(keys.reward, verify.reward);
                return { status: 'already', message: `${label}：今日已领${verify.reward ? `（${verify.reward}）` : ''}` };
            }
        } catch (e) { /* 回读失败按原冷却跳过，不打扰用户 */ }
        return { status: 'skip', message: `${label}：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）` };
    }

    let page;
    try { page = await mseRead(kind); }
    catch (e) { return { status: 'failed', message: `${label}：页面读取异常 ${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'failed', message: `${label}：页面未找到今日项目（结构可能变化）` };
    if (page.state === 'claimed') {
        markDayDone(keys.date, MSE_HOST, mseToday());
        if (page.reward) GM_setValue(keys.reward, page.reward);
        return { status: 'already', message: `${label}：今日已领${page.reward ? `（${page.reward}）` : ''}` };
    }
    if (page.state === 'missed') {
        bumpRetryFail(keys.attempt);
        return { status: 'skip', message: `${label}：今日已错过` };
    }
    if (page.state === 'waiting') return { status: 'notopen', message: `${label}：今日未开放` };
    if (page.state !== 'available') return { status: 'notopen', message: `${label}：${page.state}` };
    if (!page.token) return { status: 'failed', message: `${label}：未找到 _token` };

    bumpRetryFail(keys.attempt);
    let sent = await mseSubmit(kind, page.token, page.action);
    if (sent.res && sent.res.status === 419) {
        // Laravel CSRF 过期：重取本页 token 再试一次。
        const fresh = await mseRead(kind).catch(() => null);
        if (fresh && fresh.state === 'available' && fresh.token) {
            sent = await mseSubmit(kind, fresh.token, fresh.action);
        }
    }
    if (sent.failed) return { status: 'failed', message: `${label}：${sent.message}` };
    const res = sent.res;
    if (res.status === 405 && form405NeedsTab(res, MSE_HOST)) return { status: 'available', message: `${label}：跨站提交被拒，需在站点页面领取` };
    if (res.status === 405) {
        // 同源 405 多为当天已领后重复提交；回读当前任务页确认，避免误记 failed 进冷却。
        const verify = await mseRead(kind).catch(() => null);
        if (verify && !verify.auth && !verify.maintenance && !verify.error && verify.state === 'claimed') {
            markDayDone(keys.date, MSE_HOST, mseToday());
            if (verify.reward) GM_setValue(keys.reward, verify.reward);
            return { status: 'already', message: `${label}：今日已领${verify.reward ? `（${verify.reward}）` : ''}` };
        }
        return { status: 'failed', message: `${label}：领取失败 (HTTP 405，回读未确认已领)` };
    }
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
    if (!res.ok) return { status: 'failed', message: `${label}：领取失败 (HTTP ${res.status})` };

    // 成功判据：服务端页面状态变 claimed（POST 响应或回读任一确认），不看 HTTP 码。
    let confirmed = false, reward = '';
    try {
        const posted = mseParse(kind, await res.text());
        if (posted.state === 'claimed') { confirmed = true; reward = posted.reward; }
    } catch (e) {}
    const after = await mseRead(kind).catch(() => null);
    if (after && after.state === 'claimed') { confirmed = true; reward = after.reward || reward; }
    if (!confirmed) return { status: 'failed', message: `${label}：提交后未确认已领取` };
    const finalReward = reward || '今日礼物';
    markDayDone(keys.date, MSE_HOST, mseToday());
    GM_setValue(keys.reward, finalReward);
    bumpRetryFail(keys.attempt);
    return { status: 'claimed', message: `${label}：已领取 ${finalReward}` };
}

const mseProbeWithBudget = (kind, budgetMs = MSE_PROBE_BUDGET) => new Promise(resolve => {
    const timer = setTimeout(() => resolve({ status: 'skip', message: `${MSE_LABELS[kind]}：探测超时` }), budgetMs);
    mseClaim(kind).then(r => { clearTimeout(timer); resolve(r); }, e => {
        clearTimeout(timer);
        resolve({ status: 'failed', message: `${MSE_LABELS[kind]}：${e.message || e}` });
    });
});

async function mseEventsProbe() {
    const [daily, advent] = await Promise.all([mseProbeWithBudget('daily'), mseProbeWithBudget('advent')]);
    setSiteStatus(MSE_HOST, daily, 'daily');
    setSiteStatus(MSE_HOST, advent, 'advent');
    const all = [daily, advent];
    const auth = all.find(s => s.status === 'auth');
    if (auth) return auth;
    const failed = all.find(s => s.status === 'failed' || s.status === 'maintenance');
    if (failed) return failed;
    if (all.some(s => s.status === 'claimed')) {
        return { status: 'claimed', message: all.map(s => s.message).join('；') };
    }
    if (all.some(s => s.status === 'available')) {
        return { status: 'available', message: '有任务待领取' };
    }
    return { status: 'already', message: 'Daily login 与圣诞日历均已完成' };
}

const claimOnMseDaily = guardLogin(() => mseClaim('daily'));
const claimOnMseAdvent = guardLogin(() => mseClaim('advent'));
const mseNeedCheck = kind => {
    if (!mseInSeason(kind) || mseDone(kind)) return false;
    const st = getSiteStatus(MSE_HOST, kind);
    return !(st && ['already', 'claimed', 'notopen', 'skip'].includes(st.status));
};
const hasMseTask = () => mseNeedCheck('daily') || mseNeedCheck('advent');

// ---- majomparade.eu 圣诞日历（/adventijatek，12/1–12/24）----
// 2026-12-05 重写：用户 PDF 抓包 + 站点 /public/page.js/advent.js 双向确认的固定协议。
// POST https://majomparade.eu/adventijatek/do
//   Content-Type: application/x-www-form-urlencoded; charset=UTF-8
//   X-Requested-With: XMLHttpRequest / Accept: application/json, text/javascript, */*
//   Referer & Origin: https://majomparade.eu/adventijatek
//   body: day=N
// 成功：{"success":true,"message":"A naptárban a mai napon <b>800,00 MiB feltöltés</b> rejlett!"}
// 失败：{"error":"Ezt a napot ma nem nyithatod ki!"} —— HTTP 仍是 200，必须解析 JSON 才能区分！
// DOM：.advent-calendar .box[data-id=N]（today=可领 / opened=已领 / missed=错过）；
//      状态表 Dec N. 行：Ma kinyitható / Kinyitottad / Lemaradtál róla / Várakozik。
const MAJOM_HOST = 'majomparade.eu';
const MAJOM_ADVENT_PATH = '/adventijatek';
const MAJOM_CLAIM_PATH = '/adventijatek/do';
const MAJOM_ADVENT_COOLDOWN = 30 * MIN;
const majomAdventToday = () => getSiteToday(MAJOM_HOST);
const majomAdventInSeason = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(new Date());
    const get = t => Number((parts.find(p => p.type === t) || {}).value || 0);
    return get('month') === 12 && get('day') >= 1 && get('day') <= 24;
};
const majomAdventDone = () => dayDone(MAJOM_ADVENT_LAST_DATE_KEY, MAJOM_HOST, majomAdventToday());
const majomAdventCooling = () => isCooling(MAJOM_ADVENT_ATTEMPT_KEY, MAJOM_ADVENT_COOLDOWN);
const majomClean = el => (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();
const majomStripHtml = s => {
    const html = String(s == null ? '' : s);
    if (!html) return '';
    try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return majomClean(doc.body || doc.documentElement); // 传元素，不传 textContent 字符串
    } catch (e) {
        return String(html).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    }
};

function majomNormalizeReward(raw) {
    const s = majomStripHtml(raw).replace(/\s+/g, ' ').trim();
    let m = s.match(/([\d\s.,]+)\s*b[oó]nuszpont(?:ot)?/i);
    if (m) return `${m[1].replace(/\s/g, '')} BON`;
    m = s.match(/([\d\s.,]+)\s*(MiB|MB|GB)\s*felt[oö]lt[eé]s/i);
    if (m) return `${m[1].replace(/\s/g, '')} ${m[2]} 上传`; // 保留站点的 MiB/MB/GB 原始大小写
    m = s.match(/([\d\s.,]+)\s*perc\s*seed\s*id[oő]/i);
    if (m) return `${m[1].replace(/\s/g, '')} 分钟做种时间`;
    return s;
}

function majomParseReceipt(text) {
    const raw = String(text || '').trim();
    let data;
    try { data = JSON.parse(raw); }
    catch (e) { return { malformed: true, raw: raw.slice(0, 200) }; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return { malformed: true, raw: raw.slice(0, 200) };
    if (data.error) return { error: majomStripHtml(data.error) };
    const message = majomStripHtml(data.message || data.msg || '');
    if (data.success !== true && !message) return { malformed: true, raw: raw.slice(0, 200) };
    let rewardRaw = '';
    const bold = String(data.message || '').match(/<b[^>]*>([\s\S]*?)<\/b>/i);
    if (bold) rewardRaw = majomStripHtml(bold[1]);
    if (!rewardRaw) {
        const gen = message.match(/(\d[\d\s.,]*\s*(?:MiB|MB|GB|b[oó]nuszpont|perc)[^.!<]*)/i);
        if (gen) rewardRaw = gen[1];
    }
    return { success: true, message, reward: majomNormalizeReward(rewardRaw) };
}

function majomParseCalendar(html, day) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const box = doc.querySelector(`.advent-calendar .box[data-id="${day}"]`);
    const cls = box ? String(box.getAttribute('class') || '') : '';
    const boxState = /\bopened\b/.test(cls) ? 'opened'
        : /\bmissed\b/.test(cls) ? 'missed'
        : /\btoday\b/.test(cls) ? 'available' : 'waiting';
    let found = false, rawStatus = '', rawReward = '';
    for (const row of [...doc.querySelectorAll('tr')]) {
        const cells = [...row.children].map(majomClean);
        if (cells.length < 3 || !new RegExp(`^(?:Dec\\s*)?${day}\\.?$`, 'i').test(cells[0])) continue;
        found = true;
        rawStatus = cells[1] || '';
        rawReward = cells[2] || '';
        break;
    }
    const tableState = /kinyitottad/i.test(rawStatus) ? 'opened'
        : /ma\s+kinyithat[oó]/i.test(rawStatus) ? 'available'
        : /lemaradt[aá]l/i.test(rawStatus) ? 'missed'
        : /v[aá]rakozik/i.test(rawStatus) ? 'waiting' : 'unknown';
    // 两个服务端信号取并集，但「已领 / 已错过」优先，避免重复领取或误补领。
    let state = tableState;
    if (boxState === 'opened' || tableState === 'opened') state = 'opened';
    else if (boxState === 'missed' || tableState === 'missed') state = 'missed';
    else if (boxState === 'available' || tableState === 'available') state = 'available';
    else if (boxState === 'waiting' || tableState === 'waiting') state = 'waiting';
    return {
        found: found || !!box, state, boxState, boxFound: !!box,
        rawStatus, reward: majomNormalizeReward(rawReward),
    };
}

async function majomReadCalendar(day) {
    const res = await robustFetch(`https://${MAJOM_HOST}${MAJOM_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${MAJOM_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const state = majomParseCalendar(html, day);
    if (!state.found) return { error: `未找到第 ${day} 天格子或状态行（页面结构可能已变化）` };
    return state;
}

function majomSubmitClaim(day) {
    return robustFetch(`https://${MAJOM_HOST}${MAJOM_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/javascript, */*; q=0.01',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${MAJOM_HOST}`,
            'Referer': `https://${MAJOM_HOST}${MAJOM_ADVENT_PATH}`,
        },
        data: `day=${day}`,
        timeout: 15000,
    }, 0, 2);
}

async function majomAdventClaim() {
    if (!majomAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (majomAdventDone()) {
        const reward = GM_getValue(MAJOM_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (majomAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    const day = Number(majomAdventToday().slice(-2));
    let page;
    try { page = await majomReadCalendar(day); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (page.state === 'opened') {
        const reward = page.reward || `第 ${day} 天礼物`;
        markDayDone(MAJOM_ADVENT_LAST_DATE_KEY, MAJOM_HOST, majomAdventToday());
        GM_setValue(MAJOM_ADVENT_LAST_REWARD_KEY, reward);
        return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
    }
    if (page.state === 'missed') {
        bumpRetryFail(MAJOM_ADVENT_ATTEMPT_KEY);
        return { status: 'skip', message: `第 ${day} 天礼物已错过` };
    }
    if (page.state !== 'available') {
        return { status: 'notopen', message: `Dec ${day}.：${page.rawStatus || '今日礼物尚未开放'}` };
    }

    bumpRetryFail(MAJOM_ADVENT_ATTEMPT_KEY);
    let res, receipt;
    try {
        res = await majomSubmitClaim(day);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        receipt = majomParseReceipt(await res.text());
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }

    // HTTP 200 也可能是 {"error":...}，以 JSON 为准；再回读服务端状态做交叉校验。
    let after = null;
    try { after = await majomReadCalendar(day); } catch (e) { /* 回读失败时以 JSON 回执为准 */ }
    if (receipt && receipt.error) {
        if (after && after.state === 'opened') {
            const reward = after.reward || `第 ${day} 天礼物`;
            markDayDone(MAJOM_ADVENT_LAST_DATE_KEY, MAJOM_HOST, majomAdventToday());
            GM_setValue(MAJOM_ADVENT_LAST_REWARD_KEY, reward);
            return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
        }
        return { status: 'failed', message: `第 ${day} 天领取失败：${receipt.error}` };
    }
    if (!receipt || !receipt.success) {
        return { status: 'failed', message: `领取回执无法解析${receipt && receipt.raw ? `：${receipt.raw}` : ''}` };
    }
    const reward = (after && after.state === 'opened' && after.reward) || receipt.reward || `第 ${day} 天礼物`;
    markDayDone(MAJOM_ADVENT_LAST_DATE_KEY, MAJOM_HOST, majomAdventToday());
    GM_setValue(MAJOM_ADVENT_LAST_REWARD_KEY, reward);
    bumpRetryFail(MAJOM_ADVENT_ATTEMPT_KEY);
    return { status: 'claimed', message: `圣诞日历：已领取 ${reward}` };
}
// 固定 AJAX 协议，探针与页面内领取走同一条路径，不再依赖页面表单/按钮提取。
const majomAdventProbe = () => majomAdventClaim();
const claimOnMajomAdvent = guardLogin(majomAdventClaim);

// ---- generation-free.org 圣诞日历（/christmas-calendar，12/1–12/25，25 格）----
// 用户明确：没有 JSON API，只能提交页面原生表单。
// 可领取格：article.gf-noel__gift--available 内含
//   <form method="POST" action="https://generation-free.org/christmas-calendar/N/claim">
//     <input type="hidden" name="_token" value="...">
//     <button class="gf-noel__open">✨ OUVRIR ✨</button>
// 已开格：gf-noel__gift--opened + .gf-noel__gift-gain「🎁 +3 700,00 G★」；未到：gf-noel__gift--locked。
// 成功提示：.gf-noel__notice--success「🎁 Cadeau ouvert : +2700.00 G★ !」
// 领取后必须回读当天格子变为 opened 才写完成键。
const GF_HOST = 'generation-free.org';
const GF_ADVENT_PATH = '/christmas-calendar';
const GF_ADVENT_COOLDOWN = 30 * MIN;
const gfAdventToday = () => getSiteToday(GF_HOST);
const gfAdventInSeason = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(new Date());
    const get = t => Number((parts.find(p => p.type === t) || {}).value || 0);
    return get('month') === 12 && get('day') >= 1 && get('day') <= 25;
};
const gfAdventDone = () => dayDone(GF_ADVENT_LAST_DATE_KEY, GF_HOST, gfAdventToday());
const gfAdventCooling = () => isCooling(GF_ADVENT_ATTEMPT_KEY, GF_ADVENT_COOLDOWN);
const gfClean = el => (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();

function gfNormalizeReward(raw) {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    const m = s.match(/([\d][\d\s.,]*)\s*(?:G\s*★|GFrees)/i);
    if (m) {
        const num = parseFloat(m[1].replace(/\s/g, '').replace(',', '.'));
        if (Number.isFinite(num)) return `${Math.round(num)} G★`;
    }
    return s;
}

function gfParseCalendar(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const cards = [...doc.querySelectorAll('article.gf-noel__gift')];
    const days = {};
    let token = '';
    const meta = doc.querySelector('meta[name="csrf-token"]');
    if (meta) token = String(meta.getAttribute('content') || '').trim();
    for (const card of cards) {
        const cls = String(card.getAttribute('class') || '');
        const numEl = card.querySelector('.gf-noel__gift-number');
        const day = Number(gfClean(numEl));
        if (!day) continue;
        const opened = /gf-noel__gift--opened/i.test(cls);
        const available = /gf-noel__gift--available/i.test(cls);
        const locked = /gf-noel__gift--locked/i.test(cls);
        const gainEl = card.querySelector('.gf-noel__gift-gain');
        let action = null;
        if (available) {
            const form = card.querySelector('form');
            if (form) {
                let url = '';
                try { url = new URL(String(form.getAttribute('action') || ''), `https://${GF_HOST}`).href; }
                catch (e) { url = ''; }
                const input = form.querySelector('input[name="_token"]');
                const t = input ? String(input.getAttribute('value') || '').trim() : '';
                if (url && (t || token)) action = { url, token: t || token };
            }
        }
        days[day] = {
            day,
            state: opened ? 'opened' : (available ? 'available' : (locked ? 'locked' : 'unknown')),
            reward: gainEl ? gfNormalizeReward(gfClean(gainEl)) : '',
            action,
        };
    }
    const noticeEl = doc.querySelector('.gf-noel__notice--success');
    return { found: cards.length > 0, days, token, notice: noticeEl ? gfNormalizeReward(gfClean(noticeEl)) : '' };
}

async function gfReadCalendar() {
    const res = await robustFetch(`https://${GF_HOST}${GF_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${GF_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const parsed = gfParseCalendar(html);
    if (!parsed.found) return { error: '未找到圣诞日历格子（页面结构可能已变化）' };
    return parsed;
}

async function gfAdventClaim() {
    if (!gfAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–25 日）' };
    if (gfAdventDone()) {
        const reward = GM_getValue(GF_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (gfAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    let page;
    try { page = await gfReadCalendar(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    const todayDay = Number(gfAdventToday().slice(-2));
    // 以页面 available 格子为准：优先当天；只有唯一一个可用格时也用它（避免时区偏差导致漏领）。
    const available = Object.values(page.days)
        .filter(d => d.state === 'available' && d.action)
        .sort((a, b) => a.day - b.day);
    const target = available.find(d => d.day === todayDay) || (available.length === 1 ? available[0] : null);
    if (!target) {
        const todayCard = page.days[todayDay];
        if (todayCard && todayCard.state === 'opened') {
            const reward = todayCard.reward || `第 ${todayDay} 天礼物`;
            markDayDone(GF_ADVENT_LAST_DATE_KEY, GF_HOST, gfAdventToday());
            GM_setValue(GF_ADVENT_LAST_REWARD_KEY, reward);
            return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
        }
        if (todayCard && todayCard.state === 'locked') {
            return { status: 'notopen', message: `第 ${todayDay} 天礼物尚未开放` };
        }
        return { status: 'skip', message: `第 ${todayDay} 天未找到可提交的表单（可能已领取）` };
    }
    bumpRetryFail(GF_ADVENT_ATTEMPT_KEY);
    try {
        const res = await robustFetch(target.action.url, {
            method: 'POST', credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'X-CSRF-TOKEN': target.action.token,
                'Origin': `https://${GF_HOST}`,
                'Referer': `https://${GF_HOST}${GF_ADVENT_PATH}`,
            },
            data: new URLSearchParams({ _token: target.action.token }).toString(),
            timeout: 15000,
        }, 0, 2);
        if (res.status === 405 && form405NeedsTab(res, GF_HOST)) return { status: 'available', message: '圣诞日历：跨站提交被拒，需在站点页面领取' };
        if (res.status === 405) {
            // 同源 405：先回读日历，若当天格已 opened 就是重复领取，按 already 收尾。
            const verify = await gfReadCalendar().catch(() => null);
            const card = verify && !verify.auth && !verify.maintenance && !verify.error && verify.days[target.day];
            if (card && card.state === 'opened') {
                const reward = card.reward || `第 ${target.day} 天礼物`;
                markDayDone(GF_ADVENT_LAST_DATE_KEY, GF_HOST, gfAdventToday());
                GM_setValue(GF_ADVENT_LAST_REWARD_KEY, reward);
                return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
            }
            return { status: 'failed', message: '领取失败 (HTTP 405，回读未确认已领)' };
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        const after = await gfReadCalendar();
        if (after.auth) return authResult('会话已过期，需要重新登录');
        if (after.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${after.status})` };
        if (after.error) return { status: 'failed', message: after.error };
        const card = after.days[target.day];
        if (!card || card.state !== 'opened') {
            return { status: 'failed', message: `提交后第 ${target.day} 天仍为「${card ? card.state : '未知'}」` };
        }
        const reward = card.reward || after.notice || `第 ${target.day} 天礼物`;
        markDayDone(GF_ADVENT_LAST_DATE_KEY, GF_HOST, gfAdventToday());
        GM_setValue(GF_ADVENT_LAST_REWARD_KEY, reward);
        bumpRetryFail(GF_ADVENT_ATTEMPT_KEY);
        return { status: 'claimed', message: `圣诞日历：已领取 ${reward}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const gfAdventProbe = () => gfAdventClaim();
const claimOnGfAdvent = guardLogin(gfAdventProbe);

// ---- alabala.net 圣诞日历（events.php?id=1，原生表单 POST events.php）----
// 用户抓包未拿到 JSON API，但领取前后 DOM 已把协议暴露完整：
//   可领格：<div class='ev-day is-today'><span class='ev-num'>4</span>
//     <form method='post' action='events.php'>
//       <input type='hidden' name='_token' value='...'>
//       <input type='hidden' name='act' value='claim'>
//       <input type='hidden' name='id' value='1'>
//       <button type='submit' class='ev-open'>🎁 Open</button>
// 领取后当天格变 <div class='ev-day is-open' title='opened'> + .ev-prize「200 points」，
// 页面顶部出现 .ev-won「Today's box: 200 points」。未到的是 .ev-day.is-locked。
// 32 天（12/1–12/31 + 1/1），页面文案 "the day changes at midnight"，
// 服务端时间戳 +0200 → 日界 Europe/Sofia 午夜；错过不补领（"a box opens only on its own day"）。
const ALA_HOST = 'alabala.net';
const ALA_EVENTS_PATH = '/events.php?id=1';
const ALA_CLAIM_ENDPOINT = `https://${ALA_HOST}/events.php`;
const ALA_ADVENT_COOLDOWN = 30 * MIN;
const alaToday = () => getSiteToday(ALA_HOST);
const alaClean = el => (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();

// 服务端天数：用 Europe/Sofia 本地日期推导；页面 "Day N of 32" 优先，此处只做兜底与赛季判定。
function alaSeasonDay() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Sofia', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(new Date());
    const get = t => Number((parts.find(p => p.type === t) || {}).value || 0);
    const m = get('month'), d = get('day');
    if (m === 12) return d;
    if (m === 1 && d === 1) return 32;
    return 0;
}
const alaAdventInSeason = () => alaSeasonDay() > 0;
const alaAdventDone = () => dayDone(ALA_ADVENT_LAST_DATE_KEY, ALA_HOST, alaToday());
const alaAdventCooling = () => isCooling(ALA_ADVENT_ATTEMPT_KEY, ALA_ADVENT_COOLDOWN);

function alaNormalizeReward(raw) {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    let m = s.match(/^([\d][\d\s.,]*)\s*points?$/i);
    if (m) return `${m[1].trim()} 积分`;
    m = s.match(/^(\d+)\s*GB\s*upload$/i);
    if (m) return `${m[1]} GB 上传`;
    m = s.match(/^(\d+)\s*invites?$/i);
    if (m) return `${m[1]} 个邀请`;
    if (/whole site/i.test(s) && /double upload/i.test(s)) return '全站 24 小时双倍上传（X2）';
    if (/double upload/i.test(s)) return '24 小时双倍上传（X2）';
    return s;
}

function alaParseCalendar(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const cells = [...doc.querySelectorAll('.ev-day')];
    const days = {};
    let serverDay = 0;
    let token = '';
    const hero = doc.querySelector('.ff-hero p');
    const hm = hero && alaClean(hero).match(/Day\s+(\d+)\s+of\s+(\d+)/i);
    if (hm) serverDay = Number(hm[1]);
    const anyToken = doc.querySelector('input[name="_token"]');
    if (anyToken) token = String(anyToken.getAttribute('value') || '').trim();
    const wonEl = doc.querySelector('.ev-won');
    // 领奖横幅形如「Today's box: 200 points」，只取冒号后的奖励部分。
    const won = wonEl ? alaNormalizeReward(alaClean(wonEl).replace(/^[^:]*:\s*/, '')) : '';
    for (const cell of cells) {
        const cls = String(cell.getAttribute('class') || '');
        const numEl = cell.querySelector('.ev-num');
        if (!numEl) continue;
        let day = parseInt(alaClean(numEl), 10);
        // 最后一格是「1<small>Jan</small>」= 1 月 1 日，即第 32 天；
        // 不能按 parseInt 当成 12 月 1 日，否则会覆盖真正的第 1 格。
        const small = numEl.querySelector('small');
        if (small && /jan/i.test(alaClean(small))) day = 32;
        if (!day) continue;
        const opened = /\bis-open\b/i.test(cls)
            || String(cell.getAttribute('title') || '').toLowerCase() === 'opened';
        const isToday = /\bis-today\b/i.test(cls);
        const locked = /\bis-locked\b/i.test(cls);
        const prizeEl = cell.querySelector('.ev-prize');
        let action = null;
        if (isToday) {
            const form = cell.querySelector('form');
            if (form) {
                let url = '';
                try { url = new URL(String(form.getAttribute('action') || ''), ALA_CLAIM_ENDPOINT).href; }
                catch (e) { url = ''; }
                const fields = {};
                for (const inp of form.querySelectorAll('input[name]')) {
                    fields[inp.getAttribute('name')] = String(inp.getAttribute('value') || '').trim();
                }
                const t = fields._token || token;
                if (String(fields.act || '').toLowerCase() === 'claim' && fields.id && t
                    && url && url.indexOf(`https://${ALA_HOST}/`) === 0) {
                    action = { url, token: t, id: fields.id };
                }
            }
        }
        days[day] = {
            day,
            state: opened ? 'opened' : (isToday ? 'today' : (locked ? 'locked' : 'unknown')),
            reward: prizeEl ? alaNormalizeReward(alaClean(prizeEl)) : '',
            action,
        };
    }
    return {
        found: cells.length > 0,
        days,
        serverDay: serverDay || alaSeasonDay(),
        token,
        won,
    };
}

async function alaReadCalendar() {
    const res = await robustFetch(`https://${ALA_HOST}${ALA_EVENTS_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${ALA_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const parsed = alaParseCalendar(html);
    if (!parsed.found) return { error: '未找到圣诞日历格子（页面结构可能已变化）' };
    return parsed;
}

async function alaSubmitClaim(action) {
    return robustFetch(action.url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'Origin': `https://${ALA_HOST}`,
            'Referer': `https://${ALA_HOST}${ALA_EVENTS_PATH}`,
        },
        data: new URLSearchParams({
            _token: action.token,
            act: 'claim',
            id: action.id,
        }).toString(),
        timeout: 15000,
    }, 0, 2);
}

async function alaAdventClaim() {
    if (!alaAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1 日–1 月 1 日）' };
    if (alaAdventDone()) {
        const reward = GM_getValue(ALA_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (alaAdventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    let page;
    try { page = await alaReadCalendar(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const day = page.serverDay;
    const target = page.days[day];
    if (!target) return { status: 'failed', message: `页面未找到第 ${day} 天的格子` };
    if (target.state === 'opened') {
        const reward = target.reward || page.won || `第 ${day} 天礼物`;
        markDayDone(ALA_ADVENT_LAST_DATE_KEY, ALA_HOST, alaToday());
        GM_setValue(ALA_ADVENT_LAST_REWARD_KEY, reward);
        return { status: 'already', message: `圣诞日历：今日已领（${reward}）` };
    }
    // 只有服务端标记为 today 且带合法 claim 表单的那一格才提交；补领/未开放日一律不碰。
    if (target.state !== 'today' || !target.action) {
        return { status: 'notopen', message: `第 ${day} 天礼物尚未开放（或已错过）` };
    }

    bumpRetryFail(ALA_ADVENT_ATTEMPT_KEY);
    try {
        let res = await alaSubmitClaim(target.action);
        if (res.status === 419 || res.status === 403) {
            // token 失效：重读页面取新 token，仅重试一次。
            const fresh = await alaReadCalendar();
            const freshTarget = fresh.days && fresh.days[day];
            if (!fresh.auth && !fresh.error && freshTarget && freshTarget.action
                && freshTarget.action.token !== target.action.token) {
                res = await alaSubmitClaim(freshTarget.action);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) {
            return authResult('会话已过期，需要重新登录');
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };

        // 不凭 HTTP 200 判成功：回读当天格必须为 opened。
        const after = await alaReadCalendar();
        if (after.auth) return authResult('会话已过期，需要重新登录');
        if (after.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${after.status})` };
        if (after.error) return { status: 'failed', message: after.error };
        const card = after.days[day];
        if (!card || card.state !== 'opened') {
            return { status: 'failed', message: `提交后第 ${day} 天仍为「${card ? card.state : '未知'}」` };
        }
        const reward = card.reward || after.won || `第 ${day} 天礼物`;
        markDayDone(ALA_ADVENT_LAST_DATE_KEY, ALA_HOST, alaToday());
        GM_setValue(ALA_ADVENT_LAST_REWARD_KEY, reward);
        bumpRetryFail(ALA_ADVENT_ATTEMPT_KEY);
        return { status: 'claimed', message: `圣诞日历：已领取 ${reward}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

const alaAdventProbe = () => alaAdventClaim();
const claimOnAlaAdvent = guardLogin(alaAdventProbe);

// ---- UNIT3D /giveaways/N 节日日历（原生表单 POST /giveaways/N/claims）----
// luminarr.me/giveaways/3、homiehelpdesk.net/giveaways/8 的领取前 DOM：
//   <article class="events__prize">
//     <h3 class="events__prize-heading">Dec 3</h3>
//     <i class="events__prize-icon events__prize-icon--today-unclaimed ..."></i>
//     <form action="https://<host>/giveaways/N/claims" method="POST">
//       <input type="hidden" name="_token" value="...">
// 领取后当天卡变成 .events__prize-icon--today-claimed，并出现
// .events__prize-message（如「3984 魔力」「1 免费令」）。
// 没有 JSON API：直接提交页面表单，且必须回读当天卡确认已领才写完成键。
const UG_GIFT_PATHS = {
    'luminarr.me': '/giveaways/3',
    'homiehelpdesk.net': '/giveaways/8',
};
const UG_GIFT_COOLDOWN = 30 * MIN;
const ugGiftToday = host => getSiteToday(host);
// 这两个站的「感恩周 / Happy Holidays」都在 11 月底–12 月；面板没探测到页面时
// 用宽松窗口显示状态，真正的开放与否由页面 today-unclaimed 类决定。
const ugGiftInSeason = host => {
    const t = ugGiftToday(host);
    const m = Number(t.slice(5, 7)), d = Number(t.slice(8, 10));
    return m === 12 || (m === 11 && d >= 20);
};
const ugGiftKeys = host => UG_GIFT_KEYS[host];
const ugGiftDone = host => GM_getValue(ugGiftKeys(host).date, '') === ugGiftToday(host);
const ugGiftCooling = host => isCooling(ugGiftKeys(host).attempt, UG_GIFT_COOLDOWN);
const ugClean = el => (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();
const ugGiftDay = heading => {
    const m = String(heading || '').match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})/i);
    return m ? Number(m[1]) : 0;
};
const ugGiftRewardText = card => {
    const texts = [...card.querySelectorAll('.events__prize-message')]
        .map(el => ugClean(el))
        .filter(t => t && !/^(?:Check back later!?|过期)$/i.test(t));
    return texts.join(' · ');
};

function ugParseGiftPage(html, host) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const cards = [...doc.querySelectorAll('article.events__prize')];
    if (!cards.length) return { found: false };
    let target = null, claimed = null;
    for (const card of cards) {
        const icon = card.querySelector('.events__prize-icon');
        const cls = String(icon && (icon.getAttribute('class') || icon.className) || '');
        const heading = ugClean(card.querySelector('.events__prize-heading'));
        const form = card.querySelector('form[action]');
        const meta = doc.querySelector('meta[name="csrf-token"]');
        let token = '';
        const input = form && form.querySelector('input[name="_token"]');
        if (input) token = String(input.getAttribute('value') || '').trim();
        if (!token && meta) token = String(meta.getAttribute('content') || '').trim();
        let actionUrl = '';
        if (form) {
            try { actionUrl = new URL(String(form.getAttribute('action') || ''), `https://${host}`).href; }
            catch (e) { actionUrl = ''; }
        }
        const day = ugGiftDay(heading);
        if (/events__prize-icon--today-unclaimed/i.test(cls)) {
            target = { heading, day, token, actionUrl };
        } else if (/events__prize-icon--today-claimed/i.test(cls)) {
            // 与 bho/findTodayArticle 同理：卡片在 DOM 中可能乱序，按日号取最大才是最近一天。
            if (!claimed || day > claimed.day) claimed = { heading, day, reward: ugGiftRewardText(card) };
        }
    }
    return { found: true, target, claimed };
}

// 2026-12-11：/giveaways/N 的 N 会随活动轮换（homiehelpdesk.net 由 8 改成 11）。
// 固定路径失效时（403 或未找到当日卡片），扫 /giveaways 列表动态发现当前活动号并缓存。
const UG_DYNAMIC_PATH_KEY = host => `pt_ugift_dynamic_path_v1_${host}`;
async function ugDiscoverPath(host) {
    try {
        const res = await robustFetch(`https://${host}/giveaways`, {
            credentials: 'include',
            headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Referer': `https://${host}/` },
        }, 0, 1);
        if (!res || !res.ok || loginRedirected(res)) return '';
        const html = await res.text();
        if (looksLikeLoginHtml(html)) return '';
        const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
        const nums = [...doc.querySelectorAll('a[href*="/giveaways/"]')]
            .map(a => String(a.getAttribute('href') || '').match(/\/giveaways\/(\d+)/))
            .filter(m => m && m[1]).map(m => Number(m[1]));
        // 当前活动 giveaway 是编号最大的那个（新活动号递增）
        const n = nums.length ? Math.max(...nums) : 0;
        return n ? `/giveaways/${n}` : '';
    } catch (e) { return ''; }
}

/** 2026-12-29：auth 判定二次复核。单次 GET 的 302→/login、401、403 或登录页特征
 *  可能是 WAF/CDN 临时拦截（Cloudflare 403 挑战、限流等），并非会话过期——
 *  homiehelpdesk.net 12-29 03:34 实例：读日历页被判 auth，用户实际已登录。
 *  复核方式：同源 GET 首页，200 且无登录特征 = 会话仍在 → 按临时拦截处理
 *  （返回 error → failed 可自动重试），不再误报「需要登录」卡死 NEED_LOGIN。 */
async function ugSessionAlive(host) {
    try {
        const res = await robustFetch(`https://${host}/`, {
            credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': `https://${host}/`,
            },
        }, 0, 1);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return false;
        if (!res.ok) return false;
        const html = await res.text();
        if (looksLikeCloudflareChallenge(html)) return true; // 盾页不代表会话过期
        return !looksLikeLoginHtml(html);
    } catch (e) { return false; }
}
/** 返回 true = 确认会话过期；false = 复核会话有效（临时拦截） */
async function ugAuthCheck(host, reason) {
    log(`[UGift] ${host} auth 疑似触发（${reason}），复核会话中`);
    const dead = !(await ugSessionAlive(host));
    log(`[UGift] ${host} 首页复核${dead ? '确认会话过期' : '会话有效 → 按临时拦截处理'}`);
    return dead;
}

async function ugReadGiftPage(host) {
    let path = GM_getValue(UG_DYNAMIC_PATH_KEY(host), '') || UG_GIFT_PATHS[host];
    let res = await robustFetch(`https://${host}${path}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${host}/`,
        },
    }, 0, 1);
    // 403/404 或登录页：可能是活动号轮换，动态发现新路径再试一次
    if (res && (res.status === 403 || res.status === 404)) {
        const found = await ugDiscoverPath(host);
        if (found && found !== path) {
            path = found;
            GM_setValue(UG_DYNAMIC_PATH_KEY(host), path);
            log(`[UGift] ${host} 检测到活动路径变更 → ${path}`);
            res = await robustFetch(`https://${host}${path}`, {
                credentials: 'include',
                headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Referer': `https://${host}/` },
            }, 0, 1);
        }
    }
    if (loginRedirected(res) || res.status === 401 || res.status === 403) {
        const reason = loginRedirected(res)
            ? `重定向到登录页 (${(res.finalUrl || res.url || '?').slice(0, 80)})`
            : `HTTP ${res.status}`;
        if (await ugAuthCheck(host, reason)) return { auth: true };
        return { error: `日历页被临时拦截（${reason}），会话复核有效` };
    }
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) {
        if (await ugAuthCheck(host, '页面含登录表单特征')) return { auth: true };
        return { error: '日历页返回登录特征但会话复核有效（可能临时拦截）' };
    }
    const parsed = ugParseGiftPage(html, host);
    // 固定/缓存路径打开但不是活动日历页（found=false）：尝试动态发现
    if (!parsed.found && !GM_getValue(UG_DYNAMIC_PATH_KEY(host), '')) {
        const found = await ugDiscoverPath(host);
        if (found && found !== path) {
            GM_setValue(UG_DYNAMIC_PATH_KEY(host), found);
            const r2 = await robustFetch(`https://${host}${found}`, {
                credentials: 'include',
                headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Referer': `https://${host}/` },
            }, 0, 1);
            if (r2 && r2.ok && !loginRedirected(r2)) {
                const h2 = await r2.text();
                if (!looksLikeLoginHtml(h2)) return ugParseGiftPage(h2, host);
            }
        }
    }
    return parsed;
}

async function ugSubmitGift(host, actionUrl, token) {
    const path = GM_getValue(UG_DYNAMIC_PATH_KEY(host), '') || UG_GIFT_PATHS[host];
    return robustFetch(actionUrl, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-CSRF-TOKEN': token,
            'Origin': `https://${host}`,
            'Referer': `https://${host}${path}`,
        },
        data: new URLSearchParams({ _token: token }).toString(),
        timeout: 15000,
    }, 0, 2);
}

function ugMarkGiftDone(host, claimed) {
    const keys = ugGiftKeys(host);
    markDayDone(keys.date, host, ugGiftToday(host));
    GM_setValue(keys.reward, claimed.reward || (claimed.day ? `第 ${claimed.day} 天礼物` : '今日礼物'));
    bumpRetryFail(keys.attempt);
}

async function ugGiftClaim(host = HOST) {
    const path = UG_GIFT_PATHS[host];
    if (!path) return { status: 'skip', message: '未配置节日日历' };
    const keys = ugGiftKeys(host);
    // 不按本地/UTC 日期提前判已领：站点服务端用 today-unclaimed / today-claimed
    // 标记当天门，时区可能与浏览器相差一天。每次都读页面，以页面状态为准。
    if (ugGiftCooling(host)) {
        const st = getSiteStatus(host);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(keys.reward, '');
            return { status: 'already', message: `每日礼物：今日已领${reward ? `（${reward}）` : ''}` };
        }
        return { status: 'skip', message: '每日礼物：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    }

    let page;
    try { page = await ugReadGiftPage(host); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到节日日历（页面结构可能已变化）' };
    // 页面服务端用 today-claimed 标记当天门；它比日期键更权威。
    if (!page.target && page.claimed) {
        ugMarkGiftDone(host, page.claimed);
        return { status: 'already', message: `每日礼物：今日已领（${page.claimed.reward || `第 ${page.claimed.day || '?'} 天礼物`}）` };
    }
    if (!page.target) return { status: 'notopen', message: '今日礼物未开放或已过期' };
    const actionUrl = page.target.actionUrl || `https://${host}${path}/claims`;
    if (!page.target.token) return { status: 'failed', message: '当天礼物表单缺少 _token' };

    bumpRetryFail(keys.attempt);
    try {
        log(`[UGift] ${host} POST ${actionUrl} · ${page.target.heading || 'today'}`);
        let res = await ugSubmitGift(host, actionUrl, page.target.token);
        // Laravel 419 = CSRF token 过期；重新读页面取新 token 再提交一次。
        if (res.status === 419) {
            const again = await ugReadGiftPage(host);
            if (!again.auth && !again.error && !again.maintenance && again.target && again.target.token) {
                res = await ugSubmitGift(host, again.target.actionUrl || actionUrl, again.target.token);
                page.target = again.target;
            }
        }
        if (res.status === 405 && form405NeedsTab(res, host)) return { status: 'available', message: '每日礼物：跨站提交被拒，需在站点页面领取' };
        if (res.status === 405) {
            // luminarr / homiehelpdesk 同构：重复领同一天会回 405，回读页面确认后按已领处理。
            const verify = await ugReadGiftPage(host).catch(() => null);
            if (verify && verify.claimed) {
                ugMarkGiftDone(host, verify.claimed);
                return { status: 'already', message: `每日礼物：今日已领（${verify.claimed.reward || `第 ${verify.claimed.day || '?'} 天礼物`}）` };
            }
            return { status: 'failed', message: '领取失败 (HTTP 405，回读未确认已领)' };
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) {
            if (await ugAuthCheck(host, `提交回执 HTTP ${res.status}`)) return authResult('会话已过期，需要重新登录');
            return { status: 'failed', message: `提交被临时拦截 (HTTP ${res.status})，会话复核有效，稍后重试` };
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };

        let after = ugParseGiftPage(await res.text(), host);
        const sameDay = c => !page.target.heading || !c || !c.heading || c.heading === page.target.heading;
        if (!after.found || !after.claimed || !sameDay(after.claimed)) {
            const verify = await ugReadGiftPage(host);
            if (verify.auth) return authResult('会话已过期，需要重新登录');
            if (verify.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${verify.status})` };
            if (!verify.error && verify.found) after = verify;
        }
        if (after.claimed && sameDay(after.claimed)) {
            ugMarkGiftDone(host, after.claimed);
            const reward = after.claimed.reward || (after.claimed.day ? `第 ${after.claimed.day} 天礼物` : '今日礼物');
            return { status: 'claimed', message: `每日礼物：已领取 ${reward}` };
        }
        return { status: 'failed', message: '提交后未确认当天礼物已领取' };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const ugGiftProbe = host => ugGiftClaim(host);
const claimOnUgGiftForm = guardLogin(() => ugGiftClaim(HOST));

// ---- bithorlo.hu 圣诞日历（/advent/ → POST /advent/do）----
// 2026-12-19：bithorlo.site 与 zcore.hu 两站合并，域名改为 bithorlo.hu，协议整体重写
//   （旧 #bho-advent → POST /api/bho-winter.php 协议已废弃，相关旧代码全部移除）。
// 真实 DOM（用户提供，2026-12-19 领取前后网页）：
//   GET /advent/：div.advent-calendar 里 24 个 <div class="box [opened]" id="clickday"
//   data-id="N">N</div>，DOM 乱序；已开的门带 "opened" 类。
//   已领奖励列表在 "Kinyitott napok (aktuális)" 卡片表格：
//     <tr><td>December 19.</td><td>98 kreditpontot</td></tr>
//   页面不渲染「今天可领」标记，当天日号按站点时区（Europe/Budapest）推算。
// 领取 POST /advent/do（x-www-form-urlencoded，day=<日号>，XHR）：
//   成功 {"success":true,"message":"A mai napon az adventi naptár 98 kreditpontot rejtett!"}
//   失败 {"error":"Ezt a napot nem nyithatod ki!"}（未到当天/已开过 → 回读页面核实）
const BHO_HOST = 'bithorlo.hu';
const BHO_OLD_HOST = 'bithorlo.site'; // 更早的旧域，迁移清理用
const BHO_PAGE_PATH = '/advent/';
const BHO_DO_PATH = '/advent/do';
const BHO_ADVENT_COOLDOWN = 30 * MIN;
const bhoAdventToday = () => getSiteToday(BHO_HOST);
const bhoAdventDone = () => dayDone(BHO_ADVENT_LAST_DATE_KEY, BHO_HOST, bhoAdventToday());
const bhoAdventCooling = () => isCooling(BHO_ADVENT_ATTEMPT_KEY, BHO_ADVENT_COOLDOWN);
// 页面按 December 1–24 开放；开放期按欧洲中部时间判断，服务端 JSON 仍是最终依据。
const bhoAdventInSeason = () => {
    const t = bhoAdventToday();
    const m = Number(t.slice(5, 7)), d = Number(t.slice(8, 10));
    return m === 12 && d >= 1 && d <= 24;
};
const bhoStripTags = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

// 解析日历页：门号 -> 是否已开（class 含 opened）、已领奖励表。
function bhoParseCalendar(html) {
    const raw = String(html || '');
    if (!/advent-calendar/i.test(raw)) return { found: false };
    const opened = {};
    const tagRe = /<div\b[^>]*>/gi;
    let tm;
    while ((tm = tagRe.exec(raw))) {
        const tag = tm[0];
        if (!/id=["']clickday["']/.test(tag)) continue;
        const idM = tag.match(/data-id=["'](\d{1,2})["']/i);
        if (!idM) continue;
        const clsM = tag.match(/class=["']([^"']*)["']/i);
        if (clsM && /\bopened\b/i.test(clsM[1])) opened[Number(idM[1])] = true;
    }
    // 「Kinyitott napok (aktuális)」表格：December N. -> 奖励文案。乱序不可能（按天列出），
    // 仍取日号最大的一行，防历史行混入。
    let claimed = null;
    const rowRe = /<td>\s*December\s*(\d{1,2})\.\s*<\/td>\s*<td>([\s\S]*?)<\/td>/gi;
    let rm;
    while ((rm = rowRe.exec(raw))) {
        const day = Number(rm[1]);
        const reward = bhoStripTags(rm[2]);
        if (day && reward && (!claimed || day > claimed.day)) claimed = { day, reward };
    }
    return { found: true, opened, claimed };
}

async function bhoReadCalendar() {
    const res = await robustFetch(`https://${BHO_HOST}${BHO_PAGE_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${BHO_HOST}${BHO_PAGE_PATH}`,
        },
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `页面读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    const parsed = bhoParseCalendar(html);
    if (parsed.found) return parsed;
    if (looksLikeLoginHtml(html)) return { auth: true };
    return parsed;
}

// 从成功 message 提取奖励文案：去掉固定前后缀，保留「98 kreditpontot」等主体。
function bhoRewardFromMessage(msg) {
    const text = String(msg || '').trim();
    if (!text) return '';
    const stripped = text
        .replace(/^A\s*mai\s*napon\s*az\s*adventi\s*naptár\s*/i, '')
        .replace(/\s*rejtett!?$/i, '')
        .trim();
    return stripped || text;
}

async function bhoSubmitClaim(day) {
    return robustFetch(`https://${BHO_HOST}${BHO_DO_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/javascript, */*; q=0.01',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${BHO_HOST}`,
            'Referer': `https://${BHO_HOST}${BHO_PAGE_PATH}`,
        },
        data: new URLSearchParams({ day: String(day) }).toString(),
        timeout: 15000,
    }, 0, 1);
}

async function bhoAdventClaim() {
    if (!bhoAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (bhoAdventDone()) {
        const reward = GM_getValue(BHO_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (bhoAdventCooling()) {
        const st = getSiteStatus(BHO_HOST);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(BHO_ADVENT_LAST_REWARD_KEY, '');
            return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
        }
        // 冷却只用于阻止重复 POST，不能代替服务端状态核实：
        // 用户可能已在网页上手动点开当天的门，回读一次页面补写日期键。
        try {
            const verify = await bhoReadCalendar();
            if (verify.auth) return authResult('会话已过期，需要重新登录');
            const day = Number(bhoAdventToday().slice(8, 10));
            if (verify.found && verify.opened && verify.opened[day]) {
                const reward = (verify.claimed && verify.claimed.day === day) ? verify.claimed.reward : '';
                markDayDone(BHO_ADVENT_LAST_DATE_KEY, BHO_HOST, bhoAdventToday());
                if (reward) GM_setValue(BHO_ADVENT_LAST_REWARD_KEY, reward);
                return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
            }
        } catch (e) { /* 读页面失败时仍按冷却跳过，不打扰用户 */ }
        return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    }

    const today = bhoAdventToday();
    const day = Number(today.slice(8, 10));
    let page;
    try { page = await bhoReadCalendar(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到圣诞日历（页面结构可能已变化）' };
    // 当天的门已 opened：服务端记录为准，补写日期键。
    if (page.opened && page.opened[day]) {
        const reward = (page.claimed && page.claimed.day === day) ? page.claimed.reward : '';
        markDayDone(BHO_ADVENT_LAST_DATE_KEY, BHO_HOST, today);
        if (reward) GM_setValue(BHO_ADVENT_LAST_REWARD_KEY, reward);
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }

    bumpRetryFail(BHO_ADVENT_ATTEMPT_KEY);
    try {
        log(`[BHO] ${BHO_HOST} POST ${BHO_DO_PATH} · day=${day}`);
        const res = await bhoSubmitClaim(day);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) {
            // 提交前刚成功读到日历（会话有效），被拒多半是风控/并发刷新，不报 auth。
            return { status: 'failed', message: `圣诞日历：提交被拒（HTTP ${res ? res.status : 'no-res'}），会话可能仍有效，稍后重试` };
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };

        const raw = (await res.text()).trim();
        let json = null;
        if (raw && raw.startsWith('{')) {
            try { json = JSON.parse(raw); } catch (e) { json = null; }
        }
        if (json && json.success === true) {
            const reward = bhoRewardFromMessage(json.message);
            markDayDone(BHO_ADVENT_LAST_DATE_KEY, BHO_HOST, today);
            if (reward) GM_setValue(BHO_ADVENT_LAST_REWARD_KEY, reward);
            bumpRetryFail(BHO_ADVENT_ATTEMPT_KEY);
            return { status: 'claimed', message: `圣诞日历：已领取 ${reward || `第 ${day} 扇门`}` };
        }
        // {"error":"Ezt a napot nem nyithatod ki!"}：可能已在网页手动开过，或未到当天。
        // 回读页面核实：当天门已 opened → already；否则如实回报。
        let verify = null;
        try { verify = await bhoReadCalendar(); } catch (e) {}
        if (verify && verify.found && verify.opened && verify.opened[day]) {
            const reward = (verify.claimed && verify.claimed.day === day) ? verify.claimed.reward : '';
            markDayDone(BHO_ADVENT_LAST_DATE_KEY, BHO_HOST, today);
            if (reward) GM_setValue(BHO_ADVENT_LAST_REWARD_KEY, reward);
            return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
        }
        const errMsg = json && json.error ? String(json.error) : '';
        if (errMsg) return { status: 'notopen', message: `圣诞日历：站点拒绝打开（${errMsg}），今日门未开放` };
        if (verify && verify.auth) return { status: 'failed', message: '圣诞日历：提交后回读未确认，请稍后复查' };
        return { status: 'failed', message: '提交后未确认当天礼物已领取' };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const bhoAdventProbe = () => bhoAdventClaim();

// ---- dasunerwartete.biz 圣诞日历（/weih.php → POST weih.php）----
// 真实 DOM（用户 PDF + 领取前后网页）：
//   24 个门 <article class="du-weih-door is-available|is-opened|is-locked" ...>
//     <span class="du-weih-door-number">N</span>，DOM 顺序被打乱（17,24,11,23...），必须按门号匹配。
//   is-available 门内含 <form method=post action=weih.php>：
//     <input name=csrf_token value=...>（全页同一 token）+ <input name=tor value=N>
//     <button class=du-weih-door-action>Türchen öffnen</button>
//   领取后当天门变 is-opened is-highlighted，state 文案 "🎁 Geöffnet"。
//   当天门号 = 欧洲/柏林当地日期（12 月 1–24）；is-available 会同时列出 1..N 的历史可领门，
//   按站点「每天一扇」语义只领当天那一扇，不补领历史门（避免误开）。
// 提交：POST /weih.php，Content-Type application/x-www-form-urlencoded，
//   data csrf_token=<token>&tor=<门号>；回执正文可能为空（站点 JS 弹窗），必须回读页面确认门变 is-opened。
const DU_HOST = 'dasunerwartete.biz';
const DU_ADVENT_PATH = '/weih.php';
const DU_ADVENT_COOLDOWN = 30 * MIN;
const duAdventToday = () => getSiteToday(DU_HOST); // timezone.json -> Europe/Berlin
const duAdventDone = () => dayDone(DU_ADVENT_LAST_DATE_KEY, DU_HOST, duAdventToday());
const duAdventCooling = () => isCooling(DU_ADVENT_ATTEMPT_KEY, DU_ADVENT_COOLDOWN);
const duAdventInSeason = () => {
    const t = duAdventToday();
    const m = Number(t.slice(5, 7)), d = Number(t.slice(8, 10));
    return m === 12 && d >= 1 && d <= 24;
};

// 解析日历页：门号 -> 状态、csrf_token。按门号索引，不依赖 DOM 顺序。
function duParseCalendar(html) {
    const raw = String(html || '');
    if (!/du-weih-door|Adventskalender/i.test(raw)) return { found: false };
    const csrfM = raw.match(/name=["']csrf_token["']\s+value=["']([^"']+)["']/i)
        || raw.match(/value=["']([^"']+)["']\s+name=["']csrf_token["']/i);
    const csrf = csrfM ? csrfM[1].trim() : '';
    const states = {};
    const doorRe = /<article[^>]*\bdu-weih-door\b[^>]*>([\s\S]*?)<\/article>/gi;
    let dm;
    while ((dm = doorRe.exec(raw))) {
        const tag = dm[0];
        const cls = (tag.match(/class=["']([^"']*du-weih-door[^"']*)["']/i) || [])[1] || '';
        const numM = (dm[1] || '').match(/du-weih-door-number["'][^>]*>\s*(\d{1,2})\s*</i);
        if (!numM) continue;
        const n = Number(numM[1]);
        const state = /\bis-opened\b/i.test(cls) ? 'opened'
            : (/\bis-available\b/i.test(cls) ? 'available' : 'locked');
        states[n] = state;
    }
    return { found: true, csrf, states };
}

async function duReadCalendar() {
    const res = await robustFetch(`https://${DU_HOST}${DU_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${DU_HOST}${DU_ADVENT_PATH}`,
        },
        timeout: 15000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return duParseCalendar(html);
}

async function duSubmitClaim(day, csrf) {
    return robustFetch(`https://${DU_HOST}${DU_ADVENT_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded',
            'Origin': `https://${DU_HOST}`,
            'Referer': `https://${DU_HOST}${DU_ADVENT_PATH}`,
        },
        data: new URLSearchParams({ csrf_token: csrf, tor: String(day) }).toString(),
        timeout: 15000,
    }, 0, 1);
}

async function duAdventClaim() {
    if (!duAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (duAdventDone()) {
        const reward = GM_getValue(DU_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (duAdventCooling()) {
        const st = getSiteStatus(DU_HOST);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(DU_ADVENT_LAST_REWARD_KEY, '');
            return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
        }
        return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    }

    const today = duAdventToday();
    const day = Number(today.slice(-2));
    let page;
    try { page = await duReadCalendar(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到圣诞日历（页面结构可能已变化）' };

    noteServerDay(DU_HOST, '#d' + day, 'page');
    markDayVerified(DU_HOST);
    const state = page.states[day];
    if (state === 'opened') {
        GM_setValue(DU_ADVENT_LAST_DATE_KEY, today);
        return { status: 'already', message: `圣诞日历：今日已领（第 ${day} 扇门）` };
    }
    if (state !== 'available') {
        return { status: 'notopen', message: `圣诞日历：第 ${day} 扇门尚未开放（状态 ${state || '未知'}）` };
    }
    if (!page.csrf) return { status: 'failed', message: '页面未找到 CSRF Token' };

    bumpRetryFail(DU_ADVENT_ATTEMPT_KEY);
    try {
        log(`[DU] ${DU_HOST} POST ${DU_ADVENT_PATH} · tor=${day}`);
        const res = await duSubmitClaim(day, page.csrf);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        // 回执正文可能为空或 HTML，成功与否一律回读页面确认当天门变 is-opened。
        const verify = await duReadCalendar();
        if (verify.auth) return authResult('会话已过期，需要重新登录');
        if (!verify.found || verify.error || verify.maintenance) {
            return { status: 'failed', message: `领取后回读失败${!res.ok ? ` (HTTP ${res.status})` : ''}` };
        }
        if (verify.states[day] === 'opened') {
            GM_setValue(DU_ADVENT_LAST_DATE_KEY, today);
            GM_setValue(DU_ADVENT_LAST_REWARD_KEY, `第 ${day} 扇门`);
            return { status: 'claimed', message: `圣诞日历：已领取第 ${day} 扇门` };
        }
        return { status: 'failed', message: `领取未生效：第 ${day} 扇门仍为 ${verify.states[day] || '未开'}${!res.ok ? ` (HTTP ${res.status})` : ''}` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const duAdventProbe = () => duAdventClaim();
const claimOnDuAdvent = guardLogin(duAdventProbe);

// ---- fileiplay.org 圣诞日历（/advent/christmas-2026 → POST /advent/christmas-2026/claim）----
// 真实 DOM（用户 PDF + 实站核对）：
//   根节点 <form data-advent data-claim-url="/advent/christmas-2026/claim"
//                  data-server-time="2026-12-04T05:41:50+00:00"
//                  data-next-time="2026-12-05T00:00:00+00:00" data-preview="false">
//   24 个礼物格：<button class="advent-gift advent-gift--available" data-gift="4" data-state="available">
//     data-state 三态：available（今天可领）/ claimed（已开）/ locked（未到）
//   已开回执：<script type="application/json" data-advent-receipts>{"1":{...},"2":{...}}</script>
//   CSRF：<meta name="csrf-token" content="...">
// 页面自身 /js/advent.js 的提交方式：
//   POST claimUrl，headers {Content-Type: application/json, Accept: application/json,
//   X-CSRF-TOKEN: meta[name=csrf-token]}，body {"day":N}；成功必须返回 { receipt: {...} }，
//   419 表示 CSRF 过期。
// 奖励类型（data-prize-icon 全集）：points / tokens / invites / vip / forgiveness。
// 日界由服务端 data-next-time 决定（下一个礼物在 00:00+00:00 开放，即 UTC 日界），
// 因此以服务端标记为 available 的格子为准，不按本地日期推算，避免跨时区误领。
const FIP_HOST = 'fileiplay.org';
const FIP_ADVENT_PATH = '/advent/christmas-2026';
const FIP_CLAIM_PATH = '/advent/christmas-2026/claim';
const FIP_ADVENT_COOLDOWN = 30 * MIN;
const fipAdventToday = () => getSiteToday(FIP_HOST);
const fipAdventDone = () => dayDone(FIP_ADVENT_LAST_DATE_KEY, FIP_HOST, fipAdventToday());
const fipAdventCooling = () => isCooling(FIP_ADVENT_ATTEMPT_KEY, FIP_ADVENT_COOLDOWN);
// 活动期：12 月 1–24 日（页面写明 1–24 DECEMBER 2026），按 UTC 日界判断。
const fipAdventInSeason = () => {
    const t = fipAdventToday();
    const m = Number(t.slice(5, 7)), d = Number(t.slice(8, 10));
    return m === 12 && d >= 1 && d <= 24;
};

// 把回执转成中文奖励文案（站点回执本身是英文）。
function fipFormatReward(r) {
    if (!r) return '';
    const type = String(r.type || '').toLowerCase();
    const amt = Number(r.amount || 0);
    const num = amt.toLocaleString('en-US');
    if (type === 'points') return `${num} 奖励积分`;
    if (type === 'tokens') return `${num} 个免费种令牌`;
    if (type === 'invites') return `${num} 个邀请`;
    if (type === 'vip') {
        const until = (r.details && r.details.vip_until) ? String(r.details.vip_until).slice(0, 10) : '';
        return `${num} 天 VIP${until ? `（至 ${until}）` : ''}`;
    }
    if (type === 'forgiveness') return `清除 ${num} 个有效 H&R`;
    if (r.title) return String(r.title);
    return num ? num : '';
}

// 解析日历页：csrf、每个礼物格状态、可领编号、已开回执、服务端时间。
function fipParseCalendar(html) {
    const text = String(html || '');
    if (!/data-advent|advent-gift|christmas-2026/i.test(text)) return { found: false };
    const csrfM = text.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || text.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    const csrf = csrfM ? csrfM[1] : '';
    // 24 个礼物格：data-gift=编号，data-state=available/claimed/locked（两个属性顺序不固定，分开取）。
    const states = {};
    const btnRe = /<button[^>]*\badvent-gift\b[^>]*>/gi;
    let bm;
    while ((bm = btnRe.exec(text))) {
        const tag = bm[0];
        const g = tag.match(/data-gift=["']?(\d{1,2})["']?/i);
        if (!g) continue;
        const s = tag.match(/data-state=["']?([a-z]+)["']?/i);
        states[Number(g[1])] = s ? String(s[1]).toLowerCase() : 'locked';
    }
    const availableDays = Object.keys(states).map(Number).filter(d => states[d] === 'available').sort((a, b) => a - b);
    // 已开回执 JSON（script 标签内是原始 JSON，不做实体解码）
    let receipts = {};
    const rm = text.match(/<script[^>]*data-advent-receipts[^>]*>([\s\S]*?)<\/script>/i);
    if (rm) {
        const raw = rm[1].trim().replace(/\\\[/g, '[').replace(/\\\]/g, ']');
        try {
            const obj = JSON.parse(raw);
            if (obj && typeof obj === 'object') receipts = obj;
        } catch (e) { receipts = {}; }
    }
    const nm = text.match(/data-next-time=["']([^"']+)["']/i);
    const sm = text.match(/data-server-time=["']([^"']+)["']/i);
    return {
        found: true, csrf, states,
        availableDay: availableDays[0] || 0,
        receipts,
        nextTime: nm ? nm[1] : '',
        serverTime: sm ? sm[1] : '',
    };
}

// 服务端当前对应的礼物编号：data-next-time 是「下一个礼物开放时间」，
// 往前推 1 秒就是今天的最后一秒，取其 UTC 日期即为今天的礼物编号。
function fipServerDay(parse) {
    if (!parse || !parse.nextTime) return 0;
    const t = Date.parse(parse.nextTime);
    if (!Number.isFinite(t)) return 0;
    return new Date(t - 1000).getUTCDate();
}

async function fipReadCalendar() {
    const res = await robustFetch(`https://${FIP_HOST}${FIP_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${FIP_HOST}/`,
        },
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `页面读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return fipParseCalendar(html);
}

async function fipSubmitClaim(day, csrf) {
    return robustFetch(`https://${FIP_HOST}${FIP_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': csrf,
            'Origin': `https://${FIP_HOST}`,
            'Referer': `https://${FIP_HOST}${FIP_ADVENT_PATH}`,
        },
        data: JSON.stringify({ day }),
        timeout: 15000,
    }, 0, 1);
}

function fipReceiptOf(parse, day) {
    if (!parse || !parse.receipts) return null;
    return parse.receipts[day] || parse.receipts[String(day)] || null;
}

async function fipAdventClaim() {
    const today = fipAdventToday();
    if (fipAdventDone()) {
        const reward = GM_getValue(FIP_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (fipAdventCooling()) {
        const st = getSiteStatus(FIP_HOST);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(FIP_ADVENT_LAST_REWARD_KEY, '');
            return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
        }
        return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    }

    let page;
    try { page = await fipReadCalendar(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到圣诞日历（页面结构可能已变化）' };

    const serverDay = fipServerDay(page);
    // 严格以服务端「当天」那一格为准：data-next-time 前推 1 秒得到的编号即今天的礼物。
    // 实站对已开过的日子会幂等返回原回执（HTTP 200），对未开放的返回 409 + message；
    // 而站点提示 "Missed gifts cannot be opened unless catch-up is enabled"，
    // 所以补领日即使被标成 available 也不碰，只领当天那一格。
    const todayState = serverDay ? (page.states[serverDay] || '') : '';
    if (todayState === 'claimed') {
        const r = fipReceiptOf(page, serverDay);
        const reward = fipFormatReward(r);
        markDayDone(FIP_ADVENT_LAST_DATE_KEY, FIP_HOST, today);
        if (reward) GM_setValue(FIP_ADVENT_LAST_REWARD_KEY, reward);
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    // 当天可领 → 领取；只有拿不到 next-time（无法判定当天编号）时才退回第一个可领格。
    let day = (todayState === 'available') ? serverDay : (todayState ? 0 : page.availableDay);
    if (!day) return { status: 'notopen', message: '今日礼物未开放（活动 12 月 1–24 日）' };
    if (!page.csrf) return { status: 'failed', message: '页面未找到 CSRF Token' };

    bumpRetryFail(FIP_ADVENT_ATTEMPT_KEY);
    try {
        log(`[FIP] ${FIP_HOST} POST ${FIP_CLAIM_PATH} · day=${day}`);
        let res = await fipSubmitClaim(day, page.csrf);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status === 419) {
            // CSRF 过期：重新读页面取新 Token 再提交一次
            const again = await fipReadCalendar();
            if (again.auth) return authResult('会话已过期，需要重新登录');
            if (!again.found || again.error || !again.csrf) return { status: 'failed', message: 'CSRF 已过期且未取到新 Token' };
            res = await fipSubmitClaim(day, again.csrf);
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };

        const raw = (await res.text()).trim();
        let data = null;
        if (raw.startsWith('{')) { try { data = JSON.parse(raw); } catch (e) { data = null; } }
        const receipt = (data && data.receipt) ? data.receipt : null;

        if (!res.ok || !receipt) {
            // 未拿到回执：回读页面判断服务端真实状态（可能其实已领，或压根没生效）
            const verify = await fipReadCalendar();
            if (verify.auth) return authResult('会话已过期，需要重新登录');
            const vr = fipReceiptOf(verify, day);
            if (vr) {
                markDayDone(FIP_ADVENT_LAST_DATE_KEY, FIP_HOST, today);
                GM_setValue(FIP_ADVENT_LAST_REWARD_KEY, fipFormatReward(vr));
                return { status: 'already', message: `圣诞日历：今日已领（${fipFormatReward(vr)}）` };
            }
            const msg = (data && (data.message || data.error)) ? String(data.message || data.error) : `HTTP ${res.status}`;
            return { status: 'failed', message: `领取失败：${msg}` };
        }

        // 成功判据是服务端返回的 receipt 对象（不是 HTTP 200 本身）；回读页面做交叉校验并补全文案。
        const reward = fipFormatReward(receipt);
        markDayDone(FIP_ADVENT_LAST_DATE_KEY, FIP_HOST, today);
        GM_setValue(FIP_ADVENT_LAST_REWARD_KEY, reward);
        bumpRetryFail(FIP_ADVENT_ATTEMPT_KEY);
        const verify = await fipReadCalendar();
        if (verify.found) {
            const vr = fipReceiptOf(verify, day);
            if (vr) {
                const r2 = fipFormatReward(vr);
                GM_setValue(FIP_ADVENT_LAST_REWARD_KEY, r2);
                return { status: 'claimed', message: `圣诞日历：已领取 ${r2}` };
            }
        }
        return { status: 'claimed', message: `圣诞日历：已领取 ${reward}` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const fipAdventProbe = () => fipAdventClaim();
const claimOnFipAdvent = guardLogin(fipAdventProbe);

// ---- torrentleech.cc 圣诞礼物日历（/profile/<user>/gifts → POST /user/account/claim.gift）----
// 真实回执（用户提供 PDF + 网页前后 HTML + 抓包）：
//   GET  /profile/<user>/gifts 读当天格：<div id="YYYY-MM-DD" class="btn giftDay activeBtn">（可领）
//        已领后变 class="giftDay disabled" + <span class="gift-content">10 GB of upload Credit</span>
//        错过为 "Sorry, you missed the gift of this day..."，未开放为 btn disabled + 礼物图标。
//   POST /user/account/claim.gift  body: date=YYYY-MM-DD&userID=<giftUserID>
//        header: X-Requested-With: XMLHttpRequest → {"perk":"10 GB of upload Credit"}
// 站点明示：每天 GMT 00:00–23:59 只可领 1 份，12/15–1/1；日界用 UTC。
const TL_HOST = 'torrentleech.cc';
const TL_CLAIM_PATH = '/user/account/claim.gift';
const TL_GIFTS_PATH_KEY = 'pt_tl_gifts_path_v1';
const TL_GIFT_COOLDOWN = 30 * MIN;
const tlGiftToday = () => getSiteToday(TL_HOST); // UTC（timezone override / timezone.json）
const tlGiftDone = () => dayDone(TL_GIFT_LAST_DATE_KEY, TL_HOST, tlGiftToday());
const tlGiftCooling = () => isCooling(TL_GIFT_ATTEMPT_KEY, TL_GIFT_COOLDOWN);
// 活动期 12/15–1/1（UTC 日界）
const tlGiftInSeason = () => {
    const md = tlGiftToday().slice(5);
    return md >= '12-15' || md <= '01-01';
};
// 礼物页路径含用户名，动态发现后缓存（默认 /profile/linlikun/gifts 兜底）
function tlGiftPagePath(html) {
    const s = String(html || '');
    const m = s.match(/href=["'](\/profile\/[^"'\/]+\/gifts)["']/i);
    if (m) { GM_setValue(TL_GIFTS_PATH_KEY, m[1]); return m[1]; }
    return GM_getValue(TL_GIFTS_PATH_KEY, '') || '/profile/linlikun/gifts';
}
function tlParseGifts(html) {
    const text = String(html || '');
    // userID: var giftUserID = 2083487;
    const uid = (text.match(/var\s+giftUserID\s*=\s*(\d+)/) || [])[1] || '';
    const pagePath = tlGiftPagePath(text);
    const today = tlGiftToday();
    const dayRe = new RegExp('<div\\s+id="' + today + '"\\s+class="([^"]*giftDay[^"]*)"[^>]*>([\\s\\S]*?)<\\/div>', 'i');
    const m = text.match(dayRe);
    const cls = m ? m[1] : '';
    const inner = m ? m[2] : '';
    const missed = /Sorry,?\s+you missed/i.test(inner);
    const disabled = /\bdisabled\b/i.test(cls);
    const active = /activeBtn/i.test(cls);
    const cm = inner.match(/class="gift-content"[^>]*>([\s\S]*?)<\/span>/i);
    let reward = cm ? cm[1].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim() : '';
    // 图标占位（<i class="fa fa-gift">）不算奖励文案
    if (/fa-gift/.test(reward)) reward = '';
    let state = 'unknown';
    if (missed) state = 'missed';
    else if (active && !disabled) state = 'available';
    else if (disabled && reward) state = 'claimed';
    else if (disabled) state = 'notopen';
    else if (reward) state = 'claimed';
    return { found: !!m, userID: uid, pagePath, state, reward };
}
async function tlReadGifts() {
    const res = await robustFetch(`https://${TL_HOST}${tlGiftPagePath('')}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${TL_HOST}/`,
        },
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `页面读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return tlParseGifts(html);
}
async function tlSubmitClaim(date, userID) {
    return robustFetch(`https://${TL_HOST}${TL_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${TL_HOST}`,
            'Referer': `https://${TL_HOST}${tlGiftPagePath('')}`,
        },
        data: `date=${encodeURIComponent(date)}&userID=${encodeURIComponent(userID)}`,
        timeout: 15000,
    }, 0, 1);
}
async function tlGiftClaim() {
    const today = tlGiftToday();
    if (!tlGiftInSeason()) return { status: 'notopen', message: '圣诞礼物：未开放（12/15–1/1）' };
    // 本地今日已领 → 直接复用（不读页面）；服务端权威以页面为准，冷却中不短路。
    if (tlGiftDone()) {
        const reward = GM_getValue(TL_GIFT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞礼物：今日已领${reward ? `（${reward}）` : ''}` };
    }
    let page;
    try { page = await tlReadGifts(); }
    catch (e) { return { status: 'failed', message: `礼物页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到礼物日历（页面结构可能已变化）' };

    // 严格以服务端「今天那一格」为准：已领/错过都不 POST。
    if (page.state === 'claimed') {
        markDayDone(TL_GIFT_LAST_DATE_KEY, TL_HOST, today);
        if (page.reward) GM_setValue(TL_GIFT_LAST_REWARD_KEY, page.reward);
        return { status: 'already', message: `圣诞礼物：今日已领${page.reward ? `（${page.reward}）` : ''}` };
    }
    if (page.state === 'missed') return { status: 'notopen', message: '圣诞礼物：今日礼物已错过（GMT 日界）' };
    if (page.state !== 'available') return { status: 'notopen', message: '圣诞礼物：今日礼物尚未开放' };
    if (tlGiftCooling()) {
        const st = getSiteStatus(TL_HOST);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(TL_GIFT_LAST_REWARD_KEY, '');
            return { status: 'already', message: `圣诞礼物：今日已领${reward ? `（${reward}）` : ''}` };
        }
        return { status: 'skip', message: '圣诞礼物：刚尝试过，暂不重试' };
    }
    if (!page.userID) return { status: 'failed', message: '页面未找到 giftUserID' };

    bumpRetryFail(TL_GIFT_ATTEMPT_KEY);
    try {
        log(`[TL] ${TL_HOST} POST ${TL_CLAIM_PATH} · date=${today}`);
        let res = await tlSubmitClaim(today, page.userID);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status === 419) {
            const again = await tlReadGifts();
            if (again.auth) return authResult('会话已过期，需要重新登录');
            if (!again.found || !again.userID) return { status: 'failed', message: '会话已过期且未取到 userID' };
            res = await tlSubmitClaim(today, again.userID);
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        const raw = (await res.text()).trim();
        let data = null;
        if (raw.startsWith('{')) { try { data = JSON.parse(raw); } catch (e) { data = null; } }
        const perk = data && (data.perk || data.reward) ? String(data.perk || data.reward) : '';
        if (res.ok && perk) {
            markDayDone(TL_GIFT_LAST_DATE_KEY, TL_HOST, today);
            GM_setValue(TL_GIFT_LAST_REWARD_KEY, perk);
            return { status: 'claimed', message: `圣诞礼物：已领取 ${perk}` };
        }
        // 未拿到回执：回读确认是否服务端已领（幂等），不误报失败
        const verify = await tlReadGifts();
        if (verify.found && verify.state === 'claimed') {
            markDayDone(TL_GIFT_LAST_DATE_KEY, TL_HOST, today);
            if (verify.reward) GM_setValue(TL_GIFT_LAST_REWARD_KEY, verify.reward);
            return { status: 'already', message: `圣诞礼物：今日已领${verify.reward ? `（${verify.reward}）` : ''}` };
        }
        const msg = (data && (data.message || data.error)) ? String(data.message || data.error) : `HTTP ${res.status}`;
        return { status: 'failed', message: `领取失败：${msg}` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const tlGiftProbe = () => tlGiftClaim();
const claimOnTlGift = guardLogin(tlGiftProbe);

// ---- herobit.info 圣诞日历（/advent.php → POST /advent.php，body day=N）----
// 真实 DOM（用户 2026-12-16 领取前后 HTML）：
//   #advent2026 .a-grid 内 24 个 <button class="a-door ..." data-day="N" id="advent_ajandek_N">，DOM 顺序打乱。
//   今日可领：class="a-door is-today"（无 disabled），state <span class="a-state" id="advent_day_N">Nyisd ki!</span>
//   已领：class="a-door is-open" disabled，state "Jutalmad: 2.17 GiB feltöltés"
//   过期：class="a-door is-past" disabled，state "Lejárt"；未开放：class="a-door" disabled，state "Zárva"
// 服务端按当天渲染唯一的 is-today 门（页面 "Mai nap: december 16." + December 01—24），以服务端状态为准。
// 领取：POST /advent.php，Content-Type application/x-www-form-urlencoded + X-Requested-With，
//   body day=N；回执 {"error":false,"text":"Jutalmad: 2.17 GiB feltöltés"}。
// 时区 Europe/Budapest：页面 serverTime 12/16 03:27 对北京 10:27（UTC+1 冬令时）。
const HB_HOST = 'herobit.info';
const HB_ADVENT_PATH = '/advent.php';
const HB_ADVENT_COOLDOWN = 30 * MIN;
const hbAdventToday = () => getSiteToday(HB_HOST); // Europe/Budapest
const hbAdventDone = () => dayDone(HB_ADVENT_LAST_DATE_KEY, HB_HOST, hbAdventToday());
const hbAdventCooling = () => isCooling(HB_ADVENT_ATTEMPT_KEY, HB_ADVENT_COOLDOWN);
const hbAdventInSeason = () => {
    const t = hbAdventToday();
    const m = Number(t.slice(5, 7)), d = Number(t.slice(8, 10));
    return m === 12 && d >= 1 && d <= 24;
};
const hbClean = el => ((el && (el.textContent || el.innerText)) || '').replace(/\s+/g, ' ').trim();
function hbParseAdvent(html) {
    const text = String(html || '');
    if (!/advent2026|a-door/i.test(text)) return { found: false };
    // 当天门号以服务端 is-today 为准（DOM 乱序，不能按位置取）；文案兜底 "Mai nap: december N."
    const md = text.match(/Mai\s+nap:\s*december\s+(\d{1,2})\./i);
    const pageDay = md ? Number(md[1]) : 0;
    const todayDay = Number(hbAdventToday().slice(8, 10)) || pageDay;
    let target = null, claimed = null, missed = false;
    // 逐个 button 解析（属性顺序不固定，class/data-day 都在开标签内）
    const btnRe = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi;
    let bm;
    while ((bm = btnRe.exec(text))) {
        const attrs = bm[1] || '', inner = bm[2] || '';
        if (!/\ba-door\b/.test(attrs)) continue;
        const cls = (attrs.match(/class=["']([^"']*)["']/i) || [])[1] || '';
        const dm = attrs.match(/data-day=["']?(\d{1,2})["']?/i)
            || attrs.match(/id=["']advent_ajandek_(\d{1,2})["']/i);
        const day = dm ? Number(dm[1]) : 0;
        const disabled = /\bdisabled\b/i.test(attrs);
        const sm = inner.match(/class=["']a-state["'][^>]*>([\s\S]*?)<\/span>/i);
        const state = sm ? hbClean({ textContent: sm[1] }) : '';
        // 今日可领：is-today 且未 disabled（服务端唯一标记）
        if (/\bis-today\b/i.test(cls) && !disabled) { target = { day: day || todayDay }; continue; }
        // 已领：is-open + "Jutalmad: xxx"；优先取当天门（乱序 DOM 中唯一 is-open 通常就是当天）
        if (/\bis-open\b/i.test(cls)) {
            const rm = state.match(/Jutalmad\s*:\s*(.+)/i);
            const reward = rm ? rm[1].trim() : state;
            if (reward && (!claimed || (todayDay && day === todayDay) || (!todayDay && day > claimed.day))) {
                claimed = { day, reward };
            }
        }
        if (/\bis-past\b/i.test(cls) && day && day === todayDay) missed = true;
    }
    // 计数 "N / 24 ablak kinyitva"：>0 表示服务端已开过至少一扇门。
    const cm = text.match(/(\d+)\s*\/\s*24\s*ablak/i);
    const openedCount = cm ? Number(cm[1]) : (claimed ? 1 : 0);
    return { found: true, target, claimed, missed, openedCount, todayDay, pageDay };
}
async function hbReadAdvent() {
    const res = await robustFetch(`https://${HB_HOST}${HB_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${HB_HOST}${HB_ADVENT_PATH}`,
        },
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `页面读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    // 日历 DOM 存在即证明会话有效（页面含登录弹窗也可能误判），优先采信日历状态。
    const parsed = hbParseAdvent(html);
    if (parsed.found) return parsed;
    if (looksLikeLoginHtml(html)) return { auth: true };
    return parsed;
}
async function hbSubmitClaim(day) {
    return robustFetch(`https://${HB_HOST}${HB_ADVENT_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/javascript, */*; q=0.01',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${HB_HOST}`,
            'Referer': `https://${HB_HOST}${HB_ADVENT_PATH}`,
        },
        data: `day=${encodeURIComponent(day)}`,
        timeout: 15000,
    }, 0, 1);
}
async function hbAdventClaim() {
    const today = hbAdventToday();
    if (!hbAdventInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–24 日）' };
    if (hbAdventDone()) {
        const reward = GM_getValue(HB_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    let page;
    try { page = await hbReadAdvent(); }
    catch (e) { return { status: 'failed', message: `日历页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (!page.found) return { status: 'notopen', message: '未找到圣诞日历（页面结构可能已变化）' };
    // 严格以服务端当天门为准：无 is-today 门且已开门（计数>0）→ 今日已领，不 POST。
    if (!page.target && page.claimed && page.openedCount > 0) {
        markDayDone(HB_ADVENT_LAST_DATE_KEY, HB_HOST, today);
        GM_setValue(HB_ADVENT_LAST_REWARD_KEY, page.claimed.reward);
        return { status: 'already', message: `圣诞日历：今日已领（${page.claimed.reward}）` };
    }
    if (!page.target) {
        return { status: 'notopen', message: page.missed ? '圣诞日历：今日门已过期（过期门不可补领）' : '圣诞日历：今日门尚未开放' };
    }
    if (hbAdventCooling()) {
        const st = getSiteStatus(HB_HOST);
        if (st && ['claimed', 'already'].includes(st.status)) {
            const reward = GM_getValue(HB_ADVENT_LAST_REWARD_KEY, '');
            return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
        }
        return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试' };
    }
    bumpRetryFail(HB_ADVENT_ATTEMPT_KEY);
    try {
        log(`[HB] ${HB_HOST} POST ${HB_ADVENT_PATH} · day=${page.target.day}`);
        const res = await hbSubmitClaim(page.target.day);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        const raw = (await res.text()).trim();
        let data = null;
        if (raw.startsWith('{')) { try { data = JSON.parse(raw); } catch (e) { data = null; } }
        const text = data && data.text ? String(data.text) : '';
        // 回执 error===false + 奖励文案 → 成功
        if (res.ok && data && data.error === false && text) {
            const reward = text.replace(/^Jutalmad\s*:\s*/i, '').trim() || text;
            markDayDone(HB_ADVENT_LAST_DATE_KEY, HB_HOST, today);
            GM_setValue(HB_ADVENT_LAST_REWARD_KEY, reward);
            return { status: 'claimed', message: `圣诞日历：已领取 ${reward}` };
        }
        // 未拿到明确回执：回读确认服务端是否已领（幂等），不误报失败。
        const verify = await hbReadAdvent();
        if (verify.found && !verify.target && verify.claimed && verify.openedCount > 0) {
            markDayDone(HB_ADVENT_LAST_DATE_KEY, HB_HOST, today);
            GM_setValue(HB_ADVENT_LAST_REWARD_KEY, verify.claimed.reward);
            return { status: 'already', message: `圣诞日历：今日已领（${verify.claimed.reward}）` };
        }
        const msg = (data && (data.text || data.message)) ? String(data.text || data.message) : `HTTP ${res.status}`;
        return { status: 'failed', message: `领取失败：${msg}` };
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const hbAdventProbe = () => hbAdventClaim();
const claimOnHbAdvent = guardLogin(hbAdventProbe);

const claimOnBhoAdvent = guardLogin(bhoAdventProbe);

// ---- oldtoons.world 每日转盘（/games → POST /games/spin）----
// 真实回执（用户提供 PDF）：POST /games/spin，空 body，header X-CSRF-TOKEN / X-Requested-With；
// 响应 {segment,type,amount,label,spins_left,bon,fl_tokens}，label 如 "3,000 BON"。
// 页面文案 "1 free spin a day. Spins left today: 1" 可先判 0 次；不点 Spin 按钮，直接接口领取。
const OTW_SPIN_HOST = 'oldtoons.world';
const OTW_SPIN_PATH = '/games';
const OTW_SPIN_CLAIM_PATH = '/games/spin';
const OTW_SPIN_COOLDOWN = 30 * MIN;

const otwSpinToday = () => getSiteToday(OTW_SPIN_HOST);
const otwSpinDone = () => dayDone(OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_HOST, otwSpinToday());
const otwSpinCooling = () => isCooling(OTW_SPIN_ATTEMPT_KEY, OTW_SPIN_COOLDOWN);

function otwMetaToken(html) {
    const s = String(html || '');
    const m = s.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || s.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    return m ? m[1].trim() : '';
}
function otwCookieToken() {
    try {
        const m = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
}
function otwFormatReward(data) {
    const label = String((data && data.label) || '').trim();
    if (label) return label;
    const amount = data && data.amount != null ? String(data.amount).trim() : '';
    const type = String((data && data.type) || '').trim().toLowerCase();
    if (!amount) return '';
    if (/fl|token|free/i.test(type)) return `${amount} FL Token${Number(amount) === 1 ? '' : 's'}`;
    if (/bon|point|credit/i.test(type)) return `${amount} BON`;
    return type ? `${amount} ${type}` : amount;
}

async function otwReadSpinPage() {
    const page = await robustFetch(`https://${OTW_SPIN_HOST}${OTW_SPIN_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${OTW_SPIN_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(page) || page.status === 401 || page.status === 403) return { auth: true };
    if (page.status >= 500) return { maintenance: true, status: page.status };
    if (!page.ok) return { error: `转盘页读取失败 (HTTP ${page.status})` };
    const html = await page.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const text = ((doc.body && doc.body.textContent) || '').replace(/\s+/g, ' ');
    const m = text.match(/Spins?\s+left\s+today:\s*(\d+)/i)
        || text.match(/spins?\s+left[:\s]*(\d+)/i);
    const token = otwMetaToken(html) || (HOST === OTW_SPIN_HOST ? otwCookieToken() : '');
    return { token, spinsLeft: m ? Number(m[1]) : null };
}

function otwPostSpin(token) {
    return robustFetch(`https://${OTW_SPIN_HOST}${OTW_SPIN_CLAIM_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'X-CSRF-TOKEN': token,
            'X-Requested-With': 'XMLHttpRequest',
            'Origin': `https://${OTW_SPIN_HOST}`,
            'Referer': `https://${OTW_SPIN_HOST}${OTW_SPIN_PATH}`,
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: '',
        timeout: 15000,
    }, 0, 2);
}

async function otwSpinProbe() {
    if (otwSpinDone()) {
        const r = GM_getValue(OTW_SPIN_LAST_REWARD_KEY, '');
        return { status: 'already', message: `每日转盘：今日已领${r ? `（${r}）` : ''}` };
    }
    if (otwSpinCooling()) return { status: 'skip', message: '每日转盘：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    let page;
    try { page = await otwReadSpinPage(); }
    catch (e) { return { status: 'failed', message: `转盘页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    if (page.spinsLeft === 0) {
        markDayDone(OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_HOST, otwSpinToday());
        return { status: 'already', message: '每日转盘：今日免费次数已用完' };
    }
    let token = page.token;
    if (!token) return { status: 'failed', message: '未找到 CSRF Token' };

    bumpRetryFail(OTW_SPIN_ATTEMPT_KEY);
    log(`[OTWSpin] POST https://${OTW_SPIN_HOST}${OTW_SPIN_CLAIM_PATH}`);
    try {
        let res = await otwPostSpin(token);
        if (res.status === 419 || res.status === 403) {
            const again = await otwReadSpinPage();
            if (!again.auth && again.token) {
                token = again.token;
                res = await otwPostSpin(token);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const message = String((data && (data.message || data.error)) || '').trim();
        const label = otwFormatReward(data);
        const already = /already|claimed|tomorrow|no\s*spin|used|已领|已经/i.test(message);
        if (!res.ok && already) {
            markDayDone(OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_HOST, otwSpinToday());
            return { status: 'already', message: `每日转盘：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? `：${message}` : ''}` };
        if (data && (data.label || data.segment != null || data.amount != null || data.spins_left != null)) {
            markDayDone(OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_HOST, otwSpinToday());
            GM_setValue(OTW_SPIN_LAST_REWARD_KEY, label || '已领取');
            bumpRetryFail(OTW_SPIN_ATTEMPT_KEY);
            log(`[OTWSpin] 回执 ${JSON.stringify(data)}`);
            return { status: 'claimed', message: `每日转盘：已领取 ${label || '奖励'}` };
        }
        if (already) {
            markDayDone(OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_HOST, otwSpinToday());
            return { status: 'already', message: `每日转盘：${message || '今日已领'}` };
        }
        return { status: 'failed', message: `无法解析领取响应${message ? `：${message}` : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
// 探针即领取：直接 POST /games/spin，不开 tab、不点 Spin 按钮
const claimOnOtwSpin = guardLogin(otwSpinProbe);

// ---- oldtoons.world 圣诞日历（/events/13 → POST /events/13/claims，_token）----
// 用户 PDF 明确的原生表单协议：
//   <form action="https://oldtoons.world/events/13/claims" method="POST">
//     <input type="hidden" name="_token" value="...">
//   </form>
// 领取前当天格是 .events__prize-icon--today-unclaimed + 表单；
// 领取后同一格变 .events__prize-icon--today-claimed 并出现 .events__prize-message（如「2026 魔力」）。
// 与 /games 转盘是两个独立任务，状态键、冷却和面板展示都分开。
const OTW_EVENT_HOST = 'oldtoons.world';
const OTW_EVENT_PATH = '/events';
const OTW_EVENT_FALLBACK_PATH = '/events/13';
const OTW_EVENT_COOLDOWN = 30 * MIN;

const otwEventToday = () => getSiteToday(OTW_EVENT_HOST);
const otwEventDone = () => dayDone(OTW_EVENT_LAST_DATE_KEY, OTW_EVENT_HOST, otwEventToday());
const otwEventCooling = () => isCooling(OTW_EVENT_ATTEMPT_KEY, OTW_EVENT_COOLDOWN);
const otwEventInSeason = () => {
    const date = otwEventToday();
    return Number(date.slice(5, 7)) === 12; // 页面列 Dec 1–31
};

function otwEventExpectedLabel() {
    const [, m, d] = otwEventToday().split('-').map(Number);
    return `${MONTH_ABBR[m - 1]} ${d}`;
}
function otwEventFindToday(doc) {
    if (!doc || typeof doc.querySelectorAll !== 'function') return null;
    const label = otwEventExpectedLabel();
    for (const art of doc.querySelectorAll('article.events__prize')) {
        const h = art.querySelector('.events__prize-heading');
        if (h && h.textContent.trim().replace(/\s+/g, ' ') === label) return art;
    }
    return null;
}
function otwEventMarkDone(text) {
    markDayDone(OTW_EVENT_LAST_DATE_KEY, OTW_EVENT_HOST, otwEventToday());
    if (text) GM_setValue(OTW_EVENT_LAST_REWARD_KEY, text);
    bumpRetryFail(OTW_EVENT_ATTEMPT_KEY);
}

async function otwEventFetchHtml(path) {
    const url = `https://${OTW_EVENT_HOST}${path}`;
    const res = await robustFetch(url, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${OTW_EVENT_HOST}/`,
        },
        timeout: 10000,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `站点错误 (HTTP ${res.status})` };
    const page = await readPage(res, path, OTW_EVENT_HOST);
    if (page.status) return page;
    if (looksLikeLoginHtml(page.html)) return authResult('会话已过期，需要重新登录');
    return { html: page.html };
}

// 先读已知活动页 /events/13；若活动 ID 变化或页面不认识今天，再从 /events 列表找线索。
async function otwEventLoad() {
    const tried = new Set();
    const tryPath = async path => {
        if (!path || tried.has(path)) return null;
        tried.add(path);
        try {
            const got = await otwEventFetchHtml(path);
            if (got.status) return got;
            const doc = new DOMParser().parseFromString(got.html, 'text/html');
            const article = otwEventFindToday(doc);
            if (!article) return { missing: true };
            return { path, doc, article, state: articleState(article) };
        } catch (e) {
            return { status: probeErrorToStatus(e, OTW_EVENT_HOST) };
        }
    };

    let hit = await tryPath(OTW_EVENT_FALLBACK_PATH);
    if (hit && !hit.missing) return hit;

    try {
        const got = await otwEventFetchHtml(OTW_EVENT_PATH);
        if (got.status) return got;
        const doc = new DOMParser().parseFromString(got.html, 'text/html');
        const list = checkEventList(doc, OTW_EVENT_HOST);
        if (list.status) return list;
        for (const p of (list.paths || [])) {
            hit = await tryPath(p);
            if (hit && !hit.missing) return hit;
        }
    } catch (e) {
        return { status: probeErrorToStatus(e, OTW_EVENT_HOST) };
    }
    return { status: 'inactive', message: '圣诞日历：未找到今日格子' };
}

async function otwEventClaim() {
    if (!otwEventInSeason()) return { status: 'skip', message: '圣诞日历：当前非 12 月活动期' };
    if (otwEventDone()) {
        const reward = GM_getValue(OTW_EVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (otwEventCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    const loaded = await otwEventLoad();
    if (loaded.status) return loaded;
    setCachedEventPath(OTW_EVENT_HOST, loaded.path, 'probe-unclaimed');
    const todayText = messagesOf(loaded.article).join('，');

    if (loaded.state === 'claimed') {
        otwEventMarkDone(todayText);
        return { status: 'already', message: `圣诞日历：今日已领${todayText ? `（${todayText}）` : ''}` };
    }
    if (loaded.state === 'future') return { status: 'notopen', message: '圣诞日历：今日未开放' };
    if (loaded.state !== 'unclaimed') return { status: 'inactive', message: '圣诞日历：今日格子状态未知' };

    const form = loaded.article.querySelector('form[action*="/claims"]');
    const tokenInput = form && form.querySelector('input[name="_token"]');
    if (!form || !tokenInput || !tokenInput.value) {
        return { status: 'failed', message: '圣诞日历：未找到领取表单或 _token' };
    }
    let postUrl;
    try {
        postUrl = new URL(form.getAttribute('action') || '', `https://${OTW_EVENT_HOST}`).href;
    } catch (e) {
        return { status: 'failed', message: '圣诞日历：领取地址非法' };
    }
    if (new URL(postUrl).origin !== `https://${OTW_EVENT_HOST}`) {
        return { status: 'failed', message: '圣诞日历：拒绝跨站领取地址' };
    }

    const post = async () => robustFetch(postUrl, {
        method: 'POST', credentials: 'include',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Origin': `https://${OTW_EVENT_HOST}`,
            'Referer': `https://${OTW_EVENT_HOST}${loaded.path}`,
        },
        data: `_token=${encodeURIComponent(tokenInput.value)}`,
        timeout: 12000,
    }, 0, 2);

    bumpRetryFail(OTW_EVENT_ATTEMPT_KEY);
    log(`[OTWEvent] POST ${postUrl}`);
    let res = await post();
    if (res.status === 419 || res.status === 403) {
        const again = await otwEventLoad();
        const againForm = again && again.article && again.article.querySelector('form[action*="/claims"]');
        const freshToken = againForm && againForm.querySelector('input[name="_token"]');
        if (freshToken && freshToken.value && new URL(againForm.getAttribute('action') || '', `https://${OTW_EVENT_HOST}`).href === postUrl) {
            tokenInput.value = freshToken.value;
            res = await post();
        }
    }
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status === 429) return { status: 'timeout', message: '圣诞日历：被限速，稍后重试' };
    if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };

    let html = '';
    try { html = await res.text(); } catch (e) {}
    const bad = diagnoseResponse(res, html, OTW_EVENT_HOST, loaded.path);
    if (bad) return bad;

    const verify = doc => {
        const art = otwEventFindToday(doc);
        return art && articleState(art) === 'claimed' ? art : null;
    };
    let claimedArt = verify(new DOMParser().parseFromString(html, 'text/html'));
    if (!claimedArt) {
        const again = await otwEventLoad();
        if (again && !again.status) claimedArt = verify(again.doc);
    }
    if (!claimedArt) return { status: 'failed', message: `领取未确认 (HTTP ${res.status})` };

    const reward = messagesOf(claimedArt).join('，') || todayText;
    otwEventMarkDone(reward);
    log(`[OTWEvent] 已领取 ${reward}`);
    return { status: 'claimed', message: `圣诞日历：已领取 ${reward || '奖励'}` };
}
const otwEventProbe = () => otwEventClaim();
const claimOnOtwEvent = guardLogin(otwEventProbe);

async function otwEventProbeWithBudget(budgetMs = 15000) {
    let timer;
    const timeout = new Promise(resolve => {
        timer = setTimeout(() => resolve({ status: 'timeout', message: '圣诞日历探测超时' }), budgetMs);
    });
    try { return await Promise.race([otwEventProbe(), timeout]); }
    finally { clearTimeout(timer); }
}

// ---- torrent.desi 每日免费老虎机（/games/slot → POST /games/slot/spin，body {"free":1}）----
// 真实页面与抓包（用户 PDF + 截图）：
//   /games/slot 是独立的老虎机页（不是 UNIT3D /events）。底部三块控件：
//   SPINS（次数）、BET PER SPIN（下注）、右侧操作区。
//   免费转未用时：右侧标题 "TODAY'S FREE SPIN · 100 BET"，绿色按钮 "🎁 FREE SPIN"；
//   用过之后：右侧标题变成 "TOTAL 100 BON"，按钮变成黄色 "↻ SPIN"（付费下注），页面不再出现 free。
//   ⚠ 用户明确规则：只有出现 free 才允许领取；「仅有 spin 没有 free」= 禁止标志，绝不能下注。
//   领取请求：POST https://torrent.desi/games/slot/spin
//     headers: accept: application/json / content-type: application/json / x-csrf-token: <meta[csrf-token]>
//     body: {"free":1}（free=1 = 用免费次数，不扣余额）
//   回执：{ spins:[{reels, bet, payout, net, mult}], net, balance, bank, adjusted,
//          jackpot, jackpot_amount, today:{spins, wager, net, spins_limit, wager_limit} }
//   成功判据是 spins 数组 + net 数值，不是 HTTP 200。
// 按钮是否服务端渲染尚不确定，故两层兜底：探针先在静态 HTML 里找 free 标记；
// 找不到就返回 available，由流水线开 tab 在活 DOM 里判定（页面 JS 渲染后标记才会出现）。
const TDS_HOST = TDS_CANONICAL_HOST;
// 通用：后台请求与面板操作链接优先打「当前有效登录域」，避免别名域 Cookie 隔离导致误判 auth。
// 登录域键按主域隔离（pt_active_domain_v1_<host>），TDS 沿用旧键以兼容已保存的登录域。
function activeHostFor(host) {
    const canon = canonicalHost(host);
    const key = activeDomainKey(canon);
    try {
        const h = GM_getValue(key, canon);
        const aliases = SITE_ALIASES[canon] || new Set();
        if (h === canon || aliases.has(h)) return h;
    } catch (e) {}
    return canon;
}
const activeBase = host => `https://${activeHostFor(host)}`;
const tdsActiveHost = () => activeHostFor(TDS_HOST);
const tdsBase = () => activeBase(TDS_HOST);
// 面板里其它站点的操作链接统一改用有效域（TDS 分支此前硬编码 TDS_HOST）
const siteBase = host => activeBase(host);
const TDS_SLOT_PATH = '/games/slot';
const TDS_SLOT_SPIN_PATH = '/games/slot/spin';
const TDS_SLOT_COOLDOWN = 30 * MIN;
// 「今日免费转已用完」最多 6 小时复查一次：站点日界若与本地日期键不一致，
// 最坏只是晚几小时领到，不会漏领，也绝不会误下付费注。
const TDS_SLOT_RECHECK_GAP = 6 * HOUR;
const tdsSlotToday = () => getSiteToday(TDS_HOST);
const tdsSlotDone = () => dayDone(TDS_SLOT_LAST_DATE_KEY, TDS_HOST, tdsSlotToday());
const tdsSlotCooling = () => isCooling(TDS_SLOT_ATTEMPT_KEY, TDS_SLOT_COOLDOWN);
const tdsSlotCheckedTs = () => Number(GM_getValue(TDS_SLOT_CHECK_TS_KEY, 0)) || 0;

// 找「免费转」操作控件：文案必须同时含 free 与 spin。
// 付费按钮文案只有 spin（配 "TOTAL 100 BON" 标题），不会被误判成免费转。
function tdsFreeSpinControl(root) {
    const scope = root || document;
    if (!scope || typeof scope.querySelector !== 'function') return null;
    const attr = scope.querySelector('[data-free-spin], [data-free="1"], [data-free-spin-available="true"], [data-slot-free]');
    if (attr) return attr;
    const nodes = scope.querySelectorAll('button, a[href], [role="button"], input[type="submit"], input[type="button"]');
    for (const n of nodes) {
        const t = [
            n.textContent || '',
            n.value || '',
            n.getAttribute ? (n.getAttribute('aria-label') || '') : '',
            n.getAttribute ? (n.getAttribute('title') || '') : '',
        ].join(' ').replace(/\s+/g, ' ').toLowerCase();
        if (t.indexOf('free') >= 0 && t.indexOf('spin') >= 0) return n;
    }
    return null;
}

// 找任意「转」操作控件：用于区分「只剩付费 SPIN」与「页面根本没有老虎机」。
function tdsSpinControl(root) {
    const scope = root || document;
    if (!scope || typeof scope.querySelectorAll !== 'function') return null;
    const nodes = scope.querySelectorAll('button, a[href], [role="button"], input[type="submit"], input[type="button"]');
    for (const n of nodes) {
        const t = ((n.textContent || '') + ' ' + (n.value || '')).replace(/\s+/g, ' ').toLowerCase();
        if (/(^|[^a-z])spin([^a-z]|$)/.test(t)) return n;
    }
    return null;
}

// 「已确认没有免费转」那次检查属于哪一天（按站点时区换算）。
const tdsSlotCheckedDate = () => {
    const ts = tdsSlotCheckedTs();
    if (!ts) return '';
    const tz = SITE_TIMEZONE[TDS_HOST] || 'Asia/Kolkata';
    try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ts));
    } catch (e) { return ''; }
};

// 是否还需要再查一次（今天没领过，且今天没有确认过「已用完」）。
const tdsSlotNeedCheck = () => {
    if (tdsSlotDone()) return false;
    const checked = tdsSlotCheckedTs();
    if (!checked) return true;
    // 超过 6 小时重新判定（站点日界与本地不一致时的兜底）
    if (Date.now() - checked >= TDS_SLOT_RECHECK_GAP) return true;
    // 同一天内已确认「没有免费转」→ 不重复请求；跨日必须重新判定，不能漏领新一天
    return tdsSlotCheckedDate() !== tdsSlotToday();
};

async function tdsSlotReadPage() {
    const res = await robustFetch(`${tdsBase()}${TDS_SLOT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `${tdsBase()}/`,
        },
        timeout: 6000, fastRetry: true,
    }, 0, 2);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `老虎机页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const tokenM = html.match(/<meta[^>]+name=["']csrf-token["'][^>]+content=["']([^"']+)["']/i)
        || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']csrf-token["']/i);
    const freeCtl = tdsFreeSpinControl(doc);
    const spinCtl = freeCtl ? null : tdsSpinControl(doc);
    const text = ((doc.body && doc.body.textContent) || '').replace(/\s+/g, ' ');
    const balM = text.match(/your\s+balance\s*([\d,]+)/i);
    return {
        token: tokenM ? tokenM[1] : '',
        free: !!freeCtl,
        paidOnly: !freeCtl && !!spinCtl,
        balance: balM ? Number(balM[1].replace(/,/g, '')) : null,
    };
}

function tdsSlotPost(token) {
    return robustFetch(`${tdsBase()}${TDS_SLOT_SPIN_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token,
            'Origin': tdsBase(),
            'Referer': `${tdsBase()}${TDS_SLOT_PATH}`,
        },
        data: JSON.stringify({ free: 1 }),
        timeout: 15000,
    }, 0, 2);
}

// 奖励文案：net 是净收益（截图里 LAST RESULT 显示 "+300 BON"）。
function tdsFormatSlotReward(data) {
    if (!data) return '';
    const net = Number(data.net || 0);
    const sign = net > 0 ? '+' : '';
    const num = net.toLocaleString('en-US');
    let txt = `${sign}${num} BON`;
    const spin = (Array.isArray(data.spins) && data.spins[0]) ? data.spins[0] : null;
    if (spin && Number(spin.mult) > 1) txt += ` · ${spin.mult}×`;
    if (data.jackpot) txt = `🎰 头奖 ${sign}${num} BON`;
    return txt;
}

// 判成功：回执里有 spins 数组且 net 是数字（不看 HTTP 码）。
function tdsSlotSucceeded(data) {
    return !!(data && Array.isArray(data.spins) && data.spins.length && data.net != null);
}

function tdsSlotFinishData(data, status) {
    if (tdsSlotSucceeded(data)) {
        const reward = tdsFormatSlotReward(data);
        markDayDone(TDS_SLOT_LAST_DATE_KEY, TDS_HOST, tdsSlotToday());
        GM_setValue(TDS_SLOT_LAST_REWARD_KEY, reward);
        bumpRetryFail(TDS_SLOT_ATTEMPT_KEY);
        const bal = (data.balance != null) ? ` · 余额 ${Number(data.balance).toLocaleString('en-US')}` : '';
        return { status: 'claimed', message: `每日免费转：${reward}${bal}` };
    }
    const msg = String((data && (data.message || data.error)) || '').trim() || `HTTP ${status}`;
    // 服务端明说没有免费次数 → 今日已用完（不是故障）
    if (/free|daily|today|limit|already|used/i.test(msg)) {
        GM_setValue(TDS_SLOT_CHECK_TS_KEY, Date.now());
        return { status: 'already', message: `每日免费转：${msg}` };
    }
    return { status: 'failed', message: `领取失败：${msg}` };
}

async function tdsSlotFinish(res) {
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
    if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
    const raw = (await res.text()).trim();
    let data = null;
    if (raw.startsWith('{')) { try { data = JSON.parse(raw); } catch (e) { data = null; } }
    return tdsSlotFinishData(data, res.status);
}

// 探针路径：后台抓静态页面 → 有 free 标记才提交。
async function tdsSlotClaim() {
    if (tdsSlotDone()) {
        const reward = GM_getValue(TDS_SLOT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `每日免费转：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (tdsSlotCooling()) return { status: 'skip', message: '每日免费转：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    // 刚确认过「今日没有免费转」→ 不重复请求（跨日或超过 6 小时会重新判定，不会漏领）
    const checked = tdsSlotCheckedTs();
    if (checked && !tdsSlotNeedCheck()) {
        const st = getSiteStatus(TDS_HOST, 'slot');
        return { status: 'already', message: (st && st.message) || '每日免费转：今日免费次数已用完' };
    }
    let page;
    try { page = await tdsSlotReadPage(); }
    catch (e) { return { status: 'failed', message: `老虎机页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    // ⚠ 关键安全门：页面没有 free 标记就绝不提交 —— 那可能只剩付费 SPIN。
    if (!page.free) {
        if (page.paidOnly) {
            GM_setValue(TDS_SLOT_CHECK_TS_KEY, Date.now());
            return { status: 'already', message: '每日免费转：今日免费次数已用完（页面只剩付费 SPIN）' };
        }
        // 静态 HTML 里既没有 free 也没有 SPIN：可能按钮是 JS 渲染的，交给 tab 里的活 DOM 判定
        return { status: 'available', message: '未在页面找到免费转标记，需打开老虎机页判定' };
    }
    if (!page.token) return { status: 'failed', message: '未找到 CSRF Token' };

    bumpRetryFail(TDS_SLOT_ATTEMPT_KEY);
    try {
        log(`[TDSSlot] POST https://${TDS_HOST}${TDS_SLOT_SPIN_PATH} · {"free":1}`);
        let res = await tdsSlotPost(page.token);
        if (res.status === 419) {
            // CSRF 过期：重读页面取新 Token 再提交一次
            const again = await tdsSlotReadPage();
            if (again.auth) return authResult('会话已过期，需要重新登录');
            if (!again.free || !again.token) return { status: 'failed', message: 'CSRF 已过期且未取到新 Token' };
            res = await tdsSlotPost(again.token);
        }
        return await tdsSlotFinish(res);
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}

// tab 路径：在 /games/slot 页面内执行，DOM 已渲染，free 判定最准。
async function tdsSlotClaimInPage() {
    const ctl = tdsFreeSpinControl(document);
    if (!ctl) {
        if (tdsSpinControl(document)) {
            GM_setValue(TDS_SLOT_CHECK_TS_KEY, Date.now());
            return { status: 'already', message: '每日免费转：今日免费次数已用完（页面只剩付费 SPIN）' };
        }
        return { status: 'notopen', message: '未找到老虎机操作控件（页面结构可能已变化）' };
    }
    const meta = document.querySelector('meta[name="csrf-token"]');
    const token = (meta && meta.content) ? String(meta.content) : '';
    if (!token) return { status: 'failed', message: '未找到 CSRF Token' };
    bumpRetryFail(TDS_SLOT_ATTEMPT_KEY);
    try {
        log(`[TDSSlot] 页内 POST ${TDS_SLOT_SPIN_PATH} · {"free":1}`);
        const res = await fetch(TDS_SLOT_SPIN_PATH, {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': token },
            body: JSON.stringify({ free: 1 }),
        });
        const data = await res.json().catch(() => null);
        if (res.status === 419) {
            const m2 = document.querySelector('meta[name="csrf-token"]');
            const t2 = (m2 && m2.content) ? String(m2.content) : '';
            if (!t2) return { status: 'failed', message: 'CSRF 已过期且未取到新 Token' };
            const res2 = await fetch(TDS_SLOT_SPIN_PATH, {
                method: 'POST', credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': t2 },
                body: JSON.stringify({ free: 1 }),
            });
            const data2 = await res2.json().catch(() => null);
            return tdsSlotFinishData(data2, res2.status);
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        return tdsSlotFinishData(data, res.status);
    } catch (e) {
        return { status: 'failed', message: `异常：${e.message || e}` };
    }
}
const tdsSlotProbe = () => tdsSlotClaim();
// 老虎机是叠加任务，单独给它一个小预算：超时就不碰，绝不挤占站点 20s 探测预算（/events 是主任务）。
const TDS_SLOT_PROBE_BUDGET = 8000;
async function tdsSlotProbeWithBudget(budgetMs = TDS_SLOT_PROBE_BUDGET) {
    let timer;
    const timeout = new Promise(resolve => {
        timer = setTimeout(() => resolve({ status: 'skip', message: '免费转探测超时，本次跳过' }), budgetMs);
    });
    try {
        return await Promise.race([tdsSlotProbe(), timeout]);
    } catch (e) {
        return { status: 'failed', message: `免费转探测异常：${e.message || e}` };
    } finally {
        clearTimeout(timer);
    }
}
const claimOnTdsSlot = guardLogin(tdsSlotClaimInPage);
// 每日免费转还没轮到时才算任务（叠加在常规 /events 奖励之上）。
const hasTdsSlotTask = () => decideSiteAction(TDS_HOST, {
    sub: 'slot',
    season: tdsSlotNeedCheck,
    cooling: tdsSlotCooling,
    statePolicy: 'task', // 原版只看 failed 冷却，不抑制终态
}) === 'claim';

// 2026-12-22：torrent.desi（= desitorrents.tv / desitorrents.rocks，页内 data-site-domains 确认）
// 圣诞活动是标准 UNIT3D 日历格，20 日 /events/5 与 /events/6 同时漏探。
// 改用通用「固定种子 + 动态候选发现」引擎：种子 = SITE_EVENT_SEEDS['torrent.desi'] + /events 列表页
// （列表页只挖链接、不判日期），全部候选并行探测、奖励合并、无今日格不误报。
// 这套引擎对所有走通用 /events 的 UNIT3D 站生效，TDS 只是声明了固定种子的一个实例。
const TDS_EVENT_PATHS = SITE_EVENT_SEEDS['torrent.desi'];
const TDS_EVENT_SEEDS = [...TDS_EVENT_PATHS, '/events'];
const tdsEventPathsFromHtml = (html, host) => eventPathsFromHtml(html, host, tdsBase());
async function tdsEventsProbe() {
    return probeEventPathsDynamic(TDS_HOST, tdsBase(), TDS_EVENT_SEEDS, {
        listPaths: ['/events'],
        fallback: () => probeGenericSite(TDS_HOST),
    });
}

// ---- docspedia.world 每日转盘（/wheel.php，只转 FREE spin）----
// 用户明确禁止「Spin for 200 points」付费转盘：任何情况下都只提交 mode=free，绝不点付费按钮。
// 真实请求：multipart/form-data POST /wheel.php，字段 csrf_token + mode=free，
// header X-Requested-With: XMLHttpRequest / Origin / Referer；Cookie 由 GM_xmlhttpRequest 带上。
// 回执：{ok:true,win:true,message:"You won 50 bonus points!",balance:"12,738",free_left:0,paid_left:5}
// 页面「Free spins left: 1」和「Spins reset in 9h 52m」分别用于判断剩余次数与下次重置时间。
const DP_HOST = 'docspedia.world';
const DP_SPIN_PATH = '/wheel.php';
const DP_SPIN_COOLDOWN = 30 * MIN;

const dpSpinToday = () => getSiteToday(DP_HOST);
const dpSpinNextTs = () => Number(GM_getValue(DP_SPIN_NEXT_KEY, 0)) || 0;
// 幂等窗口优先用页面「Spins reset in」推算的重置时刻（精确到分钟），避免 UTC 日界与站点日界不一致。
const dpSpinWindowId = () => {
    const next = dpSpinNextTs();
    return next ? new Date(next).toISOString().slice(0, 16) : dpSpinToday();
};
const dpSpinDone = () => dayDone(DP_SPIN_LAST_DATE_KEY, DP_HOST, dpSpinWindowId());
const dpSpinCooling = () => isCooling(DP_SPIN_ATTEMPT_KEY, DP_SPIN_COOLDOWN);

function dpFormatReward(data) {
    const msg = String((data && data.message) || '').trim();
    if (!msg) return '';
    let m = msg.match(/won\s+([\d,]+)\s+bonus\s+points?/i);
    if (m) return `${m[1]} BON`;
    m = msg.match(/won\s+(\d+)\s+freeleech\s+tokens?/i);
    if (m) return `${m[1]} FL Token${Number(m[1]) === 1 ? '' : 's'}`;
    m = msg.match(/won\s+(\d+)\s+days?\s+of\s+VIP/i);
    if (m) return `${m[1]} 天 VIP`;
    if (/no\s*luck|nothing/i.test(msg)) return '未中奖';
    return msg;
}
function dpParseFreeLeft(doc, html) {
    const text = ((doc && doc.body && doc.body.textContent) || '').replace(/\s+/g, ' ');
    const m = text.match(/Free\s+spins?\s+left\s*[:：]?\s*(\d+)/i)
        || text.match(/\bfree_left\s*[:：]?\s*(\d+)/i)
        || html.match(/\bfree_left["']?\s*[:=]\s*["']?(\d+)/i);
    return m ? Number(m[1]) : null;
}
function dpParseResetMs(doc) {
    const text = ((doc && doc.body && doc.body.textContent) || '').replace(/\s+/g, ' ');
    const m = text.match(/Spins?\s+reset\s+in\s+(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?/i);
    if (!m || (!m[1] && !m[2])) return 0;
    return ((Number(m[1] || 0) * 60) + Number(m[2] || 0)) * MIN;
}
function dpParseCsrf(doc, html) {
    const el = doc && doc.querySelector('input[name="csrf_token"]');
    if (el && el.value) return String(el.value).trim();
    const meta = doc && doc.querySelector('meta[name="csrf-token"]');
    if (meta && meta.content) return String(meta.content).trim();
    const m = html.match(/name=["']csrf_token["'][^>]+value=["']([^"']+)["']/i)
        || html.match(/value=["']([^"']+)["'][^>]+name=["']csrf_token["']/i)
        || html.match(/csrf_token["']?\s*[:=]\s*["']([^"']+)["']/i);
    return m ? m[1].trim() : '';
}
async function dpReadSpinPage() {
    let html;
    if (HOST === DP_HOST && location.pathname === DP_SPIN_PATH && document.documentElement) {
        html = document.documentElement.outerHTML;
    } else {
        const page = await robustFetch(`https://${DP_HOST}${DP_SPIN_PATH}`, {
            credentials: 'include',
            headers: {
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': `https://${DP_HOST}/`,
            },
            timeout: 15000,
        }, 0, 1);
        if (loginRedirected(page) || page.status === 401 || page.status === 403) return { auth: true };
        if (page.status >= 500) return { maintenance: true, status: page.status };
        if (!page.ok) return { error: `转盘页读取失败 (HTTP ${page.status})` };
        html = await page.text();
    }
    if (looksLikeLoginHtml(html)) return { auth: true };
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const token = dpParseCsrf(doc, html);
    const freeLeft = dpParseFreeLeft(doc, html);
    const resetMs = dpParseResetMs(doc);
    if (resetMs > 0) GM_setValue(DP_SPIN_NEXT_KEY, Date.now() + resetMs);
    return { token, freeLeft };
}
function dpPostSpin(token) {
    const boundary = `----WebKitFormBoundary${Math.random().toString(36).slice(2)}`;
    const body = [
        `--${boundary}`,
        'Content-Disposition: form-data; name="csrf_token"',
        '',
        token,
        `--${boundary}`,
        'Content-Disposition: form-data; name="mode"',
        '',
        'free',
        `--${boundary}--`,
        '',
    ].join('\r\n');
    return robustFetch(`https://${DP_HOST}${DP_SPIN_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': '*/*',
            'Content-Type': `multipart/form-data; boundary=${boundary}`,
            'Origin': `https://${DP_HOST}`,
            'Referer': `https://${DP_HOST}${DP_SPIN_PATH}`,
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: body,
        timeout: 15000,
    }, 0, 2);
}
async function dpSpinProbe() {
    // 页面倒计时到点即视为新的一天，清掉旧日期键；避免时区差异把新一天的免费次数挡住。
    const next = dpSpinNextTs();
    if (next && next <= Date.now()) {
        GM_deleteValue(DP_SPIN_LAST_DATE_KEY);
        GM_setValue(DP_SPIN_NEXT_KEY, 0);
    }
    if (dpSpinCooling()) return { status: 'skip', message: '每日转盘：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };

    let page;
    try { page = await dpReadSpinPage(); }
    catch (e) { return { status: 'failed', message: `转盘页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    const cached = GM_getValue(DP_SPIN_LAST_REWARD_KEY, '');
    if (page.freeLeft === 0) {
        markDayDone(DP_SPIN_LAST_DATE_KEY, DP_HOST, dpSpinWindowId());
        return { status: 'already', message: `每日转盘：今日免费次数已用完${cached ? `（${cached}）` : ''}` };
    }
    if (dpSpinDone()) {
        return { status: 'already', message: `每日转盘：今日已领${cached ? `（${cached}）` : ''}` };
    }
    let token = page.token;
    if (!token) return { status: 'failed', message: '未找到 csrf_token' };

    bumpRetryFail(DP_SPIN_ATTEMPT_KEY);
    log(`[DPSpin] POST https://${DP_HOST}${DP_SPIN_PATH} · mode=free（绝不提交 paid）`);
    try {
        let res = await dpPostSpin(token);
        if (res.status === 419 || res.status === 403) {
            const again = await dpReadSpinPage();
            if (!again.auth && again.token) {
                token = again.token;
                res = await dpPostSpin(token);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        const message = String((data && data.message) || '').trim();
        const reward = dpFormatReward(data);
        const already = /already|claimed|tomorrow|no\s+free|used|已领|已经/i.test(message);
        if (!res.ok && already) {
            markDayDone(DP_SPIN_LAST_DATE_KEY, DP_HOST, dpSpinWindowId());
            return { status: 'already', message: `每日转盘：${message || '今日已领'}` };
        }
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})${message ? `：${message}` : ''}` };
        if (data && (data.ok === true || data.win === true || data.free_left != null || data.segment != null)) {
            markDayDone(DP_SPIN_LAST_DATE_KEY, DP_HOST, dpSpinWindowId());
            GM_setValue(DP_SPIN_LAST_REWARD_KEY, reward || '已领取');
            bumpRetryFail(DP_SPIN_ATTEMPT_KEY);
            log(`[DPSpin] 回执 ${JSON.stringify(data)}`);
            return { status: 'claimed', message: `每日转盘：已领取 ${reward || '奖励'}` };
        }
        if (already) {
            markDayDone(DP_SPIN_LAST_DATE_KEY, DP_HOST, dpSpinWindowId());
            return { status: 'already', message: `每日转盘：${message || '今日已领'}` };
        }
        return { status: 'failed', message: `无法解析领取响应${message ? `：${message}` : ''}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
// 探针即领取：只 POST mode=free，不开 tab、不点任何 Spin 按钮
const claimOnDocspediaSpin = guardLogin(dpSpinProbe);

// ---- trackerpmr.com 每日转盘（/wheel.php，俄罗斯站，网站时区固定 UTC+4）----
// 真实请求（用户提供抓包）：multipart/form-data POST /wheel.php，字段 a=spin + wh_t=<token>，
//   header accept: application/json / x-requested-with: XMLHttpRequest / Origin / Referer。
//   token 与状态来自页面内嵌 <script type="application/json" id="wh-data">：
//     {"t":"688a...","state":{"ready":true,"regular":true,"extra":0,"next":0,"now":...,"spins":0},...}
//   回执：{"ok":1,"won":{"t":"again",...,"title":"Ещё одно вращение!"},
//     "state":{"ready":true,"regular":false,"extra":1,"next":<unix>,"now":<unix>,...}}
// 机制：每天 1 次常规免费转（regular），最多累积 3 次（extra）；转到 again（Ещё одно вращение）
//   会奖励一次额外机会，可立即点「Крутить ещё」再转。state.ready 是服务端权威可转标志。
// 幂等：用服务器下发的 state.next（UTC+4 次日午夜 unix 秒）作窗口，完全绕开用户本地 UTC+8 时差；
//   用户强调「第二次点击/开第二个窗口/刷新页面都不会导致第二次旋转」——服务端已保证，脚本再以日期键兜底。
const PMR_HOST = 'trackerpmr.com';
const PMR_SPIN_PATH = '/wheel.php';
const PMR_SPIN_COOLDOWN = 30 * MIN;
const PMR_MAX_SPINS = 4; // 1 常规 + 最多累积 3 次，硬上限防 again 无限循环

const pmrToday = () => getSiteToday(PMR_HOST);
// 幂等窗口：优先服务器 next（绝对时间戳，不受时区影响），否则回退站点本地日期
const pmrWindowId = () => {
    const next = Number(GM_getValue(PMR_WHEEL_NEXT_KEY, 0)) || 0;
    return next ? new Date(next).toISOString().slice(0, 16) : pmrToday();
};
const pmrSpinNext = () => Number(GM_getValue(PMR_WHEEL_NEXT_KEY, 0)) || 0;
const pmrSpinDone = () => dayDone(PMR_WHEEL_LAST_DATE_KEY, PMR_HOST, pmrWindowId());
const pmrSpinCooling = () => isCooling(PMR_WHEEL_ATTEMPT_KEY, PMR_SPIN_COOLDOWN);

// 解析 #wh-data JSON（页面内嵌），失败再退回 <input name="wh_t"> + 文本状态
function pmrParseWheel(html, doc) {
    let data = null;
    try {
        const el = doc && doc.getElementById('wh-data');
        if (el && el.textContent) data = JSON.parse(el.textContent);
    } catch (e) {}
    if (!data) {
        const m = String(html || '').match(/<script[^>]+id=["']wh-data["'][^>]*>([\s\S]*?)<\/script>/i);
        if (m) { try { data = JSON.parse(m[1]); } catch (e) {} }
    }
    if (!data) {
        const inp = doc && doc.querySelector('input[name="wh_t"]');
        if (inp && inp.value) data = { t: inp.value, state: {} };
    }
    if (!data || !data.t) return null;
    const st = data.state || {};
    return {
        token: String(data.t).trim(),
        ready: st.ready === true,
        regular: st.regular === true,
        extra: Number(st.extra) || 0,
        next: Number(st.next) || 0,
        now: Number(st.now) || 0,
        spins: Number(st.spins) || 0,
    };
}

// up 奖励（к рейтингу=上传流量）站点回执给的是字节数：5GB=5368709120=5*1024^3，
// 也可能直接给 GB 数字或只写在 title「5 ГБ к рейтингу」里 → 统一归一成 GB 数字
function pmrGbFromValue(v) {
    const n = Number(String(v || '').replace(/[\s\u00a0]/g, '')) || 0;
    if (!n) return 0;
    const GB = 1073741824;
    if (n >= GB && n % GB === 0) return n / GB;          // 整 GB 字节数（5368709120 → 5）
    if (n > 1048576) return Math.round(n / GB * 10) / 10; // 非整 GB 字节数
    return n;                                            // 已是 GB 数字
}
// 归一化已缓存的旧奖励文案：把「5368709120 GB 上传」这类字节数串修正为「5GB上传」，
// 并去掉中间态「额外旋转机会 + 」，让已领面板无需清缓存即显示正确。
function pmrNormRewardText(s) {
    let t = String(s || '');
    t = t.replace(/额外旋转机会\s*\+\s*/g, '');
    t = t.replace(/(\d[\d\s\u00a0]*)\s*GB\s*上传/gi, (_, d) => `${pmrGbFromValue(d)}GB上传`);
    return t;
}

// 格式化回执奖励：again 记为「额外机会」，其余按 won 字段拼奖励文案
function pmrFormatReward(won) {
    if (!won) return '';
    const t = String(won.t || '');
    if (t === 'again') return '额外旋转机会';
    const title = String(won.title || '').trim();
    if (t === 'jackpot') return '累积奖池';
    if (t === 'vip') return `${won.days || 7} 天 VIP`;
    if (t === 'up') {
        // title「5 ГБ к рейтингу」优先；否则 won.up 是字节数 → 走 pmrGbFromValue 转 GB
        const m = title.match(/(\d[\d\s\u00a0]*)\s*ГБ/i);
        const raw = m ? m[1] : (won.up || won.amount || won.value || 0);
        return `${pmrGbFromValue(raw)}GB上传`;
    }
    if (t === 'bonus') return `${won.bonus || won.amount || ''} BON`.replace(/\s+/g, ' ').trim();
    if (t === 'x2') return '倍数 ×2';
    if (t === 'free') return '3 天免费上传';
    if (t === 'invite') return '5 个邀请';
    if (t === 'item') return title || '随机物品';
    return title || '已领取';
}

async function pmrReadWheelPage() {
    let html;
    if (HOST === PMR_HOST && location.pathname === PMR_SPIN_PATH && document.documentElement) {
        html = document.documentElement.outerHTML;
    } else {
        const page = await robustFetch(`https://${PMR_HOST}${PMR_SPIN_PATH}`, {
            credentials: 'include',
            headers: { 'Accept': 'text/html,application/xhtml+xml', 'Referer': `https://${PMR_HOST}/` },
            timeout: 15000,
        }, 0, 1);
        if (loginRedirected(page) || page.status === 401 || page.status === 403) return { auth: true };
        if (page.status >= 500) return { maintenance: true, status: page.status };
        if (!page.ok) return { error: `转盘页读取失败 (HTTP ${page.status})` };
        html = await page.text();
    }
    if (looksLikeLoginHtml(html)) return { auth: true };
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const wheel = pmrParseWheel(html, doc);
    if (!wheel) return { error: '未找到转盘 token（#wh-data / wh_t）' };
    return wheel;
}

function pmrPostSpin(token) {
    const boundary = `----WebKitFormBoundary${Math.random().toString(36).slice(2)}`;
    const part = name => [`--${boundary}`, `Content-Disposition: form-data; name="${name}"`, '', ''].join('\r\n');
    const body = [
        part('a') + 'spin',
        part('wh_t') + token,
        `--${boundary}--`,
        '',
    ].join('\r\n');
    return robustFetch(`https://${PMR_HOST}${PMR_SPIN_PATH}`, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'Content-Type': `multipart/form-data; boundary=${boundary}`,
            'Origin': `https://${PMR_HOST}`,
            'Referer': `https://${PMR_HOST}${PMR_SPIN_PATH}`,
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: body,
        timeout: 15000,
    }, 0, 2);
}

async function pmrSpinProbe() {
    // 已知下次重置时间未到且无累积机会 → 无需重试（服务端已保证当天不会再给常规次数）
    const knownNext = pmrSpinNext();
    if (knownNext > Date.now() && pmrSpinDone()) {
        const cached = pmrNormRewardText(GM_getValue(PMR_WHEEL_LAST_REWARD_KEY, ''));
        return { status: 'already', message: `每日转盘：今日已领${cached ? `（${cached}）` : ''} · 下次：${fmtClock(knownNext)}（网站时间 UTC+4，期间无需重试）` };
    }
    if (pmrSpinCooling()) return { status: 'skip', message: '每日转盘：刚尝试过，暂不重试' };

    let page;
    try { page = await pmrReadWheelPage(); }
    catch (e) { return { status: 'failed', message: `转盘页读取异常：${e.message || e}` }; }
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };

    // 服务端明确不可转（ready=false）→ 今日已领完（含累积机会）
    if (!page.ready) {
        if (page.next > Date.now()) GM_setValue(PMR_WHEEL_NEXT_KEY, page.next * 1000);
        markDayDone(PMR_WHEEL_LAST_DATE_KEY, PMR_HOST, pmrWindowId());
        const cached = pmrNormRewardText(GM_getValue(PMR_WHEEL_LAST_REWARD_KEY, ''));
        return { status: 'already', message: `每日转盘：今日机会已用完${cached ? `（${cached}）` : ''}${page.next > Date.now() ? ` · 下次：${fmtClock(page.next * 1000)}` : ''}` };
    }

    bumpRetryFail(PMR_WHEEL_ATTEMPT_KEY);
    let token = page.token;
    const rewards = [];
    let lastState = null;
    let won = 0;
    for (let i = 0; i < PMR_MAX_SPINS; i++) {
        log(`[PMRWheel] POST ${PMR_SPIN_PATH} · a=spin（第 ${i + 1} 次，wh_t=${token.slice(0, 8)}...）`);
        let res;
        try { res = await pmrPostSpin(token); }
        catch (e) { return { status: 'failed', message: `领取异常：${e.message || e}` }; }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        let data = null;
        try { const t = (await res.text()).trim(); if (t) data = JSON.parse(t); } catch (e) {}
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        if (!data || data.ok !== 1) {
            // 服务端返回「今日已领/无可转机会」类文案 → 记为已领
            const msg = String((data && (data.message || data.text)) || '').trim();
            if (/already|used|tomorrow|завтра|нет|已领|机会/i.test(msg)) {
                markDayDone(PMR_WHEEL_LAST_DATE_KEY, PMR_HOST, pmrWindowId());
                return { status: 'already', message: `每日转盘：${msg || '今日已领'}` };
            }
            return { status: 'failed', message: `无法解析领取响应${msg ? `：${msg}` : ''}` };
        }
        won++;
        const w = data.won || {};
        const rw = pmrFormatReward(w);
        if (rw) rewards.push(rw);
        lastState = data.state || null;
        log(`[PMRWheel] 回执 won.t=${w.t || '?'} · ${rw}${lastState ? ` · state.ready=${lastState.ready} extra=${lastState.extra}` : ''}`);
        // again = 仍有机会，继续转；否则停止
        const isAgain = w.t === 'again' || /Ещё одно вращение/i.test(String(w.title || ''));
        const stillReady = lastState ? lastState.ready !== false : isAgain;
        if (!isAgain || !stillReady) break;
    }
    if (!won) return { status: 'failed', message: '转盘未返回有效结果' };

    // 记录服务器下次重置时刻（UTC+4 绝对时间戳）
    if (lastState && Number(lastState.next) > Date.now() / 1000) {
        GM_setValue(PMR_WHEEL_NEXT_KEY, Number(lastState.next) * 1000);
    }
    markDayDone(PMR_WHEEL_LAST_DATE_KEY, PMR_HOST, pmrWindowId());
    bumpRetryFail(PMR_WHEEL_ATTEMPT_KEY);
    // again（额外机会）只是中间态，真正入账的是后续实奖；有实奖时不再把「额外旋转机会」拼进最终文案
    const realRewards = rewards.filter(v => v !== '额外旋转机会');
    const finalRewards = realRewards.length ? realRewards : rewards;
    const rewardText = finalRewards.filter((v, i, a) => a.indexOf(v) === i).join(' + ') || '已领取';
    GM_setValue(PMR_WHEEL_LAST_REWARD_KEY, rewardText);
    return { status: 'claimed', message: `每日转盘：已领取 ${rewardText}${won > 1 ? `（共转 ${won} 次）` : ''}` };
}
// 探针即领取：不开 tab、不点任何 Spin 按钮（避免「第二次点击/第二个窗口」重复旋转）
const claimOnPmrWheel = guardLogin(pmrSpinProbe);

// ---- UNIT3D 每日转盘（nordicbytes.org / peergarden.org）：Livewire 浮窗组件 ----
// 两站界面与抓包完全一致：Livewire 3 所有交互都走 POST /livewire/update，
// 必须带 _token(CSRF)、wire:snapshot + checksum、x-livewire、x-socket-id 和登录 Cookie，
// 所以不存在可以固定重放的 /api/.../claim。抓到的是 footer-statistics 的 30s 轮询
// （calls 为空），不是转盘组件，无法从这里直接拿到转盘方法名。
// 领取策略：优先在页面内用 Livewire 自己的 $wire 对象调用 wire:click 对应的方法
// （不需要按钮可见、不需要先展开弹窗），失败再回退 DOM 点击角标/Spin 按钮。
// 冷却按站点隔离；旧版 nordicbytes 单站键会自动迁移。
// 选择器用多重回退，不依赖单一 class，以适配站点主题改动。
// 冷却按站点隔离：两站都是每天 1 次 Daily visit 转盘，不能互相占用
const UNIT3D_SPIN_NEXT_KEY = host => `pt_unit3d_spin_next_v1_${host}`;
const UNIT3D_SPIN_REWARD_KEY = host => `pt_unit3d_spin_reward_v1_${host}`;
// 2026-12-12：奖励文字跨日留存，必须记下领取当天，才能把「今日已领」和昨天的旧奖励区分开。
const UNIT3D_SPIN_DATE_KEY = host => `pt_unit3d_spin_date_v1_${host}`;
function unit3dSpinNext(host) {
    let next = GM_getValue(UNIT3D_SPIN_NEXT_KEY(host), 0);
    if (!next && host === 'nordicbytes.org') next = GM_getValue(NORDIC_SPIN_NEXT_KEY, 0); // 迁移旧键
    // 旧版本写入的是「领完后 24h」，会把当天追加的次数也一起挡掉；降级为短复查。
    if (next && next - Date.now() > UNIT3D_SPIN_IDLE) next = Date.now() + UNIT3D_SPIN_RECHECK;
    return next;
}
function unit3dSpinReward(host) {
    const reward = GM_getValue(UNIT3D_SPIN_REWARD_KEY(host), '');
    if (reward) return reward;
    // 兼容旧版 nordicbytes 单站键：旧键没有日期信息，只有当天确实领到过（日期键匹配）
    // 才允许回退，避免昨天的「1 vouch」在重置今日后仍被面板当成上次奖励显示。
    if (host === 'nordicbytes.org' && GM_getValue(UNIT3D_SPIN_DATE_KEY(host), '') === getSiteToday(host))
        return GM_getValue(NORDIC_SPIN_LAST_REWARD_KEY, '');
    return '';
}
function unit3dSpinCooldownMsg(host, next) {
    return `每日转盘：${unit3dSpinReward(host) || '已领取'}（今日已领，${remainMin(next)} 分钟后复查追加次数）`;
}
function unit3dSpinDone(host, reward, delay = UNIT3D_SPIN_RECHECK) {
    const next = Date.now() + delay;
    GM_setValue(UNIT3D_SPIN_NEXT_KEY(host), next);
    if (reward) {
        GM_setValue(UNIT3D_SPIN_REWARD_KEY(host), reward);
        GM_setValue(UNIT3D_SPIN_DATE_KEY(host), getSiteToday(host));
        unit3dSpinSeen(host); // 今日真实领到 = 转盘活动仍在
    }
    if (host === 'nordicbytes.org') { // 旧键同步，避免老版本脚本重复领取
        GM_setValue(NORDIC_SPIN_NEXT_KEY, next);
        if (reward) GM_setValue(NORDIC_SPIN_LAST_REWARD_KEY, reward);
    }
}
// 只有「今天真的领到过」才允许把无按钮/无角标判成今日次数用完；跨日旧奖励不能误判。
const unit3dClaimedToday = host => !!unit3dSpinReward(host)
    && GM_getValue(UNIT3D_SPIN_DATE_KEY(host), '') === getSiteToday(host);
// API 明确回执「今日转盘次数已用完」：既是活动仍存在的证据，也是今日已领凭证。
// 必须同时写日期键，否则 claimOnUnit3dSpin 找不到 Spin 按钮时会把它当成「未探测到」累计 miss，
// 面板显示「检测到可领取」并反复开 tab 空转直到超时。
function unit3dSpinUsedUp(host) {
    unit3dSpinDone(host, '', UNIT3D_SPIN_IDLE);
    if (!unit3dSpinReward(host)) GM_setValue(UNIT3D_SPIN_REWARD_KEY(host), '已领取');
    GM_setValue(UNIT3D_SPIN_DATE_KEY(host), getSiteToday(host));
    unit3dSpinSeen(host);
}

// ---- 转盘活动智能探测（2026-12-23）----
// nordicbytes.org / peergarden.org 的转盘是阶段性活动，开启时每天 1-3 次机会；
// 活动结束后站点不再弹出浮窗/按钮，旧逻辑把「未定位到 Spin 按钮」一律判 available，
// 面板长期显示「检测到可领取」。
// 策略：区分「真实观测到活动」（API 有效回执 / 按钮 / 角标 / $wire action /
// 明确次数用完提示 / 今日已领）与「完整探测但完全没有活动痕迹」。
// 按站点日期去重累计连续未观测天数；连续 ≥3 天一次都没弹出 → 判定阶段性活动结束，
// 状态降为 notopen 且 UI 显示「活动未开放」，不再频繁开 tab；同时保留低频监测，
// 以后一旦又探测到转盘立即恢复显示并清零计数。
const UNIT3D_SPIN_SEEN_KEY     = host => `pt_unit3d_spin_seen_v1_${host}`;
const UNIT3D_SPIN_MISSED_KEY   = host => `pt_unit3d_spin_missed_v1_${host}`;
const UNIT3D_SPIN_RETIRED_KEY  = host => `pt_unit3d_spin_retired_v1_${host}`;
const UNIT3D_SPIN_CHECKED_KEY  = host => `pt_unit3d_spin_retired_check_v1_${host}`;
const UNIT3D_SPIN_MISS_DAYS    = 3;         // 连续 3 个站点日无活动证据 → 阶段性结束
const UNIT3D_SPIN_RETIRED_TICK = 12 * HOUR; // 结束后仍每 12h 低频复核，支持活动恢复

function unit3dDayDiff(a, b) {
    const t = s => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
        return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000 : NaN;
    };
    const x = t(a), y = t(b);
    return Number.isFinite(x) && Number.isFinite(y) ? y - x : NaN;
}
function unit3dSpinMissedDates(host) {
    try {
        const v = JSON.parse(GM_getValue(UNIT3D_SPIN_MISSED_KEY(host), '[]'));
        return Array.isArray(v) ? v.filter(x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x)) : [];
    } catch (e) { return []; }
}
// 观测到真实活动证据：刷新最近发现日、清零连续未弹出计数、解除活动结束标记
function unit3dSpinSeen(host, date = getSiteToday(host)) {
    GM_setValue(UNIT3D_SPIN_SEEN_KEY(host), date);
    GM_setValue(UNIT3D_SPIN_MISSED_KEY(host), '[]');
    GM_setValue(UNIT3D_SPIN_RETIRED_KEY(host), false);
    GM_deleteValue(UNIT3D_SPIN_CHECKED_KEY(host));
}
// 完整探测后完全没有活动痕迹：按站点日期去重记录，连续 3 天判阶段性结束
function unit3dSpinMiss(host, date = getSiteToday(host)) {
    const days = unit3dSpinMissedDates(host).filter(d => d !== date);
    days.push(date);
    days.sort();
    const kept = days.slice(-10);
    GM_setValue(UNIT3D_SPIN_MISSED_KEY(host), JSON.stringify(kept));
    let streak = 0;
    for (let i = kept.length - 1; i >= 0; i--) {
        if (i > 0 && unit3dDayDiff(kept[i - 1], kept[i]) !== 1) break;
        streak++;
    }
    const retired = streak >= UNIT3D_SPIN_MISS_DAYS;
    if (retired) {
        GM_setValue(UNIT3D_SPIN_RETIRED_KEY(host), true);
        GM_setValue(UNIT3D_SPIN_CHECKED_KEY(host), Date.now()); // 从判定那一刻起 12h 后再低频复核
    }
    return { streak, retired, lastSeen: GM_getValue(UNIT3D_SPIN_SEEN_KEY(host), '') };
}
function unit3dSpinIsRetired(host) {
    return GM_getValue(UNIT3D_SPIN_RETIRED_KEY(host), false) === true;
}
function unit3dSpinRetiredInfo(host) {
    return {
        retired: unit3dSpinIsRetired(host),
        days: unit3dSpinMissedDates(host).length,
        lastSeen: GM_getValue(UNIT3D_SPIN_SEEN_KEY(host), ''),
    };
}
const unit3dSpinRetiredMsg = host => {
    const info = unit3dSpinRetiredInfo(host);
    return `每日转盘：活动未开放（连续 ${info.days} 天未探测到转盘，持续低频监测）`;
};

// Peergarden / NordicBytes 切到中文 UI 后：按钮「转动转盘」、角标「幸运转盘 1次」
const NORDIC_SPIN_RE = /(?:转盘|抽奖)|\bspin(?:ning)?\b/i;
const NORDIC_BTN_TEXT_RE = /转动|抽奖|幸运转盘|spin\s*(?:the\s*)?wheel|^spin$|\broll\b/i;
const NORDIC_DONE_RE = /(?:no spins? (?:left|remaining|available)|no more spins|0\s*spins?\b|come back tomorrow|already spun|next spin|used (?:your|the) (?:free )?spin)|(?:没有|无)(?:剩余)?(?:转盘|抽奖)(?:机会|次数)?|(?:转盘|抽奖).{0,8}(?:已用完|已领完|已结束|无机会)|剩余\s*0\s*次/i;
// 2026-12-12：API 回执可能是非 JSON 的 HTML / 只有 message、left=0 而没有 picks，
// 旧代码一并 return null 回退 Livewire，页面又没有 Spin 按钮 → 误报「组件未就绪」。
const UNIT3D_NO_SPINS_RE = /(?:no\s+spins?(?:\s+(?:left|remaining|available))?|no\s+more\s+spins|come\s+back\s+tomorrow|already\s+spun|next\s+spin|0\s*spins?\b|\b0\s*left\b|have\s+enough\s+spins|(?:没有|无)(?:剩余)?(?:转盘|抽奖|次数)(?:机会|次数)?|目前没有转盘次数|没有剩余次数|无剩余次数|次数不足|(?:转盘|抽奖).{0,8}(?:已用完|已领完|已结束|无机会)|剩余\s*0\s*次|"left"\s*:\s*0)/i;
const NORDIC_REWARD_RE = /(?:you (?:just )?(?:won|received|earned|got)|won|received|earned|你(?:刚刚)?(?:赢得|获得|得到)|恭喜(?:获得)?|奖励[：:]?)[!！:\s]*([^\n.!]{2,60})/i;

// 在 DOM 里找可点击的 Spin 按钮：优先弹窗内按钮文本，其次角标，最后任何含 spin 的可点击元素
function findNordicSpinTargets() {
    const buttons = [...document.querySelectorAll('button, a, [role="button"], [wire\\:click]')]
        .filter(el => el && !el.disabled && el.offsetParent !== null);
    const textOf = el => (el.innerText || el.textContent || '').trim();
    const clickable = buttons.filter(el => {
        const t = textOf(el);
        const wc = el.getAttribute && el.getAttribute('wire:click');
        return (t && NORDIC_BTN_TEXT_RE.test(t)) || (wc && /spin|wheel|roll/i.test(wc));
    });
    // 弹窗内、文本明确的按钮优先
    const inModal = el => {
        let p = el;
        for (let i = 0; i < 6 && p; i++, p = p.parentElement) {
            if (/modal|dialog|wheel|spin/i.test(p.className || '') || p.getAttribute?.('role') === 'dialog') return true;
        }
        return false;
    };
    const primary = clickable.find(el => inModal(el) && NORDIC_BTN_TEXT_RE.test(textOf(el)))
                 || clickable.find(el => NORDIC_BTN_TEXT_RE.test(textOf(el)))
                 || clickable[0] || null;
    // 角标：右上角 "Spinning wheel / 1 spin"
    const badge = buttons.find(el => NORDIC_SPIN_RE.test(textOf(el)) && /\d+\s*(?:次|spin)/i.test(textOf(el)))
               || buttons.find(el => /spinning wheel|幸运转盘/i.test(textOf(el))) || null;
    return { primary, badge, any: clickable };
}

// Livewire 把组件状态放在 wire:snapshot 里；$wire 是 Livewire/Alpine 暴露的 JS 代理，
// 通过它调用方法等同于点 wire:click，但不受按钮可见性/弹窗是否展开影响。
function nordicWireComponent(el) {
    let p = el;
    for (let i = 0; i < 8 && p; i++, p = p.parentElement) {
        if (p.hasAttribute && p.hasAttribute('wire:snapshot')) return p;
    }
    return null;
}
function nordicWireOf(root) {
    if (!root) return null;
    try { if (root.__x && root.__x.$wire) return root.__x.$wire; } catch (e) {}
    try {
        const data = window.Alpine && window.Alpine.$data && window.Alpine.$data(root);
        if (data && data.$wire) return data.$wire;
    } catch (e) {}
    return null;
}
function findNordicWireAction() {
    const nodes = [...document.querySelectorAll('[wire\\:click]')];
    for (const el of nodes) {
        const attr = el.getAttribute('wire:click') || '';
        const m = attr.match(/^\s*\$?([A-Za-z_$][\w$]*)/);
        if (!m) continue;
        const method = m[1];
        if (!/spin|wheel|roll|daily|visit|转盘|转动|抽奖/i.test(method + ' ' + attr)) continue;
        const root = nordicWireComponent(el);
        const wire = nordicWireOf(root);
        if (wire && typeof wire[method] === 'function') return { root, wire, method, el };
    }
    // 兜底：有些主题把 Spin 方法写在隐藏组件里，wire:click 可能不在 DOM 上
    for (const root of document.querySelectorAll('[wire\\:snapshot]')) {
        const wire = nordicWireOf(root);
        if (!wire) continue;
        for (const method of ['spin', 'spinWheel', 'roll', 'dailySpin', 'spinDaily']) {
            if (typeof wire[method] === 'function') return { root, wire, method, el: null };
        }
    }
    return null;
}

function nordicSpinResultText() {
    // 转盘结果可能出现在 modal / dialog / swal 里；优先这些容器，否则退回整页可见文本
    const parts = [...document.querySelectorAll('[role="dialog"], .modal, .swal2-popup')]
        .map(el => (el.innerText || '').trim()).filter(Boolean);
    return parts.join('\n') || (document.body && document.body.innerText) || '';
}

// ---- 转盘 API 直领（nordicbytes.org / peergarden.org，一天可多次）----
// 用户 2026-12-05 抓包确认：转盘不是每天 1 次，而是多次（连续 2–3 次，left 逐次递减）。
// 协议：GET / 取 <meta name="csrf-token"> → POST /games/wheel/spin
//   body {"count":1}，header x-csrf-token / accept: application/json / content-type: application/json
// 回执：{ left, copy:{...}, sources:{rows}, picks:[{title,amount,short,...}], totals:[{total,n}] }
// 判成功依据是 picks 数组 + left 数值，不看 HTTP 200；循环 POST 直到 left=0。
// API 不可用时（结构变化/非 JSON）返回 null，回退到下面的 Livewire $wire / DOM 点击流程。
const UNIT3D_WHEEL_PATH = '/games/wheel/spin';
const UNIT3D_WHEEL_MAX = 20;          // 防御性上限，避免异常响应导致无限循环
const UNIT3D_WHEEL_GAP = 400;         // 每次之间的短间隔，避免触发风控
// 站点当天会追加转盘次数（连续签到奖励 / 成就奖励），不能用「领完后锁 24h」。
// 领到后只做短间隔复查；服务端明确说没次数时拉长到 2h，避免无意义 POST。
const UNIT3D_SPIN_RECHECK = 15 * MIN;
const UNIT3D_SPIN_IDLE = 2 * HOUR;

function unit3dWheelCn(text) {
    let s = String(text || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    s = s.replace(/\b(\d[\d,.]*)\s*h\b/i, '$1 小时')
        .replace(/小时\s+/g, '小时')
        .replace(/personal freeleech/i, '个人免费种')
        .replace(/freeleech tokens?/i, '免费种令牌')
        .replace(/bonus points?/i, '奖励积分')
        .replace(/upload credit/i, '上传量')
        .replace(/\bupload\b/i, '上传量')
        .replace(/invites?|invitations?/i, '邀请')
        .replace(/vouching tokens?/i, '担保令牌')
        .replace(/gold coins?/i, '金币');
    return s;
}

async function unit3dWheelReadToken(host) {
    const res = await robustFetch(`https://${host}/`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${host}/`,
        },
        // 2026-12-23：缩短等待，避免 claim tab 累计耗时撞上 SEQUENTIAL_TIMEOUT(40s) 报超时
        timeout: 8000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `首页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const meta = doc.querySelector('meta[name="csrf-token"]');
    const input = doc.querySelector('input[name="_token"]');
    const token = String((meta && meta.getAttribute('content'))
        || (input && input.getAttribute('value')) || '').trim();
    if (!token) return { error: '页面未找到 CSRF Token' };
    return { token };
}

async function unit3dWheelPost(host, token) {
    return robustFetch(`https://${host}${UNIT3D_WHEEL_PATH}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token,
            'Origin': `https://${host}`,
            'Referer': `https://${host}/`,
        },
        data: JSON.stringify({ count: 1 }),
        timeout: 8000,
    }, 0, 0);
}

// API 直领判 null（回退页面流程）时打日志：peergarden 12-23 连续「未定位到 Spin 按钮」，
// 但 API 为什么返回 null 无从判断。留下状态码与回执摘要，下次实跑即可定位站点差异。
function unit3dWheelApiNull(host, reason, detail) {
    log(`[UNIT3D:${host}] API 直领不可用（${reason}${detail ? `：${detail}` : ''}），回退页面流程`);
    return null;
}

// 返回 null 表示「API 路径不可用，请回退旧流程」；其余情况均给出明确状态。
async function unit3dWheelApiClaimInner(host) {
    // 今日已领完（24h 键）就不再请求；部分领取失败时不会写这个键，下次可自愈续领。
    const next = unit3dSpinNext(host);
    if (next > Date.now()) {
        return { status: 'already', message: unit3dSpinCooldownMsg(host, next) };
    }
    let read;
    try { read = await unit3dWheelReadToken(host); }
    catch (e) { return unit3dWheelApiNull(host, '读取 CSRF Token 异常', e.message || e); }
    if (read.auth) return authResult('会话已过期，需要重新登录');
    if (read.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${read.status})` };
    if (read.error) return unit3dWheelApiNull(host, read.error);
    let token = read.token;

    const acc = new Map();        // 奖励 → 次数（跨多次 POST 合并）
    let spins = 0;
    let retried = false;
    for (let i = 0; i < UNIT3D_WHEEL_MAX; i++) {
        let res;
        try { res = await unit3dWheelPost(host, token); }
        catch (e) { return unit3dWheelApiNull(host, 'POST 转盘异常', e.message || e); }
        if (res.status === 419 || res.status === 403) {
            if (retried) return unit3dWheelApiNull(host, '换 token 重试后仍被拒', `HTTP ${res.status}`);
            retried = true;
            const fresh = await unit3dWheelReadToken(host);
            if (fresh.auth) return authResult('会话已过期，需要重新登录');
            if (fresh.error || !fresh.token) return unit3dWheelApiNull(host, fresh.error || '重读 CSRF Token 失败');
            token = fresh.token;
            i--;                    // 用新 token 重试同一次
            continue;
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) {
            return authResult('会话已过期，需要重新登录');
        }
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) {
            let body = '';
            try { body = await res.text(); } catch (e) {}
            if (UNIT3D_NO_SPINS_RE.test(body) || /already|没有|已用完/i.test(body)) {
                if (spins > 0) break;               // 前面已领到，正常收尾
                unit3dSpinUsedUp(host);
                return { status: 'already', message: '今日转盘已用完' };
            }
            return unit3dWheelApiNull(host, 'POST 失败且回执无「用完」提示', `HTTP ${res.status}，body=${body.slice(0, 120)}`);
        }
        let raw = '';
        try { raw = await res.text(); } catch (e) {}
        let json = null;
        try { json = JSON.parse(raw); }
        catch (e) {
            // 次数用完时站点可能回 HTML 提示而不是 JSON；不能盲目回退到 Livewire。
            if (UNIT3D_NO_SPINS_RE.test(raw)) {
                unit3dSpinUsedUp(host);
                return { status: 'already', message: '今日转盘已用完' };
            }
            return unit3dWheelApiNull(host, '回执不是 JSON 且无「用完」提示', `HTTP ${res.status}，body=${raw.slice(0, 120)}`);
        }
        if (!json || !Array.isArray(json.picks) || !Number.isFinite(Number(json.left))) {
            const msg = json && (json.message || (json.copy && json.copy.ready)) || '';
            if ((json && Number(json.left) === 0) || UNIT3D_NO_SPINS_RE.test(String(msg))) {
                unit3dSpinUsedUp(host);
                return { status: 'already', message: '今日转盘已用完' };
            }
            return unit3dWheelApiNull(host, '回执 JSON 结构不识别', `HTTP ${res.status}，body=${raw.slice(0, 120)}`);
        }
        const left = Number(json.left);

        if (json.picks.length > 0) {
            spins++;
            const totals = Array.isArray(json.totals) && json.totals.length
                ? json.totals
                : json.picks.map(p => ({ total: p.title, n: 1 }));
            for (const t of totals) {
                const r = unit3dWheelCn(t.total);
                if (r) acc.set(r, (acc.get(r) || 0) + (Number(t.n) || 1));
            }
        }
        if (left <= 0) break;
        if (i < UNIT3D_WHEEL_MAX - 1) await sleep(UNIT3D_WHEEL_GAP);
    }
    if (!spins) {
        unit3dSpinUsedUp(host);
        return { status: 'already', message: '今日转盘已用完' };
    }
    const summary = [...acc.entries()]
        .map(([reward, n]) => (n > 1 ? `${reward} ×${n}` : reward))
        .join(' · ') || `已领取 ${spins} 次`;
    unit3dSpinDone(host, summary);
    return { status: 'claimed', message: `每日转盘：${summary}（共 ${spins} 次）` };
}
// 只要 API 明确给出「已领/已用完」回执，就证明转盘组件仍在（区别于活动取消）。
async function unit3dWheelApiClaim(host) {
    const r = await unit3dWheelApiClaimInner(host);
    if (r && (r.status === 'claimed' || r.status === 'already')) unit3dSpinSeen(host);
    return r;
}

// 探针阶段用 fetch 拿首页 HTML：转盘是浮窗组件、由 JS 注入，HTML 里未必有线索。
// 因此只把「明确未登录」判成 auth，其余一律返回 available 交给开 tab 的领取流程，避免误判 inactive。
async function unit3dSpinProbe(url, host) {
    // 2026-12-23：连续 3 天未探测到转盘 → 阶段性活动结束，不再判 available / 开 tab，
    // 但每 12h 低频复核一次；一旦 API 又能领或页面再次出现转盘组件，立即恢复。
    if (unit3dSpinIsRetired(host)) {
        const checkedKey = UNIT3D_SPIN_CHECKED_KEY(host);
        if (Date.now() - GM_getValue(checkedKey, 0) < UNIT3D_SPIN_RETIRED_TICK) {
            return { status: 'notopen', message: unit3dSpinRetiredMsg(host) };
        }
        GM_setValue(checkedKey, Date.now());
        const api = await unit3dWheelApiClaim(host);
        if (api && (api.status === 'claimed' || api.status === 'already')) return api; // 包装器已 seen
        try {
            const res = await robustFetch(url, { timeout: 8000, fastRetry: true });
            if (res.ok) {
                const html = await res.text();
                if (!looksLikeLoginHtml(html) && /__wh-fab|spinning wheel|幸运转盘|转动转盘|wire:click="?[a-z]*(?:spin|wheel)/i.test(html)) {
                    unit3dSpinSeen(host);
                    return { status: 'available', message: '每日转盘活动已恢复，待领取' };
                }
            }
        } catch (e) {}
        unit3dSpinMiss(host);
        return { status: 'notopen', message: unit3dSpinRetiredMsg(host) };
    }
    // 本地冷却：今日已领就不再开 tab，避免重复点击转盘
    const next = unit3dSpinNext(host);
    if (next > Date.now()) {
        return { status: 'already', message: unit3dSpinCooldownMsg(host, next) };
    }
    if (unit3dClaimedToday(host)) unit3dSpinSeen(host); // 今日已领 = 活动确在，避免冷却键丢失后空转
    // 2026-12-05：转盘每天可多次，优先 API 直领直到 left=0；不可用再走开 tab 的 Livewire 流程。
    const api = await unit3dWheelApiClaim(host);
    if (api) return api;
    try {
        const res = await robustFetch(url, { timeout: 8000, fastRetry: true });
        if (loginRedirected(res)) return authResult('会话已过期，需要重新登录');
        if (res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (!res.ok) return { status: 'failed', message: `GET / → HTTP ${res.status}` };
        const html = await res.text();
        if (looksLikeLoginHtml(html)) return authResult('会话已过期，需要重新登录');
        // 转盘是浮窗、需开 tab 操作。返回 available 让它只进阶段 2b 领取一次，
        // 真正的「有/无活动」由 claimOnUnit3dSpin 在页面里判定。
        return { status: 'available', message: '每日转盘待领取（需开 tab）' };
    } catch (e) {
        // 探测失败也尝试开 tab 领取一次，避免漏领
        return { status: 'available', message: '每日转盘待领取（探测异常，尝试开 tab）' };
    }
}
const nordicBytesProbe = () => unit3dSpinProbe('https://nordicbytes.org/', 'nordicbytes.org');
const peerGardenProbe  = () => unit3dSpinProbe('https://peergarden.org/', 'peergarden.org');

// 多机会 SPIN 专属自动扫描（2026-12-11）：nordicbytes/peergarden 每天 1-3 次转盘不定，
// 与「1 次机会领到即停」的站点不同，需要定时复查把当天追加次数领完。
// 复查间隔由面板配置（默认 3 小时，可填 1-24）；冷却（unit3dSpinNext）由领取成功/用完各自设置，
// 本定时器只负责「到点复查一次」。
function checkMultiSpin(host) {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    // 转盘已阶段性结束时，不再按 3h 高频开 tab 复查；由探针每 12h 低频监测恢复即可。
    if (unit3dSpinIsRetired(host)) return;
    // 独立于 15 分钟复查冷却的间隔：按面板配置的小时数复查当天追加次数。
    // 用独立时间戳键，避免领完后的 RECHECK(15min)/IDLE(2h) 把复查间隔打乱。
    const lastKey = LAST_MULTISPIN_SCAN_PREFIX + host;
    if (Date.now() - GM_getValue(lastKey, 0) < getMultiSpinIntervalMs()) return;
    GM_setValue(lastKey, Date.now());
    spawnClaimTab(buildClaimUrl(host));
}

const nordicElText = el => ((el && (el.innerText || el.textContent)) || '').trim();
// 从结果文本里提取奖励：先用 "won/received X" 句式，再退回奖品名/数字
function nordicRewardFromText(text) {
    const m = (text || '').match(NORDIC_REWARD_RE);
    if (m && m[1]) return m[1].trim();
    // 兜底：奖品形如 "10 GiB Upload credit" / "5,000 Bonus points" / "50 Gold coins"
    const p = (text || '').match(/(\d[\d,.]*\s*(?:GiB|GB|积分|金币|上传额度|免费令牌|邀请名额?|担保令牌|个人免费|Bonus points?|Freeleech tokens?|Invitations?|Gold coins?|Vouching tokens?|h\b|upload credit)[^\n,.!]{0,24})/i);
    return p ? p[1].trim() : '';
}

function finishUnit3dClaim(host, text, beforeText, via) {
    const captured = text && text !== beforeText;
    const reward = captured ? nordicRewardFromText(text) : '';
    unit3dSpinSeen(host); // 成功发起转盘动作 = 活动存在
    unit3dSpinDone(host, reward);
    if (!captured) {
        log(`[UNIT3D:${host}] ${via} 已触发但未捕获结果文本（前=${beforeText.slice(0, 80)} 后=${(text || '').slice(0, 80)}）`);
        return { status: 'claimed', message: '已点击 Spin（未捕获结果文案，请手动确认）' };
    }
    return { status: 'claimed', message: `每日转盘：${reward || '已领取'}` };
}

// 开 tab 后执行：优先走 Livewire $wire 调用，失败再点击 Spin 按钮（buildClaimUrl 已开在首页）
const claimOnUnit3dSpin = guardLogin(async () => {
    const host = location.hostname.replace(/^www\./, '');
    // 先走 API 直领（一天多次）；API 不可用再用页面内 Livewire $wire / DOM 点击兜底。
    const api = await unit3dWheelApiClaim(host);
    if (api) return api;
    // 等 Livewire  spin 按钮真正就绪（wire:snapshot 存在不代表按钮已渲染：弹窗/组件可能还在加载）。
    // 若页面已明确显示"今日已用完"，无需再等按钮，直接进入下方 NORDIC_DONE_RE 判定。
    await waitFor(() => findNordicSpinTargets().any.length > 0
        || NORDIC_DONE_RE.test(nordicSpinResultText())
        || !!findNordicWireAction(), 8000);

    const beforeText = nordicSpinResultText();
    if (NORDIC_DONE_RE.test(beforeText)) {
        // 明确的「无剩余次数」文案既是活动存在的证据，也是今日已领凭证
        unit3dSpinUsedUp(host);
        return { status: 'already', message: '今日转盘已用完' };
    }

    const waitResult = (extra, timeout) => waitFor(() => {
        const all = `${extra || ''}\n${nordicSpinResultText()}`;
        if (extra && (NORDIC_REWARD_RE.test(extra) || NORDIC_DONE_RE.test(extra))) return extra;
        const t = nordicSpinResultText();
        if (t && t !== beforeText && (NORDIC_REWARD_RE.test(all) || NORDIC_DONE_RE.test(all))) return t;
        return null;
    }, timeout, 300);

    // A. 页面内 Livewire 直调：不需要 Spin 按钮可见，也不需要弹窗先展开
    const action = findNordicWireAction();
    if (action) {
        log(`[UNIT3D:${host}] 找到 Livewire action=${action.method}`);
        let returned = null, ok = false;
        try {
            returned = await Promise.resolve(action.wire[action.method]());
            ok = true;
        } catch (e) {
            log(`[UNIT3D:${host}] $wire.${action.method} 调用失败，回退 DOM 点击：${e.message || e}`);
        }
        if (ok) {
            const extra = typeof returned === 'string' ? returned : (returned ? JSON.stringify(returned) : '');
            const got = await waitResult(extra, 10000);
            return finishUnit3dClaim(host, got || extra || nordicSpinResultText(), beforeText, '$wire');
        }
    }

    // B. 回退 DOM 点击
    const spinTextBtn = () => {
        const { any } = findNordicSpinTargets();
        return any.find(el => NORDIC_BTN_TEXT_RE.test(nordicElText(el))) || null;
    };
    let btn = spinTextBtn();
    if (!btn) {
        // 弹窗可能还没开：先点右上角角标 "Spinning wheel / 1 spin"
        const { badge } = findNordicSpinTargets();
        if (badge) {
            try { badge.click(); } catch (e) {}
            await sleep(600);
            btn = spinTextBtn();
        }
    }
    if (!btn) {
        // 2026-12-12：次数为 0 时站点直接不渲染转盘按钮/角标（PDF 抓取：__wh-fab 的 x-show="left > 0"）。
        // 先认明确的「0 spins / no spins left」提示；今天确实领过且 12s 内没有按钮和次数角标，
        // 也按「今日次数用完」收尾，不再让面板停在误导性的「检测到可领取」。
        const pageText = `${nordicSpinResultText()}\n${(document.body && document.body.innerText) || ''}`;
        const zeroCounter = [...document.querySelectorAll('[wire\\:click],[role="button"],button,a,[x-text]')]
            .some(el => /\b0\s*(?:次|spins?|left)\b/i.test(nordicElText(el))
                || /\b0\s*(?:次|spins?|left)\b/i.test(el.getAttribute('x-text') || '')
                // PDF 抓取：__wh-fab-count 的 x-text="left > 99 ? '99+' : left"，文本就是 "0"
                || (/^\s*0\s*(?:次)?\s*$/.test(nordicElText(el)) && /left/i.test(el.getAttribute('x-text') || '')));
        if (UNIT3D_NO_SPINS_RE.test(pageText) || zeroCounter) {
            unit3dSpinUsedUp(host);
            return { status: 'already', message: `每日转盘：${unit3dSpinReward(host) || '已领取'}（今日已领，无剩余次数）` };
        }
        if (unit3dClaimedToday(host)) {
            unit3dSpinSeen(host);
            unit3dSpinDone(host, '', UNIT3D_SPIN_RECHECK);
            return { status: 'already', message: `每日转盘：${unit3dSpinReward(host)}（今日已领，暂无剩余次数）` };
        }
        // 2026-12-23：peergarden 凭证可能被旧版流水线重置清掉，但「今日观测到活动」的 seen 键还在
        // （API 有效回执 / $wire 触发 / usedUp 都会刷新）。当天有证据就不算「未探测到」，按短复查收尾，
        // 避免连续 miss 把仍在运行的活动误判成阶段性结束。
        if (GM_getValue(UNIT3D_SPIN_SEEN_KEY(host), '') === getSiteToday(host)) {
            unit3dSpinDone(host, '', UNIT3D_SPIN_RECHECK);
            return { status: 'already', message: `每日转盘：${unit3dSpinReward(host) || '今日已观测到活动'}（暂无剩余次数，稍后复查）` };
        }
        log(`[UNIT3D:${host}] 未定位到 Spin 按钮；wire:click 候选=${findNordicSpinTargets().any.map(nordicElText).join(' | ').slice(0, 200)}`);
        // 今天没领过、也没有明确用完提示：按站点日期累计「未弹出」，连续 3 天都没观测到活动
        // 就判定阶段性活动结束，不再返回 available 让面板显示「检测到可领取」。
        const miss = unit3dSpinMiss(host);
        log(`[UNIT3D:${host}] 转盘未弹出：连续 ${miss.streak} 天${miss.retired ? ' → 判定活动已暂停' : '，继续监测'}`);
        if (miss.retired) return { status: 'notopen', message: unit3dSpinRetiredMsg(host) };
        return { status: 'available', message: `Livewire 组件未就绪，待下次重试（连续 ${miss.streak} 天未探测到转盘）` };
    }

    try { btn.click(); }
    catch (e) { return { status: 'failed', message: `点击 Spin 失败：${e.message || e}` }; }

    let got = await waitResult('', 10000);
    // 若第一次点的其实是角标（弹窗刚展开），结果可能未出现——再找一次 Spin 按钮点一次
    if (!got) {
        const again = spinTextBtn();
        if (again && again !== btn) {
            try { again.click(); } catch (e) {}
            got = await waitResult('', 10000);
        }
    }
    return finishUnit3dClaim(host, got || nordicSpinResultText(), beforeText, 'DOM');
});

/** filelist 冷却文本 → 下次可转时间戳（探针与领取共用） */
function filelistCooldownTs(text) {
    const m = text.match(/Please check back again in\s*(?:(\d+)h\s*)?(?:(\d+)m\s*)?(?:(\d+)s)?/i);
    if (!m) return 0;
    const n = i => parseInt(m[i] || '0', 10);
    return Date.now() + ((n(1) * 3600 + n(2) * 60 + n(3)) * 1000);
}
const FILELIST_ENDED_RE = /This event has ended|Please check again later/i;
// 2026-12-27：Spin 活动下线是事实（非当日临时状态），复用 UNIT3D 转盘「活动未开放」思路：
// 明确探测到活动结束即标记下线、隐藏 Spin 行与入口，并每 12h 后台低频 silent 复核；
// 一旦重新出现 #spin 按钮或冷却文案立即解除标记恢复正常显示，无需改代码或重置。
const FL_SPIN_ENDED_KEY   = 'pt_filelist_spin_ended_v1';
const FL_SPIN_CHECKED_KEY = 'pt_filelist_spin_checked_v1';
const FL_SPIN_RECHECK_TICK = 12 * HOUR;
const flSpinEnded = () => GM_getValue(FL_SPIN_ENDED_KEY, false) === true;

async function filelistProbe() {
    try {
        const res = await robustFetch('https://filelist.io/spin.php', { timeout: 6000 });
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `GET /spin.php → HTTP ${res.status}` };
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        const bodyText = doc.body?.innerText || '';
        if (FILELIST_ENDED_RE.test(bodyText)) {
            GM_setValue(FL_SPIN_ENDED_KEY, true);
            GM_setValue(FILELIST_SPIN_NEXT_KEY, 0);
            GM_setValue(FL_SPIN_CHECKED_KEY, Date.now());
            return { status: 'inactive', message: '转盘活动已结束' };
        }
        const nextTs = filelistCooldownTs(bodyText);
        if (nextTs) {
            GM_setValue(FL_SPIN_ENDED_KEY, false);
            GM_setValue(FL_SPIN_CHECKED_KEY, 0);
            GM_setValue(FILELIST_SPIN_NEXT_KEY, saneNextTs(nextTs, 26));
            return { status: 'already', message: cooldownText(GM_getValue(FILELIST_LAST_REWARD_KEY, '未知') || '未知', nextTs, false) };
        }
        if (doc.querySelector('#spin')) {
            GM_setValue(FL_SPIN_ENDED_KEY, false);
            GM_setValue(FL_SPIN_CHECKED_KEY, 0);
            return { status: 'available', message: '转盘可领取' };
        }
        return { status: 'skip', message: '未找到 Spin 按钮' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

/** myfunzone 转盘状态（探针与领取共用同一套判定）
 *  「You already spun the wheel today. Come back tomorrow (Romania time)!」是站点的权威结束提示。 */
const MF_SPIN_TZ = 'Europe/Bucharest';
/** 下一次罗马尼亚午夜的时间戳（含夏令时）；失败时回退 24h */
function myfunzoneNextResetTs() {
    try {
        const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: MF_SPIN_TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
        const today = fmt.format(new Date());
        let ts = Date.now();
        for (let i = 0; i < 145; i++) {          // 最多向前扫 36 小时
            let hi = ts + 15 * MIN;
            if (fmt.format(new Date(hi)) !== today) {
                let lo = ts;
                while (hi - lo > MIN) {          // 15 分钟粗扫后精确到分钟
                    const mid = lo + Math.floor((hi - lo) / 2);
                    if (fmt.format(new Date(mid)) !== today) hi = mid; else lo = mid;
                }
                return hi;
            }
            ts = hi;
        }
    } catch (e) {}
    return Date.now() + 24 * HOUR;
}
function myfunzoneWheelState(doc) {
    const fab = doc.getElementById('dw-fab');
    const spinBtn = doc.getElementById('dw-spin');
    const note = doc.getElementById('dw-page-note');
    const noteText = (note && note.textContent || '').trim();
    const spunToday = /already spun the wheel today|come back tomorrow/i.test(noteText);
    const badge = fab && fab.querySelector('b');
    const fabCount = badge ? parseInt(badge.textContent, 10) : NaN;
    const fabReady = !!badge && fabCount > 0;
    // 2026-12-14：免费次数用完时 fab 可能仍在但徽标为 0（不再是可领取），
    // 不能落到 skip 导致每次扫描都重试；明确 0 也视为已完成。
    const fabExhausted = !!badge && fabCount === 0;
    const btnReady = !!(spinBtn && !spinBtn.disabled && spinBtn.textContent.includes('SPIN THE WHEEL'));
    const seeYou = !!(spinBtn && spinBtn.textContent.includes('SEE YOU TOMORROW'));
    const done = spunToday || seeYou || (!fab && !btnReady) || (fabExhausted && !btnReady);
    return { fab, spinBtn, note, noteText, spunToday, fabReady, fabExhausted, btnReady, done };
}
function myfunzoneDoneResult(s) {
    let nextTs = Number(GM_getValue(MYFUNZONE_SPIN_NEXT_KEY, 0)) || 0;
    if (nextTs <= Date.now()) {
        nextTs = myfunzoneNextResetTs();
        GM_setValue(MYFUNZONE_SPIN_NEXT_KEY, nextTs);
    }
    return { status: 'already', message: `今日已领 · 下次：${fmtClock(nextTs)}（罗马尼亚时间，期间无需重试）` };
}
async function myfunzoneWheelProbe() {
    // 每天仅 1 次：下次罗马尼亚午夜未到时不再 GET/开 tab，避免无意义重试。
    const knownNext = Number(GM_getValue(MYFUNZONE_SPIN_NEXT_KEY, 0)) || 0;
    if (knownNext > Date.now()) return { status: 'already', message: `今日已领 · 下次：${fmtClock(knownNext)}（罗马尼亚时间，期间无需重试）` };
    try {
        const res = await robustFetch('https://myfunzone.org/', { timeout: 6000 });
        if (!res.ok) return { status: 'failed', message: `GET / → HTTP ${res.status}` };
        const s = myfunzoneWheelState(new DOMParser().parseFromString(await res.text(), 'text/html'));
        if (s.fabReady || s.btnReady) return { status: 'available', message: '转盘可领取' };
        if (s.done) return myfunzoneDoneResult(s);
        return { status: 'skip', message: '未找到转盘' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

/** polishtorrent 转盘状态（探针与领取共用）
 *  结束时服务端渲染 #endedBox + 「Reset za: HH:MM:SS」倒计时；此时任何 POST /spin 都无意义，
 *  必须直接判 ended 并记下下次开启时间，避免当天反复开 tab 重试。 */
function polishResetInfo(doc) {
    const box = doc.querySelector('#endedBox, .spin-ended');
    if (!box) return null;
    const text = (box.textContent || '').replace(/\s+/g, ' ').trim();
    if (!/zakończona|Reset za/i.test(text)) return null;
    const m = /(?:Reset za)\s*:?\s*(\d{1,2}):(\d{2}):(\d{2})/i.exec(text);
    let nextTs = 0;
    if (m) {
        const [h, mi, s] = [+(m[1]), +(m[2]), +(m[3])];
        if (h < 24 && mi < 60 && s < 60) nextTs = Date.now() + (h * 3600 + mi * 60 + s) * 1000;
    }
    return { nextTs, text };
}
function polishWheelState(doc) {
    const ended = polishResetInfo(doc);
    if (ended) return { state: 'ended', ...ended };
    const btn = doc.querySelector('#spinBtn');
    if (!btn) return { state: 'missing' };
    if (btn.hasAttribute('disabled') || btn.classList.contains('disabled')) {
        const last = doc.querySelector('.spin-already strong')?.textContent?.trim() || '';
        return { state: 'already', last };
    }
    // 2026-12-14：站点每天只有 1 次免费转盘。免费用完后按钮文案从
    // 「🎰 KRĘĆ (darmowy)」变成「🎰 KRĘĆ (50 BON)」——按钮不 disabled、
    // can_spin 仍为 true（还有付费次数），但绝不能再 POST /spin（会扣 50 BON）。
    // 只有免费/奖励次数（darmowy/bonusowy）才算可领取。
    const label = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    if (/\d+\s*BON/i.test(label)) return { state: 'paidonly' };
    return { state: 'available' };
}
function polishEndedResult(s) {
    if (s.nextTs > Date.now()) GM_setValue(POLISH_SPIN_NEXT_KEY, s.nextTs);
    const next = s.nextTs > Date.now() ? s.nextTs : GM_getValue(POLISH_SPIN_NEXT_KEY, 0);
    return { status: 'already', message: `今日转盘已结束${next > Date.now() ? ` · 下次开启：${fmtClock(next)}` : ''}（期间无需重试）` };
}
function polishPaidOnlyResult() {
    return { status: 'already', message: '今日免费转盘已用完（继续旋转需付费 BON，不参与）' };
}
async function polishtorrentWheelProbe() {
    // 已记录下次开启时间且未到 → 服务端当天不会再开放，直接跳过 GET/开 tab。
    const knownNext = Number(GM_getValue(POLISH_SPIN_NEXT_KEY, 0)) || 0;
    if (knownNext > Date.now()) return { status: 'already', message: `今日转盘已结束 · 下次开启：${fmtClock(knownNext)}（期间无需重试）` };
    try {
        const res = await robustFetch('https://polishtorrent.top/spin', { timeout: 6000 });
        if (!res.ok) return { status: 'failed', message: `GET /spin → HTTP ${res.status}` };
        const s = polishWheelState(new DOMParser().parseFromString(await res.text(), 'text/html'));
        if (s.state === 'missing') return { status: 'inactive', message: '未找到转盘按钮（页面结构可能已变化）' };
        if (s.state === 'ended') return polishEndedResult(s);
        if (s.state === 'paidonly') return polishPaidOnlyResult();
        if (s.state === 'already') return { status: 'already', message: s.last ? `今日已领 · 上次：${s.last}` : '今日转盘已领取' };
        return { status: 'available', message: '转盘可领取' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

async function czteamProbe() {
    try {
        const res = await robustFetch('https://czteam.me/events.php', { timeout: 6000 });
        if (!res.ok) return { status: 'failed', message: `GET /events.php → HTTP ${res.status}` };
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        const h2 = doc.querySelector('.gift-hero h2');
        if (h2 && /already opened/i.test(h2.textContent || '')) return { status: 'already', message: '今日礼物已领取' };
        if (doc.querySelector('button.gift-btn')) return { status: 'available', message: '礼物可领取' };
        if (doc.querySelector('.gift-locked')) return { status: 'already', message: '今日已领取' };
        return { status: 'skip', message: '未找到每日礼物按钮' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

async function seedcoreProbe() {
    try {
        const detail = await loadEventPage((u, o) => robustFetch(u, o), 'https://seedcore.net/events/2', 'seedcore.net');
        if (detail.article) {
            if (detail.state === 'claimed') {
                const text = messagesOf(detail.article).join('，') || '今日已领';
                addCollectedReward('seedcore.net', '/events/2', text);
                const bubbleMsg = buildSeedcoreBubbleMessage();
                return { status: 'already', message: bubbleMsg ? `${bubbleMsg} · ${text}` : text };
            }
            if (detail.state === 'unclaimed') return { status: 'available', message: '检测到可领取' };
            if (detail.state === 'future') return { status: 'notopen', message: '今日未开放' };
            return { status: 'skip', message: '状态未知' };
        }
        if (detail.status) return detail.status;
        return { status: 'inactive', message: '未找到今日格子' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}

/** 两站没有 /events 每日奖励时，写入明确的「没有」子状态，避免面板显示未探测占位文案 */
function noteMultiTaskEvent(host, r) {
    const empty = !r || ['inactive', 'notopen', 'empty'].includes(r.status);
    setSiteStatus(host, empty ? { status: 'empty', message: '' } : r, 'event');
}

const SITE_PROBES = {
    'v3x.club': v3xProbe,
    // znth.cx 活动在 /giveaways/7，/events 是 404：并行探测两条通路，哪条有活动领哪条。
    'znth.cx': znthProbe,
    // bitporn.eu 已改为 SvelteKit 新架构：探针直接 GET/POST /api/daily，不再走 UNIT3D。
    'bitporn.eu': bpDailyProbe,
    // shadow.vip3ra.org 两个任务并行：每日礼物（POST /daily-gift/claim）+ 降临节日历（POST /advent-calendar/collect）。
    // 礼物结果写主状态，日历结果写子状态 advent，避免互相覆盖。
    'shadow.vip3ra.org': async () => {
        const [gift, advent] = await Promise.all([shadowGiftProbe(), shadowAdventProbe()]);
        setSiteStatus(SHADOW_ADVENT_HOST, advent, 'advent');
        return gift;
    },
    // hdturk.club 每日礼物盒：探针即领取，GET 首页取 token 后 POST /giftbox/claim，不开 tab。
    'hdturk.club': hdtGiftProbe,
    // clearjav.com/events/9：自制日历 DOM（is-today / is-claimed），探针即领取并回读确认，不开 tab。
    'clearjav.com': cjAdventProbe,
    // huntorrent.org/advent：自制 advent-door 日历，探针即领取，GET 页面取 csrf_token 后 POST open 门。
    'huntorrent.org': htAdventProbe,
    // Aftershock 圣诞日历：GET /aven.php 取 csrf_token 后直接 POST 表单，
    // 阶段 1 即完成领取，不再开 tab 点按钮（旧流程抓不到领取请求）。
    'aftershock.hu': aftershockAdventProbe,
    // ztracker.cc 圣诞日历：领取就是 GET /aven.php?act=<当天日号>（无 POST 无 csrf），
    // 探针即领取；服务端日号从页面 "A mai dátum" 校准，不开 tab。
    'ztracker.cc': ztAdventProbe,
    // speedapp.io Christmas week：JSON API 门牌（GET 读状态 / POST 领取），探针即领取，不开 tab。
    'speedapp.io': saDoorsProbe,
    // retroflix.net 与 speedapp.io 同一套 API Platform 后端（christmas_week 门牌），共用探针工厂。
    'retroflix.net': rfDoorsProbe,
    // seedfile.io Christmas gift：htmx 表单 POST _csrf，探针即领取，不开 tab。
    'seedfile.io': sfGiftProbe,
    // VietMediaF 免费转盘：探针即领取，和 v3x/shadow 一样在阶段 1 直接完成，
    // 不进阶段 2a 开 tab（避免旧 UNIT3D handler 把 /giveaways/2 当成普通活动页）。
    'tracker.vietmediaf.store': vmfSpinProbe,
    // c411 圣诞日历同样探针即领取：阶段 1 直接读 /api/advent/calendar 并提交 open，
    // 不需要开 tab 去点「Récupérer mon cadeau」。
    'c411.org': c411CalendarProbe,
    // happyfappy.net 圣诞日历：探针即领取，直接 POST /events.php 表单，不开 tab。
    'happyfappy.net': happyAdventProbe,
    // mese-vilag.net / bigcore.eu 圣诞日历：探针即领取，POST kat=yes&day=当天，不开 tab。
    'mese-vilag.net': meseAdventProbe,
    'bigcore.eu': bigcoreAdventProbe,
    'punck-tracker.net': punckAdventProbe,
    // beload.org 圣诞日历：探针即领取，POST /adventinaptar.php kat=yes&day=当天，不开 tab。
    [BL_HOST]: blAdventProbe,
    // torrentmasters.pro 圣诞日历：探针即领取，POST /advent/ kat=yes&day=当天，不开 tab。
    'torrentmasters.pro': tmAdventProbe,
    // bitbazis.net 3D 圣诞日历：探针即领取，POST /adventinaptar.php kat=yes&day=当天，不开 tab。
    'bitbazis.net': bbAdventProbe,
    // diablotorrent.net 圣诞日历：探针即领取，POST /advent/open?c=<token> day=N&test=0，不开 tab。
    'diablotorrent.net': dbAdventProbe,
    // majomparade.eu：静态 HTML 提取不到动作时返回 available，由流水线打开 tab 点页面按钮。
    'majomparade.eu': majomAdventProbe,
    // generation-free.org 圣诞日历：探针即领取，直接 POST /christmas-calendar/N/claim，不开 tab。
    'generation-free.org': gfAdventProbe,
    // luminarr.me / homiehelpdesk.net 的 /giveaways/N 节日日历：探针即提交原生表单，不开 tab。
    'luminarr.me': () => ugGiftProbe('luminarr.me'),
    'homiehelpdesk.net': () => ugGiftProbe('homiehelpdesk.net'),
    // bithorlo.hu（原 bithorlo.site / zcore.hu）圣诞日历：POST /advent/do 探针即领取，不开 tab。
    [BHO_HOST]: bhoAdventProbe,
    // fileiplay.org 圣诞日历：探针即领取，POST /advent/christmas-2026/claim（JSON body {"day":N}），不开 tab。
    'fileiplay.org': fipAdventProbe,
    // torrentleech.cc 圣诞礼物：探针即领取，先读 /profile/<user>/gifts 当天格，POST claim.gift（date+userID），不开 tab。
    [TL_HOST]: tlGiftProbe,
    // herobit.info 圣诞日历：探针即领取，先读 /advent.php 当天门，POST /advent.php（day=N），不开 tab。
    [HB_HOST]: hbAdventProbe,
    // dasunerwartete.biz 圣诞日历：探针即领取，POST weih.php（csrf_token + tor=当天门号），不开 tab。
    'dasunerwartete.biz': duAdventProbe,
    // alabala.net：探针即领取，提交 events.php 原生表单，不开 tab。
    'alabala.net': alaAdventProbe,
    // torrent.desi：固定并行探测 /events/5、/events/6（回退 /events）+ 叠加的每日免费老虎机
    // （/games/slot，每天 1 次 FREE SPIN）。两者并行跑：老虎机有独立 8s 预算，
    // 不会拖慢 /events 主任务；老虎机结果写独立状态键（suffix='slot'），不覆盖 /events 主状态。
    'torrent.desi': async () => {
        const [main, slot] = await Promise.all([
            tdsEventsProbe(),
            tdsSlotProbeWithBudget(),
        ]);
        setSiteStatus('torrent.desi', slot, 'slot');
        return main;
    },
    // midnightscene.cc：/events 列表只列 Daily login 与 Advent 两个子页，通用 UNIT3D 探针
    // 不认识它们的 DOM，故专用探针并行领取两项，结果各写独立状态键（daily / advent）。
    'midnightscene.cc': mseEventsProbe,
    // oldtoons.world 两个任务并行：/games 转盘 + /events/13 圣诞日历。
    // 转盘结果仍写主状态，日历结果写子状态 event，避免互相覆盖。
    'oldtoons.world': async () => {
        const [spin, event] = await Promise.all([otwSpinProbe(), otwEventProbeWithBudget()]);
        setSiteStatus(OTW_SPIN_HOST, event, 'event');
        return spin;
    },
    // docspedia.world 免费转盘：探针即领取，阶段 1 只 POST mode=free，绝不碰付费转盘。
    'docspedia.world': dpSpinProbe,
    // trackerpmr.com 每日转盘：探针即领取，POST a=spin&wh_t，won.t=again 时利用累积机会继续转，不开 tab。
    [PMR_HOST]: pmrSpinProbe,
    'nordicbytes.org': nordicBytesProbe,
    'peergarden.org': peerGardenProbe,
    'dirtybytes.net': DIRTYBYTES_STATUS,
    // filelist.io 双任务：转盘（开 tab 点击）+ 圣诞礼物（GET /gift.php 探针即领取），礼物写子状态 gift。
    'filelist.io': async () => {
        const [spin, gift] = await Promise.all([filelistProbe(), flGiftProbe()]);
        setSiteStatus('filelist.io', gift, 'gift');
        return spin;
    },
    'myfunzone.org': async () => {
        const [ev, sp] = await Promise.all([
            probeEventsPage('myfunzone.org', 'https://myfunzone.org'),
            myfunzoneWheelProbe(),
        ]);
        noteMultiTaskEvent('myfunzone.org', ev);
        setSiteStatus('myfunzone.org', sp || { status: 'empty', message: '' }, 'spin');
        return ev || sp || { status: 'empty', message: '没有活动' };
    },
    'polishtorrent.top': async () => {
        const [ev, sp] = await Promise.all([
            probeEventsPage('polishtorrent.top', 'https://polishtorrent.top'),
            polishtorrentWheelProbe(),
        ]);
        noteMultiTaskEvent('polishtorrent.top', ev);
        setSiteStatus('polishtorrent.top', sp || { status: 'empty', message: '' }, 'spin');
        return ev || sp || { status: 'empty', message: '没有活动' };
    },
    // yu-scene 降临节日历用专用 handler 直领，探针即领取（不依赖 isOnEventPage 的通用分支）。
    'yu-scene.net': async () => {
        if (yusAdventInSeason() && !yusAdventDone()) return yusAdventProbe();
        return probeEventsPage('yu-scene.net', 'https://yu-scene.net');
    },
    // infinityhd.net /events/4 圣诞日历：探针即领取，POST claims + x-csrf-token，不走通用 event 列表。
    'infinityhd.net': async () => {
        if (ihdReelInSeason() && !ihdReelDone()) return ihdReelProbe();
        return probeEventsPage('infinityhd.net', 'https://infinityhd.net');
    },
    'czteam.me': czteamProbe,
    'seedcore.net': seedcoreProbe,
    '0dayfiles.net': async () => {
        const bad = await reachabilityPrecheck('0dayfiles.net');
        if (bad) return bad;
        return has0DayFilesTask()
            ? { status: 'available', message: '有签到/转盘/圣诞礼物任务待处理' }
            : { status: 'already', message: '签到、转盘和圣诞礼物均已完成' };
    },
};

// turkseed.com 未登录时返回土耳其语登录页（Hesap Giriş），通用探测会继续去 /events
// 反复尝试直到 20s 预算耗尽，最终显示「探测超时」而不是「未登录」。
// 先用一次短请求识别登录态，识别不到再走通用流程，不影响正常站点。
async function turkseedLoginPrecheck() {
    try {
        const res = await robustFetch('https://turkseed.com/', { timeout: 5000 }, 0, 1);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        const html = await res.text();
        if (looksLikeLoginHtml(html)) return authResult('会话已过期，需要重新登录');
    } catch (e) {}
    return null;
}

async function probeRemoteSite(host) {
    const cfg = ALL_KNOWN_SITES[host];
    if (!cfg) return { status: 'skip', message: '未配置的站点' };
    // 「扫描全部」需覆盖 inactive：不再对 KNOWN_INACTIVE 硬短路返回 inactive，
    // 改为真发探测请求，站点活动恢复后能被重新发现；reason 仅作为探测失败时的兜底文案。
    if (host === 'turkseed.com') {
        const auth = await turkseedLoginPrecheck();
        if (auth) return auth;
    }
    if (SITE_PROBES[host]) {
        // 探针返回空表示"给不出结论"，交给开 tab 的 DOM 流程
        return (await SITE_PROBES[host]()) || { status: 'pending', message: '该站需开 tab 处理', needsTab: true };
    }
    return probeGenericSite(host);
}

// 通用 UNIT3D /events 探测（列表 → 详情 → 后台直领）。
// 单独拆出来，是为了让带叠加任务的站点（torrent.desi 的每日免费老虎机）
// 在跑完自己的任务后，能原样复用常规 /events 流程，不影响既有行为。
async function probeGenericSite(host) {
    const cfg = ALL_KNOWN_SITES[host];
    if (!cfg) return { status: 'skip', message: '未配置的站点' };
    if (cfg.handler !== 'unit3d' && cfg.handler !== 'infinityhd') {
        return { status: 'pending', message: '该站类型需开 tab 处理', needsTab: true };
    }

    const base = `https://${host}`;
    const rewardTexts = cfg.rewardLinkText || REWARD_TEXT_PATTERNS_DEFAULT;

    // 1) 配置直接给了详情页
    if (cfg.rewardPath && ACTIVITY_PATH_RE.test(cfg.rewardPath)) {
        return probeDetail(base, host, cfg.rewardPath, { directClaim: true, cacheSource: 'config' });
    }
    // 2) 配置给的是列表页
    if (cfg.rewardPath && ACTIVITY_LIST_RE.test(cfg.rewardPath)) {
        const r = await probeEventsList(base, host, cfg.rewardPath);
        return r.error || r.result || (r.list && r.list.status ? r.list : null) || { status: 'inactive', message: '列表页无今日活动' };
    }
    // 3) 通用：/events 列表 → 详情；列表无今日活动再按页面链接打分
    const r = await probeEventsList(base, host, '/events');
    if (r.error) return r.error;
    if (r.result) return r.result;
    const doc = r.doc;
    // 2026-12-22：列表页「活动已全部过期 / 列表为空」不再直接判死。列表页日期识别
    // 只认英文月缩写 + <time datetime>，中文界面站（如 torrent.desi）会误判过期；
    // 从列表页挖出所有 /events/N、/giveaways/N 链接，交给通用并行引擎逐条复核详情页。
    // 注意：notopen（明确有未来预告）不在此列，避免把未来活动误报成可领取。
    // 2026-12-23：r.list 是 {status, message} 状态对象，r.list.status 只是字符串。
    // 此前误把字符串当状态对象返回 → setSiteStatus 写入 status: undefined（面板显示「未探测」），
    // 且 listStatus.status 恒为 undefined 使 listIsDead 永远 false，12-22 的动态候选复核从未生效。
    const listResult = r.list && r.list.status ? r.list : null;
    const listIsDead = listResult && listResult.status === 'inactive'
        && /活动已全部过期|活动列表为空|无活动链接/.test(listResult.message || '');
    if (doc && listIsDead) {
        const discovered = eventPathsFromHtml(doc.documentElement.outerHTML, host, base);
        if (discovered.length) {
            const dyn = await probeEventPathsDynamic(host, base, discovered, {
                listPaths: [],
                fallback: () => listResult,
            });
            // 引擎给出更明确的结论（有活动/已领/auth 等）才采用；仍无今日格则保留原 inactive
            if (dyn && (dyn.status !== 'inactive' || !/活动列表为空/.test(dyn.message || ''))) return dyn;
            return listResult;
        }
    }
    if (listResult) return listResult;

    const textCandidates = [], allCandidates = [];
    // 2026-12-12：长期跳过表里的活动（刮刮卡等）不参与候选，
    // 否则「列表页无今日活动」的兜底打分会把游戏页又捡回来。
    const skipPaths = getEventSkipPaths(host);
    for (const a of doc.querySelectorAll('a[href]')) {
        const p = hintToEventPath(a.getAttribute('href'), base);
        if (!p) continue;
        if (skipPaths.includes(p.replace(/\/+$/, '') || '/')) continue;
        const m = p.match(ACTIVITY_PATH_RE);
        const id = m ? +m[2] : 0;
        allCandidates.push({ path: p, id });
        const score = matchRewardTextScore(a.textContent, rewardTexts);
        if (score > 0) textCandidates.push({ path: p, id, score });
    }
    textCandidates.sort((a, b) => b.score - a.score || b.id - a.id);
    const targetPaths = textCandidates.length
        ? textCandidates.map(c => c.path)
        : allCandidates.slice().sort((a, b) => b.id - a.id).map(c => c.path);
    if (!targetPaths.length) return { status: 'inactive', message: '无活动链接' };
    // 2026-12-22：兜底不再只挑 1 条——同日多个活动时并行探测全部候选，避免漏掉。
    // 单条时保留原 probeDetail 行为（含 directClaim + cacheSource），多走通用引擎合并。
    if (targetPaths.length === 1) {
        return probeDetail(base, host, targetPaths[0], { cacheSource: textCandidates.length ? 'remote-hint' : 'probe-unclaimed' });
    }
    return probeEventPathsDynamic(host, base, targetPaths, {
        listPaths: [],
        fallback: () => ({ status: 'inactive', message: '无活动可领取' }),
    });
}

// 2026-12-14：慢站探测超时应对。这 4 站后台 XHR 常跑满 20s 预算（v3x API、
// shadow 双 POST、hellenic/darkpeers 通用 /events），给它们放宽到 45s；
// 若仍超时则返回 needsTab，交给上层开 tab 用页面环境复核/领取（用户手动打开都能看到状态）。
const SLOW_PROBE_HOSTS = new Set(['hellenic-hd.cc', 'darkpeers.org', 'v3x.club', 'shadow.vip3ra.org']);
const SLOW_PROBE_BUDGET = 45000;
async function probeRemoteSiteWithBudget(host, budgetMs = PROBE_SITE_BUDGET) {
    if (host === 'jme-reunit3d.de' || SLOW_PROBE_HOSTS.has(host)) budgetMs = SLOW_PROBE_BUDGET;
    let timer;
    const timeout = new Promise(resolve => {
        timer = setTimeout(() => resolve({
            status: STATUS.TIMEOUT, code: 'NET_TIMEOUT',
            message: `探测超时（${Math.round(budgetMs / 1000)}s 预算）`,
            // 2026-12-15：后台 XHR 超时在本环境是普遍现象（当天 17 站跑满 20s，开 tab 重试全部领取成功）。
            // 所有超时都打 needsTab：交给阶段 2a 用浏览器页面环境复核/领取，不写死 timeout 状态、
            // 也不累计失败降级。后台预算保持不变，避免慢站拖死阶段 1。
            needsTab: true,
        }), budgetMs);
    });
    try { return await Promise.race([probeRemoteSite(host), timeout]); }
    finally { clearTimeout(timer); }
}

// 通用兜底：探测结果是 inactive(404) / timeout 时，再做一次轻量首页登录态复核。
// 未登录站常把活动页返回 404 或干脆不响应，单看状态码会被误判成"无活动"或"超时"。
// 首页通常能拿到登录页 HTML（含本地语言登录词），命中即改判 auth。
const AUTH_RECHECK_TTL = 10 * MIN;
async function recheckAuthOnFailure(host, result) {
    if (!result) return result;
    // timeout 一律复核；inactive 只复核"页面没拿到"的一类（404/详情页不存在），
    // 而"活动列表为空/已全部过期/无活动链接"说明页面已正常加载、处于登录态，不必再查。
    const suspiciousInactive = result.status === 'inactive'
        && /404|详情页不存在|未找到今日格子/.test(result.message || '');
    if (result.status !== 'timeout' && !suspiciousInactive) return result;
    // 已知长期无活动的站点不必复核，避免每次扫描都多一次请求
    if (KNOWN_INACTIVE[host] && !getPromoted().includes(host)) return result;
    const cached = gmGet(`pt_auth_recheck_${host}`, 0, null);
    if (cached && Date.now() - (cached.ts || 0) < AUTH_RECHECK_TTL) {
        if (cached.diagnosis) return cached.diagnosis;
        return cached.auth ? authResult() : result; // 兼容旧缓存结构
    }
    let diagnosis = null;
    try {
        const slow = host === 'jme-reunit3d.de';
        const res = await robustFetch(`https://${host}/`, { timeout: slow ? 10000 : 5000, fastRetry: true }, 0, 1);
        let html = '';
        try { html = await res.text(); } catch (e) {}
        diagnosis = diagnoseResponse(res, html, host, '/');
    } catch (e) {
        diagnosis = classifyFetchError(e, host);
    }
    gmSet(`pt_auth_recheck_${host}`, { diagnosis, ts: Date.now() });
    if (diagnosis && ['auth', 'ssl'].includes(diagnosis.status)) {
        log(`[AuthRecheck] ${host} ${result.status} → ${diagnosis.code || diagnosis.status}`);
        return diagnosis;
    }
    return result;
}

function updateScanProgress(done, total, host) {
    const bar = document.getElementById('pt-progress');
    if (bar) bar.style.width = `${Math.round(done / total * 100)}%`;
    const sum = document.getElementById('pt-summary');
    if (sum) sum.innerHTML = `探测中… ${done}/${total}（当前：${host}）`;
}

async function probeAllSitesParallel(hosts, concurrency = 6) {
    if (GM_getValue(PROBE_MODE_KEY, 'gm_xhr') === 'tab') return {};
    const results = {};
    let idx = 0, done = 0;
    const total = hosts.length;
    const FORCE_REPROBE = new Set(['filelist.io', 'dirtybytes.net', '0dayfiles.net']);
    // 2026-12-29：进度落盘（兼心跳）。执行标签页被浏览器冻结/丢弃时，标签页内一切
    // JS 都会停摆，这里写下的最后一个时间戳就是判定「扫描被中断」的依据。
    const pending = new Set(hosts);
    writeScanProgress('probe', 0, total, Array.from(pending));

    // 新增：超时标志位
    let globalTimeout = false;

    async function worker() {
        while (idx < total) {
            if (globalTimeout) break; // 收到超时信号，立即退出循环
            const host = hosts[idx++];
            try {
                const st = getSiteStatus(host);
                if (dailyOnceDone(host) || retroBothDone24h()) {
                    // 每日仅 1 次 / 两项礼物的站点：领全后 24h 内不再发请求，直接复用完成态。
                    results[host] = (st && st.ts && ['claimed', 'already'].includes(st.status))
                        ? st
                        : { status: 'already', message: '今日任务已完成 · 24h 内不再重复探测' };
                    log(`[Scan] ${host} 今日任务已完成，24h 内跳过重复探测`);
                } else if (!FORCE_REPROBE.has(host) &&
                    (st.status === 'claimed' || st.status === 'already') &&
                    Date.now() - st.ts < TTL_RECHECK) {
                    results[host] = st;
                } else {
                    let r = (await probeRemoteSiteWithBudget(host)) || { status: 'timeout', message: '探测无结果' };
                    // inactive(404)/timeout 未必是真无活动：可能是未登录。做一次首页登录态复核。
                    if (!r.needsTab) r = await recheckAuthOnFailure(host, r);
                    if (!r.needsTab) setSiteStatus(host, r);
                    markDailyOnceDone(host, r);
                    results[host] = r;
                }
            } catch (e) {
                results[host] = probeErrorToStatus(e, host);
            }
            done++;
            pending.delete(host);
            writeScanProgress('probe', done, total, Array.from(pending));
            updateScanProgress(done, total, host);
            await sleep(150 + Math.random() * 250);
        }
    }

    // 按站点数放宽：旧上限 150s 对 77 站不够（日志 43/77 就被截断，队尾降级站全漏探）。
    // 每站给 3.2s × 并发余量，77 站约 246s；慢站另有单站 45s 预算，整体上限 300s。
    const budgetMs = Math.min(300000, Math.max(120000, total * 3200));
    log(`[Scan] 阶段 1 预算 ${Math.round(budgetMs / 1000)}s（${total} 站，超时后 ${Math.round((total - done) / total * 100)}% 视为未探测）`);
    const timer = setTimeout(() => {
        globalTimeout = true;
        log(`[Scan] 阶段 1 全局超时 ${Math.round(budgetMs / 1000)}s（已完成 ${done}/${total}），进入下一阶段`);
    }, budgetMs);

    // 2026-12-29：硬超时放行。旧版 await Promise.all(workers) 必须等所有 worker 收尾，
    // 一旦个别 worker 的请求永不回调（GM_xhr 丢失 onload/onerror），整轮阶段 1 永久挂起。
    // 现在预算 + 宽限（15s）后直接放行，挂起的 worker 被丢弃（其结果自然不会写状态）。
    const allWorkers = Promise.all(Array.from({ length: concurrency }, worker));
    let hardCut = false;
    await Promise.race([
        allWorkers,
        new Promise(resolve => setTimeout(() => { hardCut = true; resolve(); }, budgetMs + 15000)),
    ]);
    if (hardCut) {
        log(`[Scan] 阶段 1 硬超时放行（预算 ${Math.round(budgetMs / 1000)}s + 15s），已放弃 ${total - done} 个未回写站点`);
    }
    clearTimeout(timer);
    // 全局超时被截断的站点补状态，避免"没有结果"被当成已处理
    for (const h of hosts) {
        if (!results[h]) results[h] = { status: STATUS.TIMEOUT, code: 'NET_TIMEOUT', message: '扫描整体超时，本站未探测' };
    }
    writeScanProgress('probe-done', done, total, Array.from(pending));
    return results;
}

async function autoDetectRewardPath() {
    return Promise.race([
        _autoDetectRewardPathInner(),
        new Promise(resolve => setTimeout(() => resolve(null), AUTODETECT_TIMEOUT)),
    ]);
}

async function _autoDetectRewardPathInner() {
    for (const h of detectActivityHints(document)) {
        const p = hintToEventPath(h);
        if (p && !isEventPathSkipped(HOST, p)) return { path: p, source: 'local-hint' };
    }
    const base = location.origin;
    let res;
    try { res = await robustFetch(`${base}/events`, { credentials: 'include' }, 10000, 2); }
    catch (e) { return null; }
    // 先读 body 再单点判定：未登录站的 /events 可能返回 404 且 body 是登录页
    let html = '';
    try { html = await res.text(); } catch (e) {}
    const bad = diagnoseResponse(res, html, HOST, '/events');
    if (bad) return bad.status === 'auth' ? { needLogin: true } : bad;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const list = checkEventList(doc, HOST);
    if (list.paths && list.paths.length > 0) {
        if (list.paths.length > 1) setPendingEvents(HOST, list.paths);
        return { path: list.paths[0], source: 'remote-hint' };
    }
    if (list.status) return list;
    for (const h of detectActivityHints(doc)) {
        const p = hintToEventPath(h);
        if (p && !isEventPathSkipped(HOST, p)) return { path: p, source: 'remote-hint' };
    }
    const paths = new Set();
    for (const a of doc.querySelectorAll('a[href]')) {
        const p = hintToEventPath(a.getAttribute('href'), base);
        if (p && !isEventPathSkipped(HOST, p)) paths.add(p);
    }
    const sortedPaths = [...paths].sort((a, b) => {
        const ma = a.match(ACTIVITY_PATH_RE), mb = b.match(ACTIVITY_PATH_RE);
        return (mb ? +mb[2] : 0) - (ma ? +ma[2] : 0);
    }).slice(0, 5);
    for (const path of sortedPaths) {
        const r = await loadEventPage((u, o) => fetchWithTimeout(u, o, 3000, 1), `${base}${path}`, HOST);
        if (!r.state || r.state === 'none') continue;
        if (r.state === 'claimed') return { path, source: 'probe-claimed' };
        return { path, source: 'probe-unclaimed' };
    }
    return null;
}

const buildClaimUrl = (host, mode = 'claim') => {
    const hash = mode === 'detect' ? DETECT_HASH : CLAIM_HASH;
    if (host === BP_HOST) return `https://${host}${BP_DAILY_PATH}${hash}`;
    if (host === SHADOW_ADVENT_HOST) {
        // 2026-12-28：走当前有效登录域（shadow.vip3ra.org / shadow-hd.org），避免别名域 Cookie 隔离
        return `${shadowBases()[0]}${mode === 'advent' ? SHADOW_ADVENT_PATH : ''}${hash}`;
    }
    if (host === HDT_HOST) return `https://${HDT_HOST}${HDT_GIFT_PATH}${hash}`;
    if (host === CJ_HOST) return `https://${CJ_HOST}${CJ_EVENT_PATH}${hash}`;
    if (host === HT_HOST) return `https://${HT_HOST}${HT_ADVENT_PATH}${hash}`;
    if (host === DB_HOST) return `https://${DB_HOST}${DB_ADVENT_PATH}${hash}`;
    if (host === VMF_SPIN_HOST) return `https://${VMF_SPIN_HOST}${VMF_SPIN_PATH}${hash}`;
    if (host === C411_HOST) return `https://${C411_HOST}${C411_CALENDAR_PATH}${hash}`;
    if (host === HAPPY_HOST) return `https://${HAPPY_HOST}${HAPPY_EVENT_PATH}${hash}`;
    if (host === ZT_HOST) return `https://${ZT_HOST}${ZT_ADVENT_PATH}${hash}`;
    if (host === SA_HOST) return `https://${SA_HOST}/${hash}`;
    if (host === RF_HOST) return `https://${RF_HOST}/${hash}`;
    if (host === SF_HOST) return `https://${SF_HOST}${SF_GIFT_PATH}${hash}`;
    if (host === MESE_HOST || host === BIGCORE_HOST || host === PUNCK_HOST || host === TM_HOST || host === BB_HOST) {
        const hcfg = huAdventCfg(host);
        // bitbazis 的手动入口是 3D 展示页，不是 POST 接口。
        return `https://${host}${hcfg.readPath || hcfg.path}${hash}`;
    }
    if (host === BHO_HOST) return `https://${host}${BHO_PAGE_PATH}${hash}`;
    if (host === TL_HOST) return `https://${host}${tlGiftPagePath('')}${hash}`;
    if (host === HB_HOST) return `https://${host}${HB_ADVENT_PATH}${hash}`;
    if (host === DU_HOST) return `https://${host}${DU_ADVENT_PATH}${hash}`;
    if (host === MAJOM_HOST) return `https://${MAJOM_HOST}${MAJOM_ADVENT_PATH}${hash}`;
    if (host === GF_HOST) return `https://${GF_HOST}${GF_ADVENT_PATH}${hash}`;
    if (host === ALA_HOST) return `https://${ALA_HOST}${ALA_EVENTS_PATH}${hash}`;
    if (UG_GIFT_PATHS[host]) return `https://${host}${GM_getValue(UG_DYNAMIC_PATH_KEY(host), '') || UG_GIFT_PATHS[host]}${hash}`;
    if (host === OTW_SPIN_HOST) {
        const eventPath = getCachedEventPath(OTW_EVENT_HOST) || OTW_EVENT_FALLBACK_PATH;
        if (mode === 'event') return `https://${OTW_EVENT_HOST}${eventPath}${hash}`;
        // 转盘领完但日历还没领时，自动 tab 直接去日历页；两者都完成则保持转盘入口。
        return `https://${OTW_SPIN_HOST}${otwSpinDone() && !otwEventDone() ? eventPath : OTW_SPIN_PATH}${hash}`;
    }
    if (host === TDS_HOST) {
        // 每日免费转还没轮到时先开老虎机页（页内领完再跳 /events 领常规每日奖励）
        // 2026-12-22：走当前有效登录域，避免别名域 Cookie 隔离导致 tab 内判未登录
        return `${tdsBase()}${tdsSlotNeedCheck() ? TDS_SLOT_PATH : '/events'}${hash}`;
    }
    if (host === DP_HOST) return `https://${DP_HOST}${DP_SPIN_PATH}${hash}`;
    if (host === PMR_HOST) return `https://${PMR_HOST}${PMR_SPIN_PATH}${hash}`;
    if (host === 'znth.cx') {
        // 本站 /events 是 404，活动在 /giveaways/7；只认 /giveaways/N 的缓存，
        // 旧版遗留的 /events/N 缓存会让手动入口再次落到 404。
        const cached = getCachedEventPath(host);
        if (cached && /^\/giveaways\/\d+\/?$/.test(cached)) return `https://${host}${cached}${hash}`;
        return `https://${host}/giveaways/7${hash}`;
    }
    if (host === 'polishtorrent.top' || host === 'myfunzone.org') {
        const wheelPath = host === 'polishtorrent.top' ? '/spin' : '/wheel';
        // 手动入口：两项任务各有自己的带 logo 链接；加 pt_task 只做当前项，互不串联。
        if (mode === 'events' || mode === 'spin') {
            return taskClaimUrl(host, mode === 'events' ? '/events' : wheelPath, mode);
        }
        const cached = getCachedEventPath(host);
        return cached
            ? `https://${host}${cached}${hash}`
            : `https://${host}${host === 'polishtorrent.top' ? '/events' : wheelPath}${hash}`;
    }
    if (host === 'yu-scene.net') {
        if (mode === 'pumpkin') return `https://yu-scene.net/${PUMPKIN_HASH}`;
        if (mode === 'advent') return `https://yu-scene.net${YUSCENE_ADVENT_PATH}${hash}`;
        // 手动点「🎡 转盘」必须直达转盘，不能被「日历未领 + 转盘已完成」的自动补漏逻辑劫持。
        if (mode === 'wheel') return `https://yu-scene.net/prize-wheel${hash}`;
        // 日历未领且转盘已完成时，流水线开 tab 到日历页（由 runClaim 的专用分支领取）。
        if (yusAdventInSeason() && !yusAdventDone() && yusceneWheelDone()) {
            return `https://yu-scene.net${YUSCENE_ADVENT_PATH}${hash}`;
        }
        const cached = getCachedEventPath(host);
        return cached
            ? `https://${host}${cached}${hash}`
            : `https://${host}/prize-wheel${hash}`;
    }
    if (host === '0dayfiles.net') {
        if (mode === 'xmas') return `https://0dayfiles.net${XMAS_ADVENT_PATH}${hash}`;
        return `https://0dayfiles.net/${attendanceDone() ? 'spin-wheel' : 'attendance'}${hash}`;
    }
    if (host === MSE_HOST) {
        if (mode === 'daily') return `https://${MSE_HOST}${MSE_DAILY_PATH}${hash}`;
        if (mode === 'advent') return `https://${MSE_HOST}${MSE_ADVENT_PATH}${hash}`;
        const path = mseDone('daily') ? MSE_ADVENT_PATH : MSE_DAILY_PATH;
        return `https://${MSE_HOST}${path}${hash}`;
    }
    if (host === 'retrotoon.world' && mode === 'advent') {
        return `https://retrotoon.world${RETRO_ADVENT_PATH}${hash}`;
    }
    if (host === 'nordicbytes.org' && mode === 'calendar') {
        return `https://nordicbytes.org${NORDIC_CALENDAR_PATH}${hash}`;
    }
    if (host === PG_HOST && mode === 'calendar') {
        return `https://${PG_HOST}${PG_CALENDAR_PATH}${hash}`;
    }
    if (host === FL_GIFT_HOST && mode === 'gift') {
        return `https://${FL_GIFT_HOST}${FL_GIFT_PATH}${hash}`;
    }
    if (host === IHD_HOST && mode === 'reel') return `https://${IHD_HOST}${IHD_REEL_PATH}${hash}`;
    const cfg = ALL_KNOWN_SITES[host];
    const handler = (cfg && cfg.handler) || 'unit3d';
    let path = (cfg && cfg.rewardPath) || '/';
    if (handler === 'unit3d' || handler === 'infinityhd') {
        const cached = getCachedEventPath(host);
        // 2026-12-12：长期跳过表里的活动（刮刮卡）不能作为开 tab 目标，否则又会被 302 弹到游戏页
        if (cached && !isEventPathSkipped(host, cached)) path = cached;
        else if (!cfg.rewardPath) path = '/events';
    }
    return `https://${host}${path}${hash}`;
};

function ensurePath(match, path, { hash = location.hash || CLAIM_HASH } = {}) {
    const p = location.pathname;
    const onPath = typeof match === 'function' ? match(p)
        : (match instanceof RegExp ? match.test(p) : p.includes(match));
    if (onPath) return null;
    location.href = location.origin + path + hash;
    return { status: 'navigating' };
}

const waitForEventArticles = (timeout = 15000) =>
    waitFor(() => document.querySelectorAll('article.events__prize').length > 0 || null, timeout, 200);

function locateClaimTarget() {
    const todayArt = findTodayArticle();
    if (!todayArt) return null;
    if (articleState(todayArt) !== 'unclaimed') return null;
    const form = todayArt.querySelector('form[action*="/claims"]');
    const btn = form?.querySelector('button') || todayArt.querySelector('button');
    if (btn && !btn.disabled) return { type: 'button', button: btn, form };
    return { type: 'unclaimed-no-button' };
}

function detectedToResult(d) {
    if (!d) return null;
    if (d.needLogin) return authResult();
    return ['maintenance', 'inactive', 'notopen'].includes(d.status) ? d : null;
}

/**
 * 页内自愈：当前页是从某个活动页跳过来的「游戏落地页」（不是奖励格）→ 长期跳过该活动。
 * 2026-12-12：samaritano.cc /events/14 → 302 → /raspadinha。
 * 旧逻辑只会反复 location.href 回 /events/14 → 又被弹回 /raspadinha → 反复登录 → 站点限制。
 * 判定用「来源文档 URL（document.referrer）+ 当前路径不在活动体系内」，
 * 不依赖任何语言相关的 DOM 标记。
 */
function detectPageLevelGameJump(base, hash) {
    const herePath = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (herePath === '/') return null;                                  // 首页不是游戏落地页
    if (ACTIVITY_PATH_RE.test(herePath) || ACTIVITY_LIST_RE.test(herePath)) return null; // 正常活动页
    if (LOGIN_PATH_RE.test(herePath) || ADMIN_PATH_RE.test(herePath)) return null;
    // 已知游戏落地页（探针层记下的 /raspadinha 之类）无条件按游戏页处理
    const knownLanding = getEventSkipLandings(HOST).includes(herePath);
    if (!knownLanding && ACTIVITYISH_PATH_RE.test(herePath)) return null; // 跳到别的活动页 → 不误判
    // 来源活动路径：优先 referrer（浏览器 302 会保留来源文档 URL）
    let srcPath = '';
    try { srcPath = (new URL(document.referrer || '').pathname || '').replace(/\/+$/, '') || ''; } catch (e) {}
    if (!ACTIVITY_PATH_RE.test(srcPath)) srcPath = '';
    if (!srcPath) {
        // referrer 不可用时的兜底：用缓存的候选活动路径
        const cached = getCachedEventPath(HOST);
        if (cached && ACTIVITY_PATH_RE.test(cached)) srcPath = cached.replace(/\/+$/, '');
    }
    if (!srcPath) return null;
    addEventSkipPath(HOST, srcPath, `跳转到游戏页 ${herePath}`);
    addEventSkipLanding(HOST, herePath);
    clearCachedEventPath(HOST);
    removePendingEvent(HOST, srcPath);
    log(`[Nav] ${HOST} ${srcPath} 跳到游戏页 ${herePath}，已长期跳过并回到 /events 领其他奖励`);
    location.href = `${base}/events${hash}`;
    return { status: 'navigating' };
}

async function navigateToUnit3DEventPage(cfg) {
    const hash = location.hash === DETECT_HASH ? DETECT_HASH : CLAIM_HASH;
    const base = location.origin;
    // 2026-12-12：/events/N 被浏览器 302 到站点自带的游戏页 → 长期跳过 + 回 /events 领其他活动
    const gameJump = detectPageLevelGameJump(base, hash);
    if (gameJump) return gameJump;
    function navGuard(path) {
        if (canNavigateTo(path)) return null;
        log(`[Nav] 检测到循环跳转 ${path}（30s 内 ≥3 次），放弃`);
        clearCachedEventPath(HOST);
        return { status: 'failed', message: `循环跳转 ${path}，giveaway 状态异常` };
    }
    function canNavigateTo(path) {
        const key = 'pt_nav_guard_' + HOST + '_' + path;
        const now = Date.now();
        let ts;
        try { ts = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (e) { ts = []; }
        if (!Array.isArray(ts)) ts = [];
        ts = ts.filter(t => typeof t === 'number' && now - t < 30000);
        if (ts.length >= 3) return false;
        ts.push(now);
        try { sessionStorage.setItem(key, JSON.stringify(ts)); } catch (e) {}
        return true;
    }
    const cached = getCachedEventPath(HOST);
    if (cached && ACTIVITY_PATH_RE.test(cached)) {
        // 2026-12-12：长期跳过表里的活动不再导航（否则又会被 302 弹到游戏页 → 反复登录 → 站点限制）
        if (getEventSkipPaths(HOST).includes(cached.replace(/\/+$/, '') || '/')) {
            log(`[Nav] ${HOST} ${cached} 已在长期跳过表，改走 /events 列表`);
            clearCachedEventPath(HOST);
            location.href = `${base}/events${hash}`;
            return { status: 'navigating' };
        }
        const bad = navGuard(cached);
        if (bad) return bad;
        location.href = `${base}${cached}${hash}`;
        return { status: 'navigating' };
    }
    if (cfg.rewardPath && ACTIVITY_LIST_RE.test(cfg.rewardPath) && location.pathname === cfg.rewardPath) {
        const listStatus = checkEventList(document, HOST);
        if (listStatus.paths && listStatus.paths.length > 0) {
            if (listStatus.paths.length > 1) setPendingEvents(HOST, listStatus.paths);
            const path = listStatus.paths[0];
            setCachedEventPath(HOST, path, 'remote-hint');
            const bad = navGuard(path);
            if (bad) return bad;
            location.href = `${base}${path}${hash}`;
            return { status: 'navigating' };
        }
        if (listStatus.status) return listStatus;
        return { status: 'skip', message: '列表页未找到今日活动' };
    }
    if (cfg.rewardPath && !ADMIN_PATH_RE.test(cfg.rewardPath)) {
        location.href = `${base}${cfg.rewardPath}${hash}`;
        return { status: 'navigating' };
    }
    const detected = await autoDetectRewardPath();
    const early = detectedToResult(detected);
    if (early) return early;
    if (detected && detected.path) {
        setCachedEventPath(HOST, detected.path, detected.source || 'local');
        location.href = `${base}${detected.path}${hash}`;
        return { status: 'navigating' };
    }
    return { status: 'skip', message: '未找到每日奖励活动页' };
}

function canSubmitAgain() {
    const key = 'pt_submit_guard_' + HOST + '_' + location.pathname;
    const now = Date.now();
    let arr;
    try { arr = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (e) { arr = []; }
    if (!Array.isArray(arr)) arr = [];
    arr = arr.filter(t => typeof t === 'number' && now - t < 60000);
    if (arr.length >= 3) return false;
    arr.push(now);
    try { sessionStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
    return true;
}

async function finishUnit3DClaim(form, button) {
    const modalText = document.querySelector('.swal2-title, .modal-title, .alert')?.textContent?.toLowerCase() || '';
    if (modalText.includes('not active') || modalText.includes('error')) {
        return { status: 'inactive', message: '页面已弹出活动未开放提示，取消提交' };
    }

    if (!canSubmitAgain()) {
        log(`[Unit3D] ${HOST} 提交过于频繁（60s 内 ≥3 次），熔断`);
        return { status: 'skip', message: '提交过于频繁，已熔断（60s 内 ≥3 次）' };
    }
    if (form) {
        try {
            const res = await submitFormSafe(form);
            if (res.ok) {
                const doc = new DOMParser().parseFromString(res.html, 'text/html');
                const msgs = messagesOf(findTodayArticle(doc, HOST));
                return { status: 'claimed', message: msgs.join('，') || '极速领取成功' };
            } else if (res.serverError) {
                return { status: 'notopen', message: res.serverError };
            }
        } catch (e) { log(`[Unit3D] 提交异常: ${e.message}`); }
    }
    try {
        if (form) form.submit(); else button.click();
    } catch (e) {
        return { status: 'failed', message: `提交失败：${e.message || e}` };
    }
    return { status: 'navigating' };
}

/** Unit3D 详情页公共前置判断：服务端隐藏提示 / giveaway 失效 */
function unit3dPagePrecheck(tag) {
    const errorCopy = document.getElementById('ERROR_COPY');
    if (errorCopy && errorCopy.textContent.includes('Event is not active')) {
        log(`[${tag}] 检测到服务端隐藏提示 Event is not active，终止重试`);
        clearCachedEventPath(HOST);
        removePendingEvent(HOST, location.pathname);
        return { status: 'notopen', message: '站点提示活动未激活（时间未到或已关闭）' };
    }
    const bodyText = (document.body?.innerText || '').toLowerCase();
    if (/giveaway\s+(?:is\s+)?not\s+active|no\s+longer\s+active|not\s+currently\s+active/i.test(bodyText)) {
        log(`[${tag}] 页面提示 giveaway 已失效`);
        clearCachedEventPath(HOST);
        removePendingEvent(HOST, location.pathname);
        return { status: 'inactive', message: 'giveaway is not active' };
    }
    return null;
}

const claimUnit3DEventPage = guardLogin(async () => {
    const pre = unit3dPagePrecheck('Unit3D');
    if (pre) return pre;
    if (isMaintenancePage(document.documentElement.outerHTML)) return { status: 'maintenance', message: '站点维护中' };

    await waitForEventArticles();
    const todayArt = findTodayArticle();
    const todayState = articleState(todayArt);

    if (todayState === 'claimed') {
        return { status: 'already', message: extractRewardText() || '今日已领取' };
    }
    if (todayState === 'future') {
        const msg = (todayArt.querySelector('.events__prize-message')?.textContent || '')
            .trim().replace(/\s+/g, ' ').replace(/✅/g, '').trim();
        return { status: 'notopen', message: `今日奖励尚未开放${msg ? `（${msg}）` : ''}` };
    }
    if (todayState === 'unclaimed') {
        const found = await waitFor(() => locateClaimTarget(), WAIT_BUTTON_TIMEOUT);
        if (!found) return { status: 'skip', message: '未找到领取按钮' };
        if (found.type === 'unclaimed-no-button') {
            const resolved = await waitFor(() => {
                if (!document.querySelector(SEL_UNCLAIMED)) {
                    return document.querySelector(SEL_CLAIMED) ? { type: 'claimed' } : null;
                }
                const hit = locateClaimTarget();
                return (hit && hit.type === 'button') ? hit : null;
            }, 8000, 200);
            if (resolved && resolved.type === 'claimed') {
                return { status: 'already', message: extractRewardText() || '今日已领取（服务端已处理）' };
            }
            if (resolved && resolved.type === 'button') return finishUnit3DClaim(resolved.form, resolved.button);
            return { status: 'skip', message: '按钮持续禁用，请稍后重试' };
        }
        return finishUnit3DClaim(found.form, found.button);
    }

    const allArticles = document.querySelectorAll('article.events__prize');
    const hasForm = !!document.querySelector('form[action*="/claims"]');
    if (allArticles.length === 0 && !hasForm) {
        clearCachedEventPath(HOST);
        return { status: 'skip', message: '未找到任何活动（页面可能已重定向）' };
    }
    if ([...allArticles].some(art => art.querySelector(SEL_FUTURE))) {
        return { status: 'notopen', message: '今日无活动安排（可能有未来活动）' };
    }
    if (!hasForm) return { status: 'inactive', message: '活动已全部过期' };
    return { status: 'skip', message: '未找到今日奖励' };
});

async function handleMultiEventClaim() {
    // 2026-12-12：长期跳过表里的活动（刮刮卡等非奖励格游戏）直接放弃，不再尝试领取
    if (isEventPathSkipped(HOST, location.pathname)) {
        log(`[MultiEvent] ${location.pathname} 在长期跳过表（刮刮卡类游戏），放弃该项`);
        clearCachedEventPath(HOST);
        removePendingEvent(HOST, location.pathname);
        return { status: 'notopen', message: '刮刮卡类游戏已跳过（不影响其他 /events）' };
    }
    const pre = unit3dPagePrecheck('MultiEvent');
    if (pre) return pre;

    await waitForEventArticles();
    await sleep(300);

    const todayArt = findTodayArticle();
    const todayState = articleState(todayArt);

    if (todayState === 'claimed') {
        const currentReward = extractRewardText();
        if (currentReward) addCollectedReward(HOST, location.pathname, currentReward);
        removePendingEvent(HOST, location.pathname);
        const remaining = getPendingEvents(HOST);
        if (remaining.length > 0) {
            const nextPath = remaining[0];
            log(`[MultiEvent] ${location.pathname} 完成，约 5 秒后前往 ${nextPath}`);
            setSiteStatus(HOST, { status: 'pending', message: `前往下一个：${nextPath}` });
            await sleep(5000 + Math.random() * 2000);
            location.href = location.origin + taskClaimPath(nextPath);
            return { status: 'navigating' };
        }
        clearPendingEvents(HOST);
        // 奖励保留到当日重置：后续单任务 tab 的结果不会再覆盖掉已领的多项奖励
        const rewardsList = Object.values(getCollectedRewards(HOST));
        return {
            status: 'already',
            message: rewardsList.length ? rewardsList.join('，') : (currentReward || '今日全部已领取'),
        };
    }
    if (todayState === 'future') {
        return { status: 'notopen', message: '今日奖励尚未开放' };
    }
    return claimUnit3DEventPage();
}

async function navigateToInfinityHDEventPage() {
    const hash = location.hash === DETECT_HASH ? DETECT_HASH : CLAIM_HASH;
    const base = location.origin;
    const findLinks = root => [...root.querySelectorAll('a[href*="/events/"]')]
        .filter(a => /Visit daily|earn BON|Daily Reward/i.test((a.textContent || '').replace(/\s+/g, ' ').trim()))
        .map(a => new URL(a.getAttribute('href'), base).href)
        .sort((a, b) => {
            const m1 = a.match(/\/events\/(\d+)/), m2 = b.match(/\/events\/(\d+)/);
            return (m1 && m2) ? +m1[1] - +m2[1] : a.length - b.length;
        });
    let links = findLinks(document);
    if (!links.length) {
        let res;
        try { res = await robustFetch(`${base}/`, { credentials: 'include' }, FETCH_TIMEOUT, 2); }
        catch (e) { return classifyFetchError(e, HOST); }
        // 先读 body 再单点判定，避免未登录被误判成 inactive
        let html = '';
        try { html = await res.text(); } catch (e) {}
        const bad = diagnoseResponse(res, html, HOST, '/');
        if (bad && bad.code !== 'HTTP_404' && bad.code !== 'HTML_404') return bad;
        links = findLinks(new DOMParser().parseFromString(html, 'text/html'));
    }
    if (!links.length) return { status: 'skip', message: '未找到每日奖励链接' };
    location.href = links[links.length - 1] + hash;
    return { status: 'navigating' };
}

const claimOnCzTeam = guardLogin(async () => {
    const nav = ensurePath('events.php', '/events.php', { hash: '' });
    if (nav) return nav;
    const h2 = document.querySelector('.gift-hero h2');
    if (h2 && /already opened/i.test(h2.textContent || '')) {
        return { status: 'already', message: buildCzMessage(gmGet(CZ_BALANCE_KEY, TTL_SNAPSHOT)) };
    }
    const found = await waitFor(() => {
        const btn = document.querySelector('button.gift-btn');
        if (btn && !btn.disabled) return { type: 'button', button: btn, form: btn.closest('form[action*="events.php"]') };
        if (document.querySelector('.gift-locked')) return { type: 'already' };
        if (document.querySelector('.gift-hero') && !document.querySelector('button.gift-btn')) return { type: 'already' };
        return null;
    }, WAIT_BUTTON_TIMEOUT);
    if (found && found.type === 'already') return { status: 'already', message: buildCzMessage(gmGet(CZ_BALANCE_KEY, TTL_SNAPSHOT)) };
    if (found && found.type === 'button') {
        const balance = getCzCurrentBalance();
        if (balance > 0) gmSet(CZ_BALANCE_KEY, balance);
        try { if (found.form) found.form.submit(); else found.button.click(); }
        catch (e) { return { status: 'failed', message: `提交失败：${e.message || e}` }; }
        return { status: 'navigating' };
    }
    return { status: 'skip', message: '未找到每日礼物按钮' };
});

async function handleSeedcoreBubble() {
    let area = document.getElementById('reward-area-unique');
    if (!area) {
        area = await waitFor(() => document.getElementById('reward-area-unique'), 800, 200);
        if (!area) {
            log('[SeedCore] 未检测到气泡礼物元素（站点已取消该功能），跳过');
            return { result: 'unavailable' };
        }
    }
    const today = getSiteToday('seedcore.net');
    try {
        for (let i = 0; i < sessionStorage.length; i++) {
            const k = sessionStorage.key(i);
            if (k && k.startsWith('claimed_') && k.includes(today)) return { result: 'already' };
        }
    } catch (e) {}
    const visibleArea = await waitFor(() => {
        const el = document.getElementById('reward-area-unique');
        if (!el) return null;
        const d = el.style.display;
        if (d && d !== 'none') return el;
        if (!d) {
            const computed = window.getComputedStyle(el).display;
            if (computed && computed !== 'none') return el;
        }
        return null;
    }, 3000, 200);
    if (!visibleArea) return { result: 'already' };
    const link = visibleArea.querySelector('a[onclick*="daily-claim-form"]');
    if (!link) return { result: 'unavailable' };
    const snapshot = getSeedcoreBalance();
    gmSet(SEEDCORE_BUBBLE_BEFORE, snapshot);
    try { sessionStorage.setItem(SEEDCORE_BUBBLE_BEFORE, JSON.stringify({ v: snapshot, ts: Date.now() })); } catch (e) {}
    try {
        link.click();
        // 先留位，后续 buildSeedcoreBubbleMessage() 会用余额差替换成具体奖励
        addCollectedReward(HOST, 'bubble', '气泡：已领取');
        return { result: 'claimed' };
    }
    catch (e) { return { result: 'unavailable' }; }
}

const claimOnSeedCore = guardLogin(async () => {
    if (document.getElementById('reward-area-unique')) {
        const bubble = await handleSeedcoreBubble();
        if (bubble.result === 'claimed') return { status: 'navigating' };
    }
    const nav = ensurePath(p => p === '/events/2', '/events/2');
    if (nav) return nav;
    await waitForEventArticles();
    const unclaimed = document.querySelector(SEL_UNCLAIMED);
    if (!unclaimed) {
        const parts = [];
        const rewardText = extractRewardText();
        if (rewardText) {
            parts.push(`日期：${rewardText}`);
            addCollectedReward(HOST, '/events/2', `日期：${rewardText}`);
        }
        const bubbleMsg = buildSeedcoreBubbleMessage();
        if (bubbleMsg) parts.unshift(bubbleMsg);
        return { status: 'already', message: parts.join(' · ') || '今日全部奖励已领取' };
    }
    const article = unclaimed.closest('article.events__prize') || unclaimed.closest('article');
    const form = article?.querySelector('form[action*="/claims"]');
    const btn = form?.querySelector('button');
    if (form && btn && !btn.disabled) {
        gmSet(SEEDCORE_DATE_BEFORE, getSeedcoreBalance());
        try { form.submit(); return { status: 'navigating' }; }
        catch (e) { return { status: 'failed', message: `提交日期表单失败：${e.message || e}` }; }
    }
    return { status: 'failed', message: '找到未领取标记但无按钮' };
});

const claimOnRetroToon = guardLogin(async () => {
    // 同一站点两个活动：签到在 /attendance.php，圣诞日历在 /advent.php。
    if (location.pathname.includes('advent.php')) return claimOnRetroToonAdvent();
    // 双保险：buildClaimUrl 已直接开在 /attendance.php；这里保证任何入口都落在签到页。
    // 保留 #pt-claim，让 POST 回执页仍被识别为脚本打开的领取 tab。
    const nav = ensurePath('attendance.php', '/attendance.php', { hash: CLAIM_HASH });
    if (nav) return nav;
    // 页面较大，等日历格或按钮渲染（最多 12s）；Security Error 回执页两者都没有，也要纳入等待条件。
    await waitFor(() => !!document.querySelector('.att-cal-cell') || !!findRetroToonClaimButton() || retroSecurityError(), 12000, 200);

    // 2026-12-12：CSRF 失效回执页没有 claim 按钮，绝不能当「已签到」；刷新换 token 重试一次。
    if (retroSecurityError()) {
        GM_deleteValue(RETROTOON_SUBMIT_KEY);
        if (retroCsrfRetryAllowed('attendance')) {
            log('[RetroToon] 签到回执为 Security Error，刷新页面换新 CSRF token 重试一次');
            setSiteStatus('retrotoon.world', { status: 'pending', message: '安全令牌失效，正在刷新重试签到...' });
            location.href = location.origin + '/attendance.php' + CLAIM_HASH;
            return { status: 'navigating', message: '安全令牌失效，刷新重试中...' };
        }
        return retroCsrfRetryResult('attendance', '签到');
    }

    // 唯一可靠判据：表单提交按钮在 = 今天还没签到，点它；按钮消失 = 已签到。
    // 站点 form 无 action，POST 回当前 /attendance.php，不会有 ?claimed=1，
    // 也不要靠日历格/文案去猜——那些是奖励展示，不是签到是否成功的开关。
    const claimBtn = findRetroToonClaimButton();
    if (!claimBtn) {
        const r = retroToonTodayClaimed();
        const attendReward = r.reward || extractRetroToonReward() || '';
        GM_setValue(RETRO_ATTEND_DONE_KEY, getSiteToday('retrotoon.world'));
        // 2026-12-14：签到奖励存独立键，面板签到行直接读它。
        // 此前签到/日历共用 host message，日历结果会覆盖签到的 398pts，
        // 面板第一行又把日历文案拼进来 → 日历奖励显示两次、签到数值丢失。
        if (attendReward) GM_setValue(RETRO_ATTEND_LAST_REWARD_KEY, attendReward);
        markRetroBothDoneIfComplete();
        // 2026-12-12：两项任务改为「关闭签到 tab → 再开日历 tab」严格串行。
        // 旧版在这里同页 location.href 跳 /advent.php，随后串行器又开一个日历 tab，
        // 两个标签各自刷新页面会轮换 CSRF token，互相顶掉导致 Security Error。
        return { status: 'already', message: attendReward || '今日已领取' };
    }

    // 只在 60 秒内挡住回执页瞬间重复提交；超时后允许再点，避免一次失败就永久卡死。
    const last = Number(gmGet(RETROTOON_SUBMIT_KEY, 0, 0)) || 0;
    if (last && Date.now() - last < RETROTOON_RETRY_MS) {
        return { status: 'pending', message: '签到请求已提交，等待页面确认...' };
    }
    gmSet(RETROTOON_SUBMIT_KEY, Date.now());
    try { claimBtn.click(); return { status: 'navigating' }; }
    catch (e) { GM_deleteValue(RETROTOON_SUBMIT_KEY); return { status: 'failed', message: `点击失败：${e.message || e}` }; }
});

// 2026-12-14：DigitalCore 已改 Nuxt SPA（data-ssr=false，__nuxt 空壳），
// 积分/周期全靠 JS 异步渲染，DOM 文本时而落在「Points:」字样与数字之间，
// 旧逻辑抓空后默认「已登录」冒充 claimed，写进 dailyOnce 缓存整天复读。
// 用户抓包证实：GET /api/v1/status 返回 user.dailyLoginBonusStatus，
// 与 dirtybytes 同源同接口（DIRTYBYTES_STATUS 已有同款解析）——改为 API 优先。
const DC_STATUS_API = 'https://digitalcore.club/api/v1/status?timeSinceLastCheck=1';
async function dcApiStatus() {
    try {
        const res = await robustFetch(DC_STATUS_API, { timeout: 8000 }, 0, 1);
        if (looksLikeLoginResponse(res) || res.status === 401 || res.status === 403) return authResult();
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `API HTTP ${res.status}` };
        let data;
        try { data = JSON.parse(await res.text()); } catch (e) { return { status: 'failed', message: 'API 返回非 JSON' }; }
        const bonus = data?.user?.dailyLoginBonusStatus;
        if (!bonus) return { status: 'skip', message: '未找到每日登录奖励数据' };
        const { streak = 0, cycleDay = 0, daysInCycle = 7, nextPoints = 0, progressPercent = 0 } = bonus;
        if (bonus.claimedToday) {
            const t = parseDirtyBytesLastClaim(bonus.lastClaim);
            const last = t ? fmtClock(t.getTime()) : '今日';
            // 与点余额站一致，把本周积分留档；数字来自服务端，不再依赖 DOM 渲染时机。
            const weekly = Number(bonus.weeklyTotal);
            if (Number.isFinite(weekly) && weekly > 0) gmSet(DC_POINTS_KEY, weekly);
            return { status: 'claimed', message: `连续 ${streak} 天 · 周期 ${cycleDay}/${daysInCycle} · 进度 ${progressPercent}% · 下次 +${nextPoints}p · 上次 ${last}` };
        }
        return { status: 'available', message: `待登录发放 · 连续 ${streak} 天 · 下次 +${nextPoints}p` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
async function doDigitalCoreClaim() {
    // 2026-12-14：旧版 SPA DOM 解析抓空时把「已登录」当 claimed 写进 dailyOnce 24h 缓存，
    // 之后每次开 tab 都在本行短路，权威 API 永远跑不到（05:09/05:27 日志现象）。
    // 识别这种无证据的坏文案 → 清 once 键自愈，让下面的 API 重新判定。
    if (dailyOnceDone('digitalcore.club')) {
        const cached = dailyOnceCached('digitalcore.club');
        const bad = !cached.message || /^已登录$/.test(cached.message);
        if (!bad) return cached;
        GM_deleteValue(dailyOnceDoneKey('digitalcore.club'));
        GM_deleteValue(dailyOnceMsgKey('digitalcore.club'));
    }
    // API 优先：服务端 claimedToday 是权威判据，不受 SPA 渲染时序影响。
    const api = await dcApiStatus();
    if (!['skip', 'failed'].includes(api.status)) return api;
    // API 不可用才回退 DOM：等真实数字落地，waitFor 超时返回 null（不抛错），必须显式判空。
    try {
        const ready = await waitFor(() => {
            const t = document.body.innerText || '';
            return /Points:\s*[\d,.]+/i.test(t)
                || /Day\s*\d+\s*of\s*7/i.test(t)
                || /[\d,]+p\s*weekly total/i.test(t);
        }, 8000);
        if (!ready) return { status: 'failed', message: '页面积分尚未渲染，暂无法确认签到状态' };
        const bodyText = document.body.innerText || '';
        let msg = '已登录';
        const pointsMatch = bodyText.match(/Points:\s*([\d,.]+)/i);
        const streakMatch = bodyText.match(/Day\s*(\d+)\s*of\s*7/i);
        const weeklyMatch = bodyText.match(/([\d,]+)p\s*weekly total/i);
        if (pointsMatch) {
            const currentPoints = parseFloat(pointsMatch[1].replace(/,/g, ''));
            const lastPoints = gmGet(DC_POINTS_KEY, TTL_DC_POINTS) || 0;
            let pointsMsg = `Points: ${pointsMatch[1]}`;
            if (lastPoints > 0 && currentPoints > lastPoints) pointsMsg += ` (+${(currentPoints - lastPoints).toFixed(2)})`;
            gmSet(DC_POINTS_KEY, currentPoints);
            if (streakMatch) pointsMsg = `Day ${streakMatch[1]} of 7 · ${pointsMsg}`;
            msg = pointsMsg;
        } else if (weeklyMatch) {
            msg = `本周奖励: ${weeklyMatch[1]}p`;
        }
        // 抓不到任何奖励证据时不再冒充 claimed——否则写进 dailyOnce 24h 缓存，
        // 之后整天都复读「已登录」且不再解析（12-14 05:09 的日志现象）。
        if (msg === '已登录') return { status: 'failed', message: '页面已打开但未读到积分，暂不判定已领' };
        return { status: 'claimed', message: msg };
    } catch (e) {
        return { status: 'failed', message: e.name === 'AbortError' ? '请求超时' : `网络错误：${e.message || e}` };
    }
}

function parseDirtyBytesLastClaim(str) {
    if (!str) return null;
    const m = String(str).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
    if (!m) return null;
    const t = new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}+08:00`);
    return isNaN(t.getTime()) ? null : t;
}
const claimOnDirtyBytes = guardLogin(DIRTYBYTES_STATUS);

const claimOn0DayFilesAttendance = guardLogin(async () => {
    const storedReward = sessionStorage.getItem('pt_0df_attendance_reward');
    if (storedReward) {
        sessionStorage.removeItem('pt_0df_attendance_reward');
        markAttendanceConfirmed();
        GM_setValue(ATTENDANCE_LAST_REWARD_KEY, storedReward);
        return { status: 'claimed', message: `本次签到：${storedReward}` };
    }
    const doneEl = document.querySelector('.attendance-dot-done');
    if (doneEl && doneEl.offsetParent !== null) {
        const streakMatch = doneEl.textContent.match(/Day\s*(\d+)/i);
        const msg = streakMatch ? `今日已签到 · 连续 ${streakMatch[1]} 天` : '今日已签到';
        markAttendanceConfirmed();
        if (!GM_getValue(ATTENDANCE_LAST_REWARD_KEY, '')) {
            const todayCell = document.querySelector('.attendance-day--done.attendance-day--is-today') || document.querySelector('.attendance-day--is-today');
            const chipText = todayCell && todayCell.textContent.match(/\+([\d,]+)/);
            if (chipText) GM_setValue(ATTENDANCE_LAST_REWARD_KEY, `${chipText[1]} BON`);
        }
        return { status: 'already', message: msg };
    }
    const todayBtn = document.querySelector('.attendance-today__button');
    const btn = todayBtn || document.querySelector('.attendance-dot-btn');
    if (!btn) {
        const todayForm = document.querySelector('.attendance-today__form');
        if (!todayForm) {
            markAttendanceConfirmed();
            return { status: 'already', message: '今日已签到' };
        }
        try {
            if (typeof todayForm.requestSubmit === 'function') todayForm.requestSubmit();
            else todayForm.submit();
            return { status: 'navigating' };
        } catch (e) { return { status: 'skip', message: '未找到签到按钮' }; }
    }
    let rewardStr = '';
    if (todayBtn) {
        const match = (todayBtn.textContent || '').match(/\+([\d,]+)\s*BON/i);
        if (match) rewardStr = `${match[1]} BON`;
    }
    const form = btn.closest('form');
    try {
        if (rewardStr) sessionStorage.setItem('pt_0df_attendance_reward', rewardStr);
        if (form && typeof form.requestSubmit === 'function') form.requestSubmit();
        else btn.click();
    } catch (e) {
        sessionStorage.removeItem('pt_0df_attendance_reward');
        return { status: 'failed', message: `签到点击失败：${e.message || e}` };
    }
    const result = await waitFor(() => {
        const doneElAfter = document.querySelector('.attendance-dot-done');
        if (doneElAfter && doneElAfter.offsetParent !== null) return { type: 'done' };
        if (!document.querySelector('.attendance-today__form') && !document.querySelector('.attendance-dot-form')) return { type: 'formGone' };
        return null;
    }, 5000);
    if (result) {
        markAttendanceConfirmed();
        if (rewardStr) GM_setValue(ATTENDANCE_LAST_REWARD_KEY, rewardStr);
        sessionStorage.removeItem('pt_0df_attendance_reward');
        return { status: 'claimed', message: rewardStr ? `本次签到：${rewardStr}` : '签到成功' };
    }
    if (rewardStr) {
        GM_setValue(ATTENDANCE_LAST_REWARD_KEY, rewardStr);
        return { status: 'claimed', message: `本次签到：${rewardStr}（刷新中）` };
    }
    return { status: 'timeout', message: '签到结果超时，请手动确认' };
});

const claimOn0DayFilesSpinWheel = guardLogin(async () => {
    const root = await waitFor(() => document.querySelector('[x-data^="spinWheel"]'), 5000);
    if (!root) return { status: 'skip', message: '未找到转盘组件（页面结构可能已变化）' };
    const data = await waitFor(() => W.Alpine?.$data?.(root), 8000);
    if (!data) return { status: 'skip', message: 'Alpine 数据未就绪' };
    await waitFor(() => data.config && data.config.next !== undefined, 5000);
    const nextSec = data.next;
    if (nextSec && nextSec * 1000 > Date.now() + 30 * 1000) {
        const nextMs = saneNextTs(nextSec * 1000);
        GM_setValue(SPINWHEEL_NEXT_KEY, nextMs);
        return { status: 'already', message: cooldownText(GM_getValue(SPINWHEEL_LAST_REWARD_KEY, '未知') || '未知', nextMs) };
    }
    const btn = document.querySelector('.sw-hub') || document.querySelector('form button.sw-btn');
    if (!btn) return { status: 'skip', message: '未找到 Spin 按钮' };
    if (btn.disabled) return { status: 'skip', message: 'Spin 按钮当前禁用' };
    try { if (typeof data.spin === 'function') data.spin(); else btn.click(); }
    catch (e) { return { status: 'failed', message: `触发 Spin 失败：${e.message || e}` }; }
    const result = await waitFor(() => data.result || (data.error ? { __err: data.error } : null), 20000);
    if (data.next) GM_setValue(SPINWHEEL_NEXT_KEY, saneNextTs(data.next * 1000));
    if (!result) return { status: 'failed', message: '旋转后未等到结果' };
    if (result.__err) return { status: 'failed', message: `服务端返回：${result.__err}` };
    const reward = result.nothing ? 'Nothing' : (result.label || '未知奖励');
    GM_setValue(SPINWHEEL_LAST_REWARD_KEY, reward);
    return { status: result.nothing ? 'empty' : 'claimed', message: `本次：${reward}${result.golden ? ' ★ Golden' : ''}` };
});

// 0DayFiles 圣诞倒数礼物：/holidays/christmas 上每天一扇门，表单 POST 到
// /holidays/christmas/advent。按站点规则礼物在 UTC 00:00 重置，所以直接用 UTC 日期做当日锁。
const XMAS_ADVENT_PATH = '/holidays/christmas';
const xmasUtcDay = () => new Date().toISOString().slice(0, 10);
// 站点公告：12 月 1–27 日开放；非活动季不定时开无意义的领取标签。
const xmasInSeason = () => { const d = new Date(); return d.getUTCMonth() === 11 && d.getUTCDate() <= 27; };
const xmasDone = () => dayDone(XMAS_LAST_DATE_KEY, '0dayfiles.net', xmasUtcDay());
function findXmasAdventForm() {
    const forms = [...document.querySelectorAll('form[action*="/holidays/christmas/advent"]')];
    return forms.find(f => /Unwrap|open|gift/i.test(f.textContent || '') || f.querySelector('.xm-gift__open')) || forms[0] || null;
}
function xmasLitCount() {
    const el = document.querySelector('.xm-advent__count b');
    const n = el ? parseInt(el.textContent.trim(), 10) : NaN;
    return Number.isFinite(n) ? n : null;
}
function xmasAlertText() {
    const alerts = document.querySelector('.alerts');
    return alerts ? ((alerts.innerText || alerts.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 160)) : '';
}
const claimOn0DayFilesXmas = guardLogin(async () => {
    const nav = ensurePath('holidays/christmas', XMAS_ADVENT_PATH, { hash: CLAIM_HASH });
    if (nav) return nav;

    // 表单 POST 后服务端会重定向回本页面；用 sessionStorage 记住提交前的点灯数，跨跳转确认结果。
    let pending = '';
    try { pending = sessionStorage.getItem(XMAS_PENDING_SESSION) || ''; sessionStorage.removeItem(XMAS_PENDING_SESSION); } catch (e) {}
    if (pending) {
        const before = parseInt(pending.split('|')[0], 10) || 0;
        const lit = xmasLitCount();
        const form = findXmasAdventForm();
        const alertText = xmasAlertText();
        const successAlert = !!alertText && !/already|claimed|tomorrow|明日|已领/i.test(alertText)
            && /unwrap|opened|received|bonus|\bbon\b|gift/i.test(alertText);
        if (alertText && /already|claimed|tomorrow|明日|已领/i.test(alertText)) {
            markDayDone(XMAS_LAST_DATE_KEY, '0dayfiles.net', xmasUtcDay());
            bumpRetryFail(XMAS_ATTEMPT_KEY);
            return { status: 'already', message: `圣诞礼物：${alertText}` };
        }
        if ((lit !== null && lit > before) || (!form && lit !== null && lit > 0) || successAlert) {
            markDayDone(XMAS_LAST_DATE_KEY, '0dayfiles.net', xmasUtcDay());
            GM_setValue(XMAS_LAST_REWARD_KEY, alertText || `第 ${lit} 扇门已点亮`);
            return { status: 'claimed', message: alertText ? `圣诞礼物：${alertText}` : `圣诞礼物已领取 · 已点亮 ${lit}/24` };
        }
        bumpRetryFail(XMAS_ATTEMPT_KEY);
        return { status: 'failed', message: alertText ? `提交后未确认：${alertText}` : '提交后未确认礼物状态，请手动检查' };
    }

    if (xmasDone()) return { status: 'already', message: '今日圣诞礼物已领取' };
    await waitFor(() => document.querySelector('.xm-advent, .xm-gift, .xm-advent__count'), 8000, 200);
    const lit = xmasLitCount();
    const form = findXmasAdventForm();
    if (!form) {
        if (lit !== null && lit > 0) {
            markDayDone(XMAS_LAST_DATE_KEY, '0dayfiles.net', xmasUtcDay());
            return { status: 'already', message: `今日圣诞礼物已领取 · 已点亮 ${lit}/24` };
        }
        return { status: 'notopen', message: '圣诞礼物入口今日未开放' };
    }
    const btn = form.querySelector('.xm-gift__open, button[type="submit"], input[type="submit"]');
    if (!btn) return { status: 'skip', message: '找到礼物表单但没有领取按钮' };
    if (btn.disabled) return { status: 'already', message: '礼物按钮已禁用，可能已领取' };
    try {
        sessionStorage.setItem(XMAS_PENDING_SESSION, `${lit || 0}|${Date.now()}`);
        if (typeof form.requestSubmit === 'function') form.requestSubmit(btn);
        else btn.click();
    } catch (e) {
        try { sessionStorage.removeItem(XMAS_PENDING_SESSION); } catch (e2) {}
        return { status: 'failed', message: `提交礼物失败：${e.message || e}` };
    }
    bumpRetryFail(XMAS_ATTEMPT_KEY);
    return { status: 'navigating' };
});

function parseYusceneNextTs(statusText, nextTime) {
    const dayMatch = nextTime.match(/(\d+)\s*天/);
    const hourMatch = nextTime.match(/(\d+)\s*小时/);
    const minMatch = nextTime.match(/(\d+)\s*分钟/);
    if (dayMatch || hourMatch || minMatch) {
        const days = dayMatch ? parseInt(dayMatch[1], 10) : 0;
        const hours = hourMatch ? parseInt(hourMatch[1], 10) : 0;
        const mins = minMatch ? parseInt(minMatch[1], 10) : 0;
        return Date.now() + ((days * 24 + hours) * 3600 + mins * 60) * 1000;
    }
    const absMatch = statusText.match(/\((.+?)\)/);
    if (!absMatch) return 0;
    const m = absMatch[1].match(/(\d+)\s*(?:([A-Za-z]{3})[a-z]*|(\d+)月),?\s*(\d+):(\d+)/);
    if (!m) return 0;
    const month = m[2] ? MONTH_INDEX[m[2].toLowerCase()] : (parseInt(m[3], 10) - 1);
    if (month === undefined || month === null || isNaN(month) || month < 0 || month > 11) return 0;
    const now = new Date();
    let year = now.getFullYear();
    if (month < now.getMonth()) year++;
    return new Date(year, month, parseInt(m[1], 10), parseInt(m[4], 10), parseInt(m[5], 10)).getTime();
}

const claimOnYusceneSpinWheel = guardLogin(async () => {
    if (isMaintenanceBody('.pw__status')) return { status: 'maintenance', message: '站点维护中 (503)' };
    const statusEl = await waitFor(() => document.querySelector('.pw__status'), 8000);
    if (!statusEl) return { status: 'skip', message: '未找到转盘组件（页面结构可能已变化）' };
    if (document.querySelector('.pw__rotor.is-spinning')) {
        await waitFor(() => !document.querySelector('.pw__rotor.is-spinning'), 15000);
        await sleep(500);
    }
    const statusText = document.querySelector('.pw__status')?.textContent?.trim() || '';
    const lastText = document.querySelector('.pw__status--last')?.textContent?.trim() || '';
    const reward = (lastText.match(/Last spin:\s*(.+?)\s*—/) || [])[1]?.trim() || '';
    const isNothing = /nothing/i.test(reward);
    const nextTime = (statusText.match(/Next spin available\s+(.+?)\s*\(/) || [])[1] || '';
    const nextTs = parseYusceneNextTs(statusText, nextTime);
    GM_setValue(YUSCENE_SPIN_NEXT_KEY, saneNextTs(nextTs));
    if (nextTs && nextTs > Date.now() + 30 * 1000) {
        return {
            status: 'already',
            message: `${reward ? `本次：${reward} · ` : ''}冷却中 · 下次：${fmtNext(nextTs)}（约 ${remainMin(nextTs)} 分钟后）`,
            nextTs,
        };
    }
    if (!nextTs && /Next spin available/i.test(statusText)) {
        return { status: 'already', message: `${reward ? `本次：${reward} · ` : ''}冷却中 · 下次：${nextTime || '未知'}` };
    }
    let spinTarget = document.querySelector('button.pw__go')
        || [...document.querySelectorAll('button')].find(b => /^spin$/i.test(b.textContent.trim()));
    if (!spinTarget) spinTarget = document.querySelector('.pw__hub') || document.querySelector('.pw__stage');
    if (!spinTarget) {
        return {
            status: isNothing ? 'empty' : 'already',
            message: `${reward ? `本次：${reward}` : '已领取'}${nextTime ? ` · 下次：${nextTime}` : ''}`,
        };
    }
    try {
        const form = spinTarget.closest('form');
        if (form && typeof form.requestSubmit === 'function') form.requestSubmit();
        else if (form && typeof form.submit === 'function') form.submit();
        else {
            const rect = spinTarget.getBoundingClientRect();
            const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
            const evtOpts = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y, button: 0 };
            spinTarget.dispatchEvent(new MouseEvent('pointerdown', evtOpts));
            spinTarget.dispatchEvent(new MouseEvent('mousedown', evtOpts));
            spinTarget.dispatchEvent(new MouseEvent('pointerup', evtOpts));
            spinTarget.dispatchEvent(new MouseEvent('mouseup', evtOpts));
            spinTarget.click();
        }
        log('[YuScene] 已触发点击/表单提交，等待旋转…');
        const started = await waitFor(() => document.querySelector('.pw__rotor.is-spinning'), 5000);
        if (started) {
            await waitFor(() => !document.querySelector('.pw__rotor.is-spinning'), 20000);
            await sleep(1000);
        }
        const newLastText = document.querySelector('.pw__status--last')?.textContent?.trim() || '';
        const newReward = (newLastText.match(/Last spin:\s*(.+?)\s*—/) || [])[1]?.trim() || '';
        return {
            status: /nothing/i.test(newReward) ? 'empty' : 'claimed',
            message: newReward ? `本次：${newReward}` : '转盘已执行',
        };
    } catch (e) {
        return { status: 'failed', message: `点击旋转按钮失败：${e.message || e}` };
    }
});

// ---- yu-scene.net /events/10 降临节日历（原生表单 POST /events/10/claims，_token）----
// 抓包/页面：<li class="door door--today ..."> 内含 form[action="/events/10/claims"] POST，
// 隐藏字段 _token；领取后当天门变 door--opened（door--just-opened），.door__amount 显示奖励。
// 无 JSON API，也不点按钮；以门状态为准，提交后必须回读确认当天门变 opened。
// ---- infinityhd.net /events/4 圣诞日历 reel（POST /events/4/claims，x-csrf-token）----
// 页面是 UNIT3D 的 reel：div#reel[data-reel] 内是 HTML 实体编码的 JSON，days[] 用
// state=today/open/locked 标当天；form#reel-form 的 _token 即 x-csrf-token。
// 领取回执为 JSON：{"bon":4000,"fl_tokens":0,"film":{"title":"Holiday Inn",...}}。
const IHD_HOST = 'infinityhd.net';
const IHD_REEL_PATH = '/events/4';
const IHD_REEL_COOLDOWN = 30 * MIN;
const ihdReelToday = () => getSiteToday(IHD_HOST);
const ihdReelInSeason = () => {
    const p = ihdReelToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 25;
};
// 2026-12-26 实测 /events/4：25 天全部 state=open、nextIn=null，本季已完结
const ihdReelSeasonEnded = () => annualSeasonEnded(IHD_HOST, 12, 25);
const ihdReelDone = () => dayDone(IHD_REEL_LAST_DATE_KEY, IHD_HOST, ihdReelToday());
const ihdReelCooling = () => isCooling(IHD_REEL_ATTEMPT_KEY, IHD_REEL_COOLDOWN);

function ihdReelFormatReward(data) {
    if (!data) return '';
    const bits = [];
    const bon = Number(data.bon || data.bonus || 0);
    const fl = Number(data.fl_tokens || data.fl || 0);
    if (bon > 0) bits.push(`${bon} 魔力`);
    if (fl > 0) bits.push(`${fl} 免费令`);
    const film = data.film;
    if (film && (film.title || film.name)) bits.push(String(film.title || film.name).trim());
    return bits.join(' · ');
}

function ihdReelParse(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const reel = doc.querySelector('#reel[data-reel]');
    const form = doc.querySelector('#reel-form');
    const tokenEl = form && form.querySelector('input[name="_token"]');
    const action = form ? (form.getAttribute('action') || '') : '';
    let data = null;
    if (reel) { try { data = JSON.parse(reel.getAttribute('data-reel') || ''); } catch (e) {} }
    const days = (data && Array.isArray(data.days)) ? data.days : [];
    const todayDay = days.find(d => d && d.state === 'today');
    const openCount = days.filter(d => d && d.state === 'open').length;
    return {
        hasReel: !!reel,
        days: days.length,
        day: todayDay ? Number(todayDay.n) : 0,
        openable: !!todayDay,
        token: tokenEl ? (tokenEl.value || '').trim() : '',
        action,
        claimUrl: (data && data.claimUrl) || action,
        reward: ihdReelFormatReward(todayDay || {}),
        openCount,
        alreadyInPage: !todayDay && openCount > 0,
    };
}

async function ihdReelRead() {
    if (HOST === IHD_HOST && location.pathname === IHD_REEL_PATH) {
        return { html: document.documentElement.outerHTML };
    }
    const res = await robustFetch(`https://${IHD_HOST}${IHD_REEL_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': `https://${IHD_HOST}/`,
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return { html };
}

async function ihdReelPost(token, url) {
    const target = /^https?:\/\//i.test(url || '') ? url : `https://${IHD_HOST}${IHD_REEL_PATH}/claims`;
    return robustFetch(target, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Origin': `https://${IHD_HOST}`,
            'Referer': `https://${IHD_HOST}${IHD_REEL_PATH}`,
            'X-CSRF-TOKEN': token,
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        data: '',
        timeout: 15000,
    }, 0, 2);
}

async function ihdReelClaim() {
    if (ihdReelSeasonEnded()) return { status: 'skip', message: '圣诞日历：本季已结束，明年 12 月再开' };
    if (!ihdReelInSeason()) return { status: 'notopen', message: '圣诞日历未开放（12 月 1–25 日）' };
    if (ihdReelDone()) {
        const reward = GM_getValue(IHD_REEL_LAST_REWARD_KEY, '');
        return { status: 'already', message: `圣诞日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    if (ihdReelCooling()) return { status: 'skip', message: '圣诞日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    const page = await ihdReelRead();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    const st = ihdReelParse(page.html);
    log(`[IhdReel] day=${st.day} openable=${st.openable} openCount=${st.openCount} token=${!!st.token}`);
    if (!st.hasReel) return { status: 'skip', message: '未找到圣诞日历（页面结构可能已变化）' };
    if (st.alreadyInPage && !st.openable) {
        markDayDone(IHD_REEL_LAST_DATE_KEY, IHD_HOST, ihdReelToday());
        return { status: 'already', message: '圣诞日历：今日已领（页面格子已开启）' };
    }
    if (!st.openable) return { status: 'notopen', message: '今日门尚未开放' };
    if (!st.token) return { status: 'failed', message: '未找到 CSRF Token（reel 表单）' };
    bumpRetryFail(IHD_REEL_ATTEMPT_KEY);
    try {
        let res = await ihdReelPost(st.token, st.claimUrl);
        if (res.status === 419 || res.status === 403) {
            const again = await ihdReelRead();
            if (!again.auth && !again.error && !again.maintenance) {
                const st2 = ihdReelParse(again.html);
                if (st2.token) res = await ihdReelPost(st2.token, st2.claimUrl);
            }
        }
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        const raw = (await res.text()).trim();
        let out = null;
        try { if (raw) out = JSON.parse(raw); } catch (e) {}
        const reward = ihdReelFormatReward(out);
        // PDF 回执含 bon/fl_tokens/film，直接判成功；空回执才回读页面确认当天格开启。
        let confirmed = !!out && (out.bon != null || out.fl_tokens != null || out.film != null
            || out.ok === true || out.success === true);
        if (out && out.error) return { status: 'failed', message: `领取失败：${out.message || out.error}` };
        if (!confirmed) {
            const after = await ihdReelRead();
            if (after.auth) return authResult('会话已过期，需要重新登录');
            if (!after.error && !after.maintenance) {
                const st2 = ihdReelParse(after.html);
                if (!st2.openable && st2.openCount > 0) confirmed = true;
            }
        }
        if (!confirmed) return { status: 'failed', message: `提交后未确认领取结果${raw ? `：${raw.slice(0, 160)}` : ''}` };
        const shown = reward || `第 ${st.day} 天礼物`;
        markDayDone(IHD_REEL_LAST_DATE_KEY, IHD_HOST, ihdReelToday());
        GM_setValue(IHD_REEL_LAST_REWARD_KEY, shown);
        bumpRetryFail(IHD_REEL_ATTEMPT_KEY);
        return { status: 'claimed', message: `圣诞日历：已领取 ${shown}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const ihdReelProbe = () => ihdReelClaim();
const claimOnIhdReel = guardLogin(ihdReelProbe);

const YUSCENE_ADVENT_PATH = '/events/10';
const YUSCENE_ADVENT_COOLDOWN = 30 * MIN;
const yusAdventToday = () => getSiteToday('yu-scene.net');
const yusAdventInSeason = () => {
    // 2026-12-25 实测：日历延长到 12/31（25 圣诞节、26–30 待解锁、31 跨年夜），并非 12/24 截止。
    const p = yusAdventToday().split('-').map(Number);
    return p[1] === 12 && p[2] >= 1 && p[2] <= 31;
};
// 只认「站点当天日期」写入的日期键。
// 旧版两套兜底都会跨日误报「已领」：① 24h 内的 already 子状态被当成今天；
// ② markDayDone() 把服务端日号 #dN 写进日期键，dayDone() 在 36h TTL 内仍把它当当前日。
// 本站时区按 Asia/Shanghai，与页面 data-today 一致；日号只用于提交/核对，不作日期键。
const yusAdventDone = () => GM_getValue(YUSCENE_ADVENT_LAST_DATE_KEY, '') === yusAdventToday();
const yusAdventCooling = () => isCooling(YUSCENE_ADVENT_ATTEMPT_KEY, YUSCENE_ADVENT_COOLDOWN);
function yusAdventParse(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const doors = [...doc.querySelectorAll('li.door')];
    // 2026-12-12 实测：领取后站点移除 door--today / door--just-opened，12 号门只剩
    // class="door door--opened door--bon theme-blue"，所以旧逻辑解析成 day=0/opened=false
    // 并报「今日门未开放」，面板恒显示未领。页面 section.advent[data-today] 是服务端权威日期。
    const scene = doc.querySelector('.advent[data-today], [class~="advent"][data-today]');
    const serverToday = scene ? (scene.getAttribute('data-today') || '').trim() : '';
    const todayDoor = doors.find(d => /door--today\b/.test(d.className));
    const openedToday = doors.find(d => /door--opened\b/.test(d.className)
        && /\bdoor--just-opened\b/.test(d.className));
    const doorNum = d => Number(((d && d.querySelector('.door__num')?.textContent) || '').trim()) || 0;
    const serverDayM = /^(\d{4})-12-(\d{1,2})$/.exec(serverToday);
    const localBits = yusAdventToday().split('-').map(Number);
    const localDay = localBits[1] === 12 ? localBits[2] : 0;
    const dayNum = doorNum(todayDoor) || doorNum(openedToday)
        || (serverDayM ? +serverDayM[2] : 0) || localDay || 0;
    const dayDoor = dayNum ? doors.find(d => doorNum(d) === dayNum) : null;
    const openedForDay = dayNum ? doors.find(d => /door--opened\b/.test(d.className)
        && doorNum(d) === dayNum) : null;
    // 领取表单可能挂在 today 门或按日号定位的门；站点改 class 时兜底取日历内唯一表单。
    const form = (todayDoor && todayDoor.querySelector('form[action*="/claims"]'))
        || (dayDoor && dayDoor.querySelector('form[action*="/claims"]'))
        || doc.querySelector('.advent form[action*="/claims"], li.door form[action*="/claims"]');
    const tokenEl = form && form.querySelector('input[name="_token"]');
    const metaToken = doc.querySelector('meta[name="csrf-token"]');
    const token = tokenEl ? (tokenEl.value || '').trim()
        : (metaToken ? (metaToken.getAttribute('content') || '').trim() : '');
    const rewardOf = door => {
        if (!door) return '';
        const amount = (door.querySelector('.door__amount')?.textContent || '').trim();
        const label = (door.querySelector('.door__prize-label')?.textContent || '').trim();
        return amount ? `${amount}${label ? ` ${label}` : ''}`.trim() : '';
    };
    return {
        hasCalendar: doors.length > 0,
        day: dayNum,
        openable: !!form && !!token && !openedForDay && !openedToday,
        token: token,
        action: form ? (form.getAttribute('action') || '') : `${YUSCENE_ADVENT_PATH}/claims`,
        opened: !!(openedForDay || openedToday),
        rewardText: rewardOf(openedForDay || openedToday),
        serverToday,
    };
}
async function yusAdventRead() {
    if (HOST === 'yu-scene.net' && location.pathname === YUSCENE_ADVENT_PATH) {
        return { html: document.documentElement.outerHTML };
    }
    const res = await robustFetch(`https://yu-scene.net${YUSCENE_ADVENT_PATH}`, {
        credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Referer': 'https://yu-scene.net/',
        },
        timeout: 15000,
    }, 0, 1);
    if (loginRedirected(res) || res.status === 401 || res.status === 403) return { auth: true };
    if (res.status >= 500) return { maintenance: true, status: res.status };
    if (!res.ok) return { error: `日历页读取失败 (HTTP ${res.status})` };
    const html = await res.text();
    if (looksLikeLoginHtml(html)) return { auth: true };
    return { html };
}
async function yusAdventPost(token, action) {
    const url = /^https?:\/\//i.test(action) ? action : `https://yu-scene.net${action || YUSCENE_ADVENT_PATH + '/claims'}`;
    return robustFetch(url, {
        method: 'POST', credentials: 'include',
        headers: {
            'Accept': 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'Origin': 'https://yu-scene.net',
            'Referer': `https://yu-scene.net${YUSCENE_ADVENT_PATH}`,
            'X-CSRF-TOKEN': token,
            'X-Requested-With': 'XMLHttpRequest',
        },
        data: new URLSearchParams({ _token: token }).toString(),
        timeout: 15000,
    }, 0, 2);
}
async function yusAdventClaim() {
    if (!yusAdventInSeason()) return { status: 'notopen', message: '降临节日历未开放（12 月 1–31 日）' };
    if (yusAdventDone()) {
        const reward = GM_getValue(YUSCENE_ADVENT_LAST_REWARD_KEY, '');
        return { status: 'already', message: `降临节日历：今日已领${reward ? `（${reward}）` : ''}` };
    }
    // 2026-12-14：冷却检查必须在读页面之后。站点可能在冷却期内已被本人/其它标签领取（门变 door--opened），
    // 若在这里直接 skip，就永远读不到服务端已领状态、日期键不写，面板恒显示「未领」，只有手动打开网页才恢复。
    // 下方读到 opened 会立即写日期键；只有确认服务端仍未领时，才沿用冷却 skip 避免重复 POST。
    const page = await yusAdventRead();
    if (page.auth) return authResult('会话已过期，需要重新登录');
    if (page.maintenance) return { status: 'maintenance', message: `站点错误 (HTTP ${page.status})` };
    if (page.error) return { status: 'failed', message: page.error };
    const state = yusAdventParse(page.html);
    log(`[YuAdvent] 解析 day=${state.day} openable=${state.openable} opened=${state.opened} hasCalendar=${state.hasCalendar}`);
    // 日历 day 数字是与时区无关的服务端日标识，显式覆盖可能陈旧的 ISO 观测，
    // 保证 markDayDone() 写 #dN 而不是「活动文案里的日期」。
    if (state.day >= 1 && state.day <= 31) noteServerDay('yu-scene.net', '#d' + state.day, 'page');
    if (state.opened) {
        const shown = state.rewardText || `第 ${state.day} 天礼物`;
        GM_setValue(YUSCENE_ADVENT_LAST_DATE_KEY, yusAdventToday());
        GM_setValue(YUSCENE_ADVENT_LAST_REWARD_KEY, shown);
        return { status: 'already', message: `降临节日历：今日已领（${shown}）` };
    }
    if (!state.openable || !state.token) {
        return { status: 'already', message: state.hasCalendar ? '降临节日历：今日门未开放或无可领取表单' : '未找到降临节日历，页面结构可能已变化' };
    }
    // 确认服务端仍未领，冷却才生效：期间不重复 POST，但仍已在上方回读过真实状态。
    if (yusAdventCooling()) return { status: 'skip', message: '降临节日历：刚尝试过，暂不重试（当日快速重试次数用尽后需等待）' };
    bumpRetryFail(YUSCENE_ADVENT_ATTEMPT_KEY);
    try {
        let res = await yusAdventPost(state.token, state.action);
        if (res.status === 419 || res.status === 403) {
            const again = await yusAdventRead();
            if (!again.auth && !again.error && !again.maintenance) {
                const st2 = yusAdventParse(again.html);
                if (st2.openable && st2.token) res = await yusAdventPost(st2.token, st2.action);
            }
        }
        if (form405NeedsTab(res, 'yu-scene.net')) return { status: 'available', message: '降临节日历：跨站提交被拒，需在站点页面领取' };
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `领取失败 (HTTP ${res.status})` };
        const after = await yusAdventRead();
        if (after.auth) return authResult('会话已过期，需要重新登录');
        if (!after.error && !after.maintenance) {
            const st3 = yusAdventParse(after.html);
            if (!st3.opened) return { status: 'failed', message: '提交后当天门未变为已开启，不记成功' };
            const shown = st3.rewardText || `第 ${state.day} 天礼物`;
            GM_setValue(YUSCENE_ADVENT_LAST_DATE_KEY, yusAdventToday());
            GM_setValue(YUSCENE_ADVENT_LAST_REWARD_KEY, shown);
            bumpRetryFail(YUSCENE_ADVENT_ATTEMPT_KEY);
            return { status: 'claimed', message: `降临节日历：已领取 ${shown}` };
        }
        return { status: 'failed', message: '提交后无法回读确认领取结果' };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const yusAdventProbe = () => yusAdventClaim();
const claimOnYusAdvent = guardLogin(yusAdventProbe);

async function claimYuscenePumpkin() {
    const done = r => { setPumpkinStatus(r.status, r.message); return r; };
    if (HOST !== 'yu-scene.net') return done({ status: 'skip', message: '非 YUSCENE 站点' });
    if (isOnLoginPageNow()) return done({ status: 'auth', message: '会话已过期' });
    if (pumpkinIsRetired()) return done({ status: 'already', message: '万圣节南瓜活动已结束' });
    if (isMaintenanceBody('#halloween-bon')) {
        const r = { status: 'maintenance', message: '站点维护中 (503)' };
        setPumpkinStatus(r.status, r.message);
        setSiteStatus(HOST, r);
        return r;
    }
    const pumpkin = await waitFor(() => document.getElementById('halloween-bon'), 5000, 250);
    if (!pumpkin) {
        // 维护页/半加载页也会没有该元素，别据此永久下线
        if (isMaintenanceText(document.body?.innerText || '')) {
            return done({ status: 'maintenance', message: '站点维护中，南瓜状态未知' });
        }
        GM_setValue(PUMPKIN_RETIRED_KEY, true);
        log('[YuScene] 未检测到 #halloween-bon，标记南瓜为已下线（万圣节活动结束）');
        return done({ status: 'already', message: '万圣节南瓜活动已结束' });
    }
    if (pumpkin.dataset.busy === '1') {
        GM_setValue(PUMPKIN_LAST_CLAIM_KEY, Date.now());
        return done({ status: 'already', message: '南瓜正在处理中' });
    }
    const attempt = bumpPumpkinAttempt();
    if (attempt > PUMPKIN_MAX_ATTEMPTS) {
        return done({ status: 'skip', message: `今日已尝试 ${PUMPKIN_MAX_ATTEMPTS} 次仍未确认到奖励，明日再试` });
    }
    const beforeText = (pumpkin.querySelector('.halloween-bon__amount')?.textContent || '').trim();
    try { pumpkin.click(); }
    catch (e) { return done({ status: 'failed', message: `点击南瓜失败：${e.message || e}` }); }
    const result = await waitFor(() => {
        const el = document.getElementById('halloween-bon');
        if (!el) return { type: 'removed' };
        const txt = (el.querySelector('.halloween-bon__amount')?.textContent || '').trim();
        return (txt && txt !== beforeText) ? { type: 'reward', text: txt } : null;
    }, 10000, 200);
    if (result && result.type === 'reward') {
        GM_setValue(PUMPKIN_LAST_CLAIM_KEY, Date.now());
        GM_setValue(PUMPKIN_LAST_REWARD_KEY, result.text);
        showToast(`🎃 万圣节南瓜：${result.text}`);
        return done({ status: 'claimed', message: `🎃 南瓜：${result.text}` });
    }
    if (result && result.type === 'removed') {
        GM_setValue(PUMPKIN_LAST_CLAIM_KEY, Date.now());
        return done({ status: 'already', message: '南瓜已消失（今日可能已领）' });
    }
    // 没抓到文本就不写"已领"，否则会被 20h 冷却挡住真实重试；用当日次数止损
    return done({
        status: 'skip',
        message: `已点击南瓜但未捕获奖励文本（今日第 ${attempt} 次）` +
                 (attempt >= PUMPKIN_MAX_ATTEMPTS ? '，今日不再重试' : `，${PUMPKIN_RETRY_GAP / MIN} 分钟后再试`),
    });
}

const claimOnFilelist = guardLogin(async () => {
    const nav = ensurePath('/spin.php', '/spin.php');
    if (nav) return nav;

    const bodyText = document.body.innerText || '';
    if (FILELIST_ENDED_RE.test(bodyText)) {
        GM_setValue(FL_SPIN_ENDED_KEY, true);
        GM_setValue(FILELIST_SPIN_NEXT_KEY, 0);
        GM_setValue(FL_SPIN_CHECKED_KEY, Date.now());
        return { status: 'inactive', message: '转盘活动已结束' };
    }
    const nextTs = filelistCooldownTs(bodyText);
    if (nextTs) {
        GM_setValue(FL_SPIN_ENDED_KEY, false);
        GM_setValue(FL_SPIN_CHECKED_KEY, 0);
        GM_setValue(FILELIST_SPIN_NEXT_KEY, saneNextTs(nextTs, 26));
        return { status: 'already', message: cooldownText(GM_getValue(FILELIST_LAST_REWARD_KEY, '未知') || '未知', nextTs, false) };
    }

    const btn = document.querySelector('#spin');
    if (!btn) return { status: 'skip', message: '未找到 Spin 按钮' };
    GM_setValue(FL_SPIN_ENDED_KEY, false);

    // 站点用 alert 弹奖励，临时劫持
    let interceptedMsg = null;
    const origAlert = window.alert;
    window.alert = msg => { interceptedMsg = msg; };
    try { btn.click(); }
    catch (e) {
        window.alert = origAlert;
        return { status: 'failed', message: `点击失败：${e.message}` };
    }
    const result = await waitFor(() => interceptedMsg, 8000);
    window.alert = origAlert;
    if (!result) return { status: 'timeout', message: '未捕获到奖励弹窗' };
    const match = result.match(/You just won\s*(.+?)!/i);
    if (!match) return { status: 'claimed', message: '已触发（未解析出具体奖励）' };
    const reward = match[1].trim();
    GM_setValue(FILELIST_LAST_REWARD_KEY, reward);
    GM_setValue(FILELIST_SPIN_NEXT_KEY, Date.now() + 24 * HOUR);
    return { status: 'claimed', message: `本次：${reward}` };
});

// ---- FileList 圣诞礼物（第 2 个礼物，2026-12-24 起）----
// 首页公告：Starting December 24th until January 7th (inclusive), you can click the gift icon
// on the left side of the page once every 24 hours and receive a special gift from the site.
// 左下角 <a href='/gift.php'><img src='/styles/images/gift_christmas.png' ...> 是普通 GET 链接，
// 无 POST / CSRF，访问 /gift.php 即领取；已领时回「You already claimed a gift in the last 24 hours!
// Please check back again in 23h 59m 22s.」，与转盘共用 filelistCooldownTs 的冷却文案格式。
const FL_GIFT_HOST = 'filelist.io';
const FL_GIFT_PATH = '/gift.php';
const FL_GIFT_NEXT_KEY = 'pt_filelist_gift_next_v1';
const FL_GIFT_LAST_REWARD_KEY = 'pt_filelist_gift_last_reward_v1';
const flGiftToday = () => getSiteToday(FL_GIFT_HOST);
const flGiftInSeason = () => {
    const [, m, d] = flGiftToday().split('-').map(Number);
    return (m === 12 && d >= 24) || (m === 1 && d <= 7);
};
const flGiftPending = () => flGiftInSeason() && GM_getValue(FL_GIFT_NEXT_KEY, 0) <= Date.now();
const flGiftCooldownMsg = next => `圣诞礼物：今日已领（${remainMin(next)} 分钟后复查）`;

async function flGiftProbe() {
    if (!flGiftInSeason()) return { status: 'notopen', message: '圣诞礼物未开放（12/24–1/7）' };
    const next = GM_getValue(FL_GIFT_NEXT_KEY, 0);
    if (next > Date.now()) return { status: 'already', message: flGiftCooldownMsg(next) };
    try {
        const res = await robustFetch(`https://${FL_GIFT_HOST}${FL_GIFT_PATH}`, { timeout: 8000, fastRetry: true }, 0, 2);
        if (loginRedirected(res) || res.status === 401 || res.status === 403) return authResult('会话已过期，需要重新登录');
        if (res.status >= 500) return { status: 'maintenance', message: `服务器错误 (HTTP ${res.status})` };
        if (!res.ok) return { status: 'failed', message: `GET /gift.php → HTTP ${res.status}` };
        const bodyText = new DOMParser().parseFromString(await res.text(), 'text/html').body?.innerText || '';
        if (looksLikeLoginHtml(bodyText)) return authResult('会话已过期，需要重新登录');
        const nextTs = filelistCooldownTs(bodyText);
        if (nextTs) {
            const sane = saneNextTs(nextTs, 26) || Date.now() + 24 * HOUR;
            GM_setValue(FL_GIFT_NEXT_KEY, sane);
            // 访问 /gift.php 若恰好触发领取，服务端当次回执也是「23h 59m」的冷却文案：
            // 剩余 ≥23h 视为「本次刚领到」，否则是此前已领、只是本地冷却键缺失。
            if (nextTs - Date.now() >= 23 * HOUR) {
                GM_setValue(FL_GIFT_LAST_REWARD_KEY, GM_getValue(FL_GIFT_LAST_REWARD_KEY, '') || '圣诞礼物（24h 礼物盒）');
                return { status: 'claimed', message: '圣诞礼物：已领取（24h 后复查）' };
            }
            return { status: 'already', message: flGiftCooldownMsg(sane) };
        }
        if (FILELIST_ENDED_RE.test(bodyText) || /event has ended/i.test(bodyText)) {
            return { status: 'notopen', message: '圣诞礼物活动已结束' };
        }
        // 未出现冷却文案也没有明确「活动结束」：按访问即领取处理，记 24h 滚动冷却防重复请求
        const m = bodyText.match(/you (?:just )?(?:received|won|got|found)\s*(.+?)[!.]/i);
        const reward = (m && m[1] ? m[1] : '圣诞礼物').trim();
        GM_setValue(FL_GIFT_LAST_REWARD_KEY, reward);
        GM_setValue(FL_GIFT_NEXT_KEY, Date.now() + 24 * HOUR);
        return { status: 'claimed', message: `圣诞礼物：${reward}` };
    } catch (e) { return { status: 'failed', message: `异常：${e.message || e}` }; }
}
const claimOnFlGift = guardLogin(flGiftProbe);

/** 多活动站点：先领 /events 今日活动，没有则落到转盘页（myfunzone / polishtorrent 共用） */
async function claimEventsThenWheel(wheelPath) {
    const only = taskOnlyMode();
    // 手动点了「🎡 转盘」：只做转盘，不再回头串 /events，两个任务可并行开 tab。
    if (only === 'spin') return null;
    if (isOnEventPage()) {
        const r = await handleMultiEventClaim();
        // 手动点了「🎁 每日奖励」：只在活动页领取，不自动跳去转盘。
        if (only === 'events') return r;
        if (r && ['inactive', 'notopen', 'skip'].includes(r.status)) {
            location.href = location.origin + wheelPath + CLAIM_HASH;
            return { status: 'navigating' };
        }
        return r;
    }
    if (location.pathname === '/events' || location.pathname === '/events/') {
        const list = checkEventList(document, HOST);
        if (list.paths && list.paths.length) {
            if (list.paths.length > 1) setPendingEvents(HOST, list.paths);
            location.href = location.origin + taskClaimPath(list.paths[0], only);
            return { status: 'navigating' };
        }
        // 2026-12-14：无活动属于「没有」而非「跳过」，写 empty 才能让多任务面板隐藏该行（同 /events 扫描探测）。
        if (only === 'events') return { status: 'empty', message: '' };
        location.href = location.origin + wheelPath + CLAIM_HASH;
        return { status: 'navigating' };
    }
    return null;
}

const claimOnMyFunZoneWheel = guardLogin(async () => {
    const early = await claimEventsThenWheel('/wheel');
    if (early) return early;

    const nav = ensurePath('/wheel', '/wheel');
    if (nav) return nav;
    // 2026-12-14：页面脚本会把 #dw-page-note 改成「You already spun the wheel today.
    // Come back tomorrow (Romania time)!」。此时不会有 fab/spin，先按提示立即收尾并写
    // 下次开启键，避免空等 8s 后超时被关 tab、状态没落盘导致反复重试。
    const earlyState = myfunzoneWheelState(document);
    if (earlyState.spunToday) return myfunzoneDoneResult(earlyState);
    await waitFor(() => {
        const cur = myfunzoneWheelState(document);
        return cur.fab || cur.spinBtn || cur.spunToday;
    }, 8000);

    const s = myfunzoneWheelState(document);
    if (!s.fabReady && !s.btnReady && s.done) return myfunzoneDoneResult(s);
    if ((!s.spinBtn || s.spinBtn.offsetParent === null) && s.fab && s.fab.offsetParent !== null) {
        s.fab.click();
        await sleep(600);
    }
    const targetBtn = document.getElementById('dw-spin');
    if (!targetBtn) return { status: 'skip', message: '未找到转盘按钮' };
    if (targetBtn.disabled) return { status: 'already', message: '今日已领取' };

    // 抓 /wheel/spin 的响应，比解析文案可靠
    let captured = null;
    const origFetch = window.fetch;
    window.fetch = async function (...args) {
        const response = await origFetch.apply(this, args);
        if (args[0] && String(args[0]).includes('/wheel/spin')) {
            try { captured = await response.clone().json(); } catch (e) {}
        }
        return response;
    };
    try { targetBtn.click(); }
    catch (e) {
        window.fetch = origFetch;
        return { status: 'failed', message: `点击失败：${e.message}` };
    }
    const result = await waitFor(() => {
        if (captured) return { type: 'json', data: captured };
        const sub = document.getElementById('dw-sub');
        if (!sub) return null;
        const t = sub.textContent;
        if (t.includes('You won:')) {
            const m = t.match(/You won:\s*(.+?)!/i);
            return { type: 'win', label: m ? m[1] : '未知' };
        }
        if (t.includes('Something went wrong') || t.includes('Network error')) return { type: 'error', label: t };
        if (t.includes('SEE YOU TOMORROW')) return { type: 'done' };
        return null;
    }, 20000, 200);
    window.fetch = origFetch;
    GM_setValue(MYFUNZONE_SPIN_NEXT_KEY, myfunzoneNextResetTs());

    if (!result) return { status: 'timeout', message: '旋转结果超时，请手动确认' };
    if (result.type === 'json') {
        return result.data.ok
            ? { status: 'claimed', message: `本次：${result.data.label || '未知'}` }
            : { status: 'already', message: result.data.message || '今日已领取' };
    }
    if (result.type === 'win') return { status: 'claimed', message: `本次：${result.label}` };
    if (result.type === 'done') return { status: 'claimed', message: '转盘已执行' };
    return { status: 'failed', message: result.label };
});

const claimOnPolishTorrentWheel = guardLogin(async () => {
    const early = await claimEventsThenWheel('/spin');
    if (early) return early;

    const s = polishWheelState(document);
    if (s.state === 'missing') return { status: 'inactive', message: '未找到转盘按钮（页面结构可能已变化）' };
    if (s.state === 'ended') return polishEndedResult(s);
    if (s.state === 'paidonly') return polishPaidOnlyResult();
    if (s.state === 'already') return { status: 'already', message: s.last ? `今日已领取 · 上次：${s.last}` : '今日已领取' };

    const csrfToken = getCsrfToken();
    if (!csrfToken) return { status: 'failed', message: '未找到 CSRF Token' };
    try {
        const res = await fetch('https://polishtorrent.top/spin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken },
        });
        if (!res.ok) return { status: 'failed', message: `请求失败 HTTP ${res.status}` };
        const data = await res.json();
        if (data.error) return { status: 'already', message: data.error };
        if (!data.success) return { status: 'failed', message: '未知响应格式' };
        const prize = data.prize || {};
        if (prize.label) GM_setValue(POLISH_LAST_REWARD_KEY, prize.label);
        if (prize.type === 'nothing') return { status: 'empty', message: '本次：Pech!（空礼物）' };
        return { status: 'claimed', message: `本次：${prize.label || '未知奖励'}` };
    } catch (e) {
        return { status: 'failed', message: `请求异常：${e.message}` };
    }
});

// 优化：将站点领取逻辑插件化
const SITE_HANDLERS = {
    bitporndaily: claimOnBitpornDaily,
    v3x: claimOnV3x,
    shadowgift: claimOnShadowGift,
    shadowadvent: claimOnShadowAdvent,
    hdtgift: claimOnHdtGift,
    cjadvent: claimOnCjAdvent,
    htadvent: claimOnHtAdvent,
    dbadvent: claimOnDbAdvent,
    unit3dspin: claimOnUnit3dSpin,
    czteam: claimOnCzTeam,
    seedcore: claimOnSeedCore,
    retrotoon: claimOnRetroToon,
    aftershockadvent: claimOnAftershockAdvent,
    ztadvent: claimOnZtrackerAdvent,
    speedappdoors: claimOnSpeedAppDoors,
    retroflixdoors: claimOnRetroFlixDoors,
    seedfilegift: claimOnSeedFileGift,
    vmfspin: claimOnVmfSpin,
    c411calendar: claimOnC411Calendar,
    happypadvent: claimOnHappyAdvent,
    meseadvent: claimOnMeseAdvent,
    bigcoreadvent: claimOnBigcoreAdvent,
    punckadvent: claimOnPunckAdvent,
    bladvent: claimOnBlAdvent,
    tmadvent: claimOnTmAdvent,
    bbadvent: claimOnBbAdvent,
    majomadvent: claimOnMajomAdvent,
    gfadvent: claimOnGfAdvent,
    ugiftform: claimOnUgGiftForm,
    bhowedvent: claimOnBhoAdvent,
    fipadvent: claimOnFipAdvent,
    duadvent: claimOnDuAdvent,
    alaadvent: claimOnAlaAdvent,
    yusceneadvent: claimOnYusAdvent,
    ihdreel: claimOnIhdReel,
    otwspin: claimOnOtwSpin,
    docspediawheel: claimOnDocspediaSpin,
    pmrwheel: claimOnPmrWheel,
    myfunzone: claimOnMyFunZoneWheel,
    polishtorrent: claimOnPolishTorrentWheel,
    dirtybytes: claimOnDirtyBytes,
    filelist: claimOnFilelist,
    digitalcore: doDigitalCoreClaim,
    tlgift: claimOnTlGift,
    hbadvent: claimOnHbAdvent,
};
async function dispatchHandler(cfg) {
    // 双保险：即使 CDN 资源缓存成旧的 unit3d 配置，特殊站点也只走自己的 handler。
    if (HOST === BP_HOST) return claimOnBitpornDaily(cfg);
    if (HOST === VMF_SPIN_HOST) return claimOnVmfSpin(cfg);
    if (HOST === C411_HOST) return claimOnC411Calendar(cfg);
    if (HOST === HAPPY_HOST) return claimOnHappyAdvent(cfg);
    if (HOST === ZT_HOST) return claimOnZtrackerAdvent(cfg);
    if (HOST === SA_HOST) return claimOnSpeedAppDoors(cfg);
    if (HOST === RF_HOST) return claimOnRetroFlixDoors(cfg);
    if (HOST === SF_HOST) return claimOnSeedFileGift(cfg);
    if (HOST === MESE_HOST) return claimOnMeseAdvent(cfg);
    if (HOST === BIGCORE_HOST) return claimOnBigcoreAdvent(cfg);
    if (HOST === PUNCK_HOST) return claimOnPunckAdvent(cfg);
    if (HOST === BL_HOST) return claimOnBlAdvent(cfg);
    if (HOST === TM_HOST) return claimOnTmAdvent(cfg);
    if (HOST === BB_HOST) return claimOnBbAdvent(cfg);
    if (HOST === DB_HOST) return claimOnDbAdvent(cfg);
    if (HOST === MAJOM_HOST) return claimOnMajomAdvent(cfg);
    if (HOST === MSE_HOST) {
        return location.pathname === MSE_ADVENT_PATH ? claimOnMseAdvent(cfg) : claimOnMseDaily(cfg);
    }
    if (HOST === GF_HOST) return claimOnGfAdvent(cfg);
    if (UG_GIFT_PATHS[HOST]) return claimOnUgGiftForm(cfg);
    if (HOST === BHO_HOST) return claimOnBhoAdvent(cfg);
    if (HOST === FIP_HOST) return claimOnFipAdvent(cfg);
    if (HOST === TL_HOST) return claimOnTlGift(cfg);
    if (HOST === HB_HOST) return claimOnHbAdvent(cfg);
    if (HOST === DU_HOST) return claimOnDuAdvent(cfg);
    if (HOST === ALA_HOST) return claimOnAlaAdvent(cfg);
    if (HOST === 'yu-scene.net' && yusAdventInSeason() && !yusAdventDone()) return claimOnYusAdvent(cfg);
    if (HOST === IHD_HOST && ihdReelInSeason() && !ihdReelDone()) return claimOnIhdReel(cfg);
    if (HOST === OTW_SPIN_HOST) return isOnEventPage() ? claimOnOtwEvent(cfg) : claimOnOtwSpin(cfg);
    // shadow 两项任务独立：标签页入口不能按当前路径二选一，否则首页领取/重试只查每日礼物，
    // 日历永远不被复查，面板会一直显示「降临节日历：未领」。这里两项都查，日历写子状态。
    if (HOST === SHADOW_ADVENT_HOST) {
        return Promise.all([claimOnShadowGift(cfg), claimOnShadowAdvent(cfg)]).then(([gift, advent]) => {
            setSiteStatus(HOST, advent, 'advent');
            return gift;
        });
    }
    // filelist.io 双任务：圣诞礼物先直领（GET /gift.php，避免 ensurePath 跳走中断），
    // 再走转盘页；礼物结果写子状态 gift，不覆盖转盘主状态。
    if (HOST === FL_GIFT_HOST) {
        if (location.pathname === FL_GIFT_PATH) {
            const gift = await claimOnFlGift();
            setSiteStatus(HOST, gift, 'gift');
            // 只开礼物 tab 时不要把转盘主状态覆盖成「已领」，保留转盘自身进度；
            // 但转盘已下线时直接返回礼物结果，避免主状态停在「检测到可领取」误导。
            const spinSt = getSiteStatus(HOST);
            if (flSpinEnded()) return gift;
            return ['claimed', 'already'].includes(spinSt.status)
                ? spinSt : { status: 'available', message: '圣诞礼物已处理，转盘待领取' };
        }
        const gift = await claimOnFlGift();
        setSiteStatus(HOST, gift, 'gift');
        return claimOnFilelist(cfg);
    }
    if (HOST === DP_HOST) return claimOnDocspediaSpin(cfg);
    if (HOST === PMR_HOST) return claimOnPmrWheel(cfg);
    const handler = cfg.handler || 'unit3d';
    if (handler === 'unit3d' || handler === 'infinityhd') {
        if (isOnEventPage()) return handleMultiEventClaim();
        return handler === 'infinityhd' ? navigateToInfinityHDEventPage() : navigateToUnit3DEventPage(cfg);
    }
    const fn = SITE_HANDLERS[handler];
    return fn ? fn(cfg) : navigateToUnit3DEventPage(cfg);
}

function maybeClearStaleLock() {
    const lock = GM_getValue(TASK_LOCK_KEY, null);
    if (!lock || !lock.ts) return;
    if (isTaskLeaseExpired(lock)) {
        const age = Date.now() - (lock.hb || lock.ts);
        log(`[TaskLock] 清理过期租约（距心跳 ${Math.round(age / 1000)}s，orphan=${!!lock.orphan}）`);
        GM_deleteValue(TASK_LOCK_KEY);
    }
}

// ==========================================
// 调度层
// ==========================================
function checkDailyReset() {
    if (isAutoOpenedTab()) return false;
    const today = getSiteToday(HOST);
    const key = lastOpenDateKey(HOST);
    const lastDate = GM_getValue(key, today);
    if (lastDate === today) return false;
    log(`[DailyReset] 新的一天（${today}，上次 ${lastDate || '无'}），仅清理 ${HOST} 昨日状态`);
    GM_setValue(key, today);
    GM_deleteValue(keyFor(HOST));
    clearCachedEventPath(HOST);
    clearPendingEvents(HOST);
    if (HOST === 'yu-scene.net') {
        for (const k of [PUMPKIN_STATUS_KEY, PUMPKIN_LAST_CLAIM_KEY, PUMPKIN_LAST_REWARD_KEY, PUMPKIN_ATTEMPT_KEY, YUSCENE_SPIN_NEXT_KEY,
            YUSCENE_ADVENT_LAST_DATE_KEY, YUSCENE_ADVENT_LAST_REWARD_KEY, YUSCENE_ADVENT_ATTEMPT_KEY]) GM_deleteValue(k);
    }
    if (HOST === '0dayfiles.net') {
        GM_deleteValue(ATTENDANCE_LAST_CONFIRMED_KEY);
        GM_deleteValue(ATTENDANCE_LAST_REWARD_KEY);
        GM_deleteValue(XMAS_LAST_DATE_KEY);
        GM_deleteValue(XMAS_LAST_REWARD_KEY);
        GM_setValue(SPINWHEEL_NEXT_KEY, 0);
        try {
            sessionStorage.removeItem('pt_0df_attendance_reward');
            sessionStorage.removeItem(XMAS_PENDING_SESSION);
        } catch (e) {}
    }
    if (HOST === 'retrotoon.world') {
        GM_deleteValue(RETRO_ADVENT_LAST_DATE_KEY);
        GM_deleteValue(RETRO_ADVENT_LAST_REWARD_KEY);
        GM_deleteValue(RETRO_ATTEND_LAST_REWARD_KEY);
        try { sessionStorage.removeItem(RETRO_ADVENT_PENDING_SESSION); } catch (e) {}
    }
    if (HOST === 'aftershock.hu') {
        GM_deleteValue(AFTERSHOCK_ADVENT_LAST_DATE_KEY);
        GM_deleteValue(AFTERSHOCK_ADVENT_LAST_REWARD_KEY);
        try { sessionStorage.removeItem(AFTERSHOCK_ADVENT_PENDING_SESSION); } catch (e) {}
    }
    if (HOST === ZT_HOST) {
        GM_deleteValue(ZT_ADVENT_LAST_DATE_KEY);
        GM_deleteValue(ZT_ADVENT_LAST_REWARD_KEY);
    }
    if (HOST === SA_HOST) {
        GM_deleteValue(SA_ADVENT_LAST_DATE_KEY);
        GM_deleteValue(SA_ADVENT_LAST_REWARD_KEY);
    }
    if (HOST === RF_HOST) {
        GM_deleteValue(RF_ADVENT_LAST_DATE_KEY);
        GM_deleteValue(RF_ADVENT_LAST_REWARD_KEY);
    }
    if (HOST === SF_HOST) {
        GM_deleteValue(SF_GIFT_LAST_DATE_KEY);
        GM_deleteValue(SF_GIFT_LAST_REWARD_KEY);
        GM_deleteValue(SF_GIFT_NEXT_KEY);
    }
    if (HOST === 'myfunzone.org') GM_deleteValue(MYFUNZONE_SPIN_NEXT_KEY);
    if (HOST === 'filelist.io') {
        GM_deleteValue(FILELIST_SPIN_NEXT_KEY);
        GM_deleteValue(FL_GIFT_NEXT_KEY);
    }
    // UNIT3D 转盘跨日：next/reward/date 与旧版 nordicbytes 单站键一起清，
    // 否则「重置今日」之外的单站日切会留下昨天的「上次: 1 vouch」。
    if (UNIT3D_SPIN_HOSTS.includes(HOST)) {
        GM_deleteValue(UNIT3D_SPIN_NEXT_KEY(HOST));
        GM_deleteValue(UNIT3D_SPIN_REWARD_KEY(HOST));
        GM_deleteValue(UNIT3D_SPIN_DATE_KEY(HOST));
        if (HOST === 'nordicbytes.org') {
            GM_deleteValue(NORDIC_SPIN_NEXT_KEY);
            GM_deleteValue(NORDIC_SPIN_LAST_REWARD_KEY);
        }
        if (UNIT3D_SPIN_HOSTS.includes(HOST)) {
            GM_deleteValue(UNIT3D_SPIN_SEEN_KEY(HOST));
            GM_deleteValue(UNIT3D_SPIN_MISSED_KEY(HOST));
            GM_deleteValue(UNIT3D_SPIN_RETIRED_KEY(HOST));
            GM_deleteValue(UNIT3D_SPIN_CHECKED_KEY(HOST));
        }
    }
    clearCollectedRewards(HOST);
    try { refreshUI(); } catch (e) {}
    return true;
}

function cleanupStalePending() {
    // 有任务锁说明某个标签页正在跑扫描/串行领取；此时任何 pending/claiming
    // 都可能是它刚打开的后台 tab 正在处理，绝不能在这里改写。
    if (isTaskLocked()) return;
    const now = Date.now();
    for (const h of Object.keys(ALL_KNOWN_SITES)) {
        const s = GM_getValue(keyFor(h), null);
        if (!s || !s.ts) continue;
        // 单个站点有活跃忙碌标记（用户点重试 / withTab 正在等待）时也跳过。
        if (isHostBusy(h)) continue;
        if ((s.status === 'pending' || s.status === 'claiming') && (now - s.ts) > STALE_PENDING_MS) {
            // 2026-12-11：旧版清成 timeout，会让 needsRecheck 判 defer 而不再重扫，
            // 但很多站（如 hellenic-hd.cc）其实已在服务端领取成功，只是状态没回写 →
            // 用户看到「超时·陈旧清理」却打开页面发现已领。改成 available 让下一轮重新探测自愈。
            setSiteStatus(h, { status: 'available', message: `陈旧状态已清除，待重新探测（原停留 ${Math.round((now - s.ts) / 1000)}s）` });
        }
    }
}

const RESET_GLOBAL_KEYS = [
    CZ_BALANCE_KEY, SEEDCORE_BUBBLE_BEFORE, SEEDCORE_DATE_BEFORE, SEEDCORE_BUBBLE_REWARD_KEY, DC_POINTS_KEY,
    FL_GIFT_NEXT_KEY, FL_GIFT_LAST_REWARD_KEY,
    ATTENDANCE_LAST_CONFIRMED_KEY, ATTENDANCE_LAST_ATTEMPT_KEY, ATTENDANCE_LAST_REWARD_KEY,
    XMAS_LAST_DATE_KEY, XMAS_LAST_REWARD_KEY, XMAS_ATTEMPT_KEY,
    RETRO_ADVENT_LAST_DATE_KEY, RETRO_ADVENT_LAST_REWARD_KEY, RETRO_ATTEND_LAST_REWARD_KEY, RETRO_ADVENT_ATTEMPT_KEY,
    AFTERSHOCK_ADVENT_LAST_DATE_KEY, AFTERSHOCK_ADVENT_LAST_REWARD_KEY, AFTERSHOCK_ADVENT_ATTEMPT_KEY,
    ZT_ADVENT_LAST_DATE_KEY, ZT_ADVENT_LAST_REWARD_KEY, ZT_ADVENT_ATTEMPT_KEY,
    SA_ADVENT_LAST_DATE_KEY, SA_ADVENT_LAST_REWARD_KEY, SA_ADVENT_ATTEMPT_KEY,
    RF_ADVENT_LAST_DATE_KEY, RF_ADVENT_LAST_REWARD_KEY, RF_ADVENT_ATTEMPT_KEY,
    SF_GIFT_LAST_DATE_KEY, SF_GIFT_LAST_REWARD_KEY, SF_GIFT_ATTEMPT_KEY, SF_GIFT_NEXT_KEY,
    NORDIC_CALENDAR_LAST_DATE_KEY, NORDIC_CALENDAR_LAST_REWARD_KEY, NORDIC_CALENDAR_ATTEMPT_KEY,
    HAPPY_ADVENT_LAST_DATE_KEY, HAPPY_ADVENT_LAST_REWARD_KEY, HAPPY_ADVENT_ATTEMPT_KEY,
    MESE_ADVENT_LAST_DATE_KEY, MESE_ADVENT_LAST_REWARD_KEY, MESE_ADVENT_ATTEMPT_KEY,
    BIGCORE_ADVENT_LAST_DATE_KEY, BIGCORE_ADVENT_LAST_REWARD_KEY, BIGCORE_ADVENT_ATTEMPT_KEY,
    PUNCK_ADVENT_LAST_DATE_KEY, PUNCK_ADVENT_LAST_REWARD_KEY, PUNCK_ADVENT_ATTEMPT_KEY,
    TM_ADVENT_LAST_DATE_KEY, TM_ADVENT_LAST_REWARD_KEY, TM_ADVENT_ATTEMPT_KEY,
    BB_ADVENT_LAST_DATE_KEY, BB_ADVENT_LAST_REWARD_KEY, BB_ADVENT_ATTEMPT_KEY,
    DB_ADVENT_LAST_DATE_KEY, DB_ADVENT_LAST_REWARD_KEY, DB_ADVENT_ATTEMPT_KEY,
    MAJOM_ADVENT_LAST_DATE_KEY, MAJOM_ADVENT_LAST_REWARD_KEY, MAJOM_ADVENT_ATTEMPT_KEY,
    MSE_STATE_KEYS.daily.date, MSE_STATE_KEYS.daily.reward, MSE_STATE_KEYS.daily.attempt,
    MSE_STATE_KEYS.advent.date, MSE_STATE_KEYS.advent.reward, MSE_STATE_KEYS.advent.attempt,
    GF_ADVENT_LAST_DATE_KEY, GF_ADVENT_LAST_REWARD_KEY, GF_ADVENT_ATTEMPT_KEY,
    SHADOW_ADVENT_LAST_DATE_KEY, SHADOW_ADVENT_LAST_REWARD_KEY, SHADOW_ADVENT_ATTEMPT_KEY,
    UG_GIFT_KEYS['luminarr.me'].date, UG_GIFT_KEYS['luminarr.me'].reward, UG_GIFT_KEYS['luminarr.me'].attempt,
    UG_GIFT_KEYS['homiehelpdesk.net'].date, UG_GIFT_KEYS['homiehelpdesk.net'].reward, UG_GIFT_KEYS['homiehelpdesk.net'].attempt,
    OTW_SPIN_LAST_DATE_KEY, OTW_SPIN_LAST_REWARD_KEY, OTW_SPIN_ATTEMPT_KEY,
    BHO_ADVENT_LAST_DATE_KEY, BHO_ADVENT_LAST_REWARD_KEY, BHO_ADVENT_ATTEMPT_KEY,
    FIP_ADVENT_LAST_DATE_KEY, FIP_ADVENT_LAST_REWARD_KEY, FIP_ADVENT_ATTEMPT_KEY,
    TL_GIFT_LAST_DATE_KEY, TL_GIFT_LAST_REWARD_KEY, TL_GIFT_ATTEMPT_KEY,
    HB_ADVENT_LAST_DATE_KEY, HB_ADVENT_LAST_REWARD_KEY, HB_ADVENT_ATTEMPT_KEY,
    BL_ADVENT_LAST_DATE_KEY, BL_ADVENT_LAST_REWARD_KEY, BL_ADVENT_ATTEMPT_KEY,
    DU_ADVENT_LAST_DATE_KEY, DU_ADVENT_LAST_REWARD_KEY, DU_ADVENT_ATTEMPT_KEY,
    TDS_SLOT_LAST_DATE_KEY, TDS_SLOT_LAST_REWARD_KEY, TDS_SLOT_ATTEMPT_KEY, TDS_SLOT_CHECK_TS_KEY,
    DP_SPIN_LAST_DATE_KEY, DP_SPIN_LAST_REWARD_KEY, DP_SPIN_ATTEMPT_KEY, DP_SPIN_NEXT_KEY,
    PMR_WHEEL_LAST_DATE_KEY, PMR_WHEEL_LAST_REWARD_KEY, PMR_WHEEL_ATTEMPT_KEY, PMR_WHEEL_NEXT_KEY,
    PG_CALENDAR_LAST_DATE_KEY, PG_CALENDAR_LAST_REWARD_KEY, PG_CALENDAR_ATTEMPT_KEY,
    // 注意：TASK_LOCK_KEY / SCHED_LOCK_KEY / AUTO_SCAN_TIME_KEY 是跨标签页协调租约，
    // 绝不能由「重置今日」清掉，否则会把别的标签页正在执行的中控锁解散。
    // 旧版 nordicbytes 单站 reward 键：unit3dSpinReward 会回退读它，漏清会导致「上次: 1 vouch」残留
    NORDIC_SPIN_LAST_REWARD_KEY,
    // polishtorrent 转盘结束后的「下次开启时间」，跨日必须清掉才能重新探测
    POLISH_SPIN_NEXT_KEY,
    MYFUNZONE_SPIN_NEXT_KEY, PUMPKIN_LAST_CLAIM_KEY, PUMPKIN_LAST_REWARD_KEY,
    PUMPKIN_ATTEMPT_KEY,   // 活动是否已下线（PUMPKIN_RETIRED_KEY）属于事实，不随"重置今日状态"复活
    YUSCENE_SPIN_NEXT_KEY, PUMPKIN_STATUS_KEY, FILELIST_SPIN_NEXT_KEY,
    IHD_REEL_LAST_DATE_KEY, IHD_REEL_LAST_REWARD_KEY, IHD_REEL_ATTEMPT_KEY,
];
// 重置今日必须把「主状态 + 子状态 + 收集奖励 + 站点专属键」全部清掉。
// 2026-12-11 修复：旧实现只清主状态 keyFor(h) 与当前 HOST 的收集奖励，导致
//   - 其它站点的 getCollectedRewards 残留（"气泡:已领取 / 日期:826魔力"）；
//   - 子状态 keyFor(h,suffix) 残留（midnightscene "Daily login:✅已领" 等）；
//   - UNIT3D 转盘动态键、dailyOnce 键残留（nordicbytes/peergarden "上次:5000"）。
// suffix 清单取自全脚本 setSiteStatus(...,suffix) 实际用到的值。
const STATUS_SUFFIXES = ['daily', 'advent', 'slot', 'event', 'spin', 'pumpkin', 'sub'];
const UNIT3D_SPIN_HOSTS = ['nordicbytes.org', 'peergarden.org'];
function resetAllStatuses() {
    const targets = new Set([...Object.keys(ALL_KNOWN_SITES), ...getAutoDemoted()]);
    for (const h of targets) {
        GM_deleteValue(keyFor(h));
        // 子状态（daily/advent/slot/event/spin/pumpkin/sub）必须一起清，否则面板残留旧行
        for (const s of STATUS_SUFFIXES) GM_deleteValue(keyFor(h, s));
        // 收集奖励按站点存储，必须逐个站点清，不能只清当前 HOST
        clearCollectedRewards(h);
        // HOST_STATE_KEYS 里登记的站点专属 date/reward/once/next 键
        // 2026-12-23：peergarden/nordicbytes 的「今日已领」日期/reward 与 UNIT3D 转盘活跃度追踪键
        // 是站点日去重凭证，一键流水线重置不清；否则服务端已领的礼物会被重复 POST /games/calendar
        // （慢响应 → 看门狗超时），转盘连续未弹出计数被清零、智能探测失效。跨日清理由 reconcileDayStateAll 负责。
        const hostOnly = HOST_STATE_KEYS[h];
        if (hostOnly) for (const k of hostOnly.keys) {
            if (UNIT3D_SPIN_HOSTS.includes(h)
                && (/_last_(date|reward)$/.test(k) || /^pt_unit3d_spin_(seen|missed|retired|checked)_v1_/.test(k))) continue;
            GM_deleteValue(k);
        }
        // UNIT3D 每日转盘（nordicbytes/peergarden）的动态 next/reward 键 + 活动活跃度追踪键
        // 2026-12-23：同样是站点日去重凭证，流水线重置不清。清掉后服务端已领的转盘会被当成
        // 「未领」重新开 tab 空转 ~40s 撞上 SEQUENTIAL_TIMEOUT 报超时，还会把连续未弹出计数清零、
        // 让面板误显示「可领取」。跨日清理由 reconcileDayStateAll 负责。
        if (UNIT3D_SPIN_HOSTS.includes(h)) {
            /* 保留：UNIT3D_SPIN_NEXT_KEY / REWARD_KEY / DATE_KEY 及活动活跃度追踪键 */
        }
        if (h === 'nordicbytes.org') {
            GM_deleteValue(NORDIC_SPIN_NEXT_KEY);
            GM_deleteValue(NORDIC_SPIN_LAST_REWARD_KEY);
        }
        if (DAILY_ONCE_HOSTS.has(h)) GM_deleteValue(dailyOnceDoneKey(h));
        clearCachedEventPath(h);
        clearPendingEvents(h);
        GM_deleteValue(lastOpenDateKey(h));
    }
    for (const k of RESET_GLOBAL_KEYS) GM_deleteValue(k);
    GM_setValue(SPINWHEEL_NEXT_KEY, 0);
    GM_setValue(SPINWHEEL_LAST_REWARD_KEY, '');
    GM_setValue(FILELIST_LAST_REWARD_KEY, '');
    try {
        sessionStorage.removeItem(SEEDCORE_BUBBLE_BEFORE);
        sessionStorage.removeItem('pt_0df_attendance_reward');
        sessionStorage.removeItem(XMAS_PENDING_SESSION);
        sessionStorage.removeItem(RETRO_ADVENT_PENDING_SESSION);
        sessionStorage.removeItem(AFTERSHOCK_ADVENT_PENDING_SESSION);
        sessionStorage.removeItem(NORDIC_CALENDAR_PENDING_SESSION);
    } catch (e) {}
    // 重置今日：清掉自动扫描频率门控的当日计数与多机会SPIN的3小时间隔戳，
    // 让重置后自动扫描能立即重新开始（否则会被当天已达上限/3小时未到挡住）。
    for (const task of ['attendance:0dayfiles.net', 'xmas:0dayfiles.net', 'nordic-calendar', 'pg-calendar', 'yus-advent', 'yus-spin']) {
        GM_deleteValue(autoAttemptKey(task));
    }
    for (const h of Object.keys(ALL_KNOWN_SITES)) {
        GM_deleteValue(autoAttemptKey('nextts:' + h));
        GM_deleteValue(LAST_MULTISPIN_SCAN_PREFIX + h);
    }
    refreshUI();
}

function restoreDemotedSite(host) {
    removeFromDemoted(host);
    resetFailure(host);
    GM_deleteValue(keyFor(host));
}

const HOST_STATE_KEYS = {
        'clearjav.com': { keys: [CJ_ADVENT_LAST_DATE_KEY, CJ_ADVENT_LAST_REWARD_KEY, CJ_ADVENT_ATTEMPT_KEY] },
        'huntorrent.org': { keys: [HT_ADVENT_LAST_DATE_KEY, HT_ADVENT_LAST_REWARD_KEY, HT_ADVENT_ATTEMPT_KEY] },
        'hdturk.club': { keys: [HDT_GIFT_LAST_DATE_KEY, HDT_GIFT_LAST_REWARD_KEY, HDT_GIFT_ATTEMPT_KEY] },
        'yu-scene.net': { keys: ['pt_yuscene_spin_next_v1', 'pt_yuscene_pumpkin_status_v1', 'pt_pumpkin_last_claim_v1', 'pt_pumpkin_last_reward_v1', 'pt_pumpkin_retired_v1', 'pt_yuscene_advent_last_date', 'pt_yuscene_advent_last_reward', 'pt_yuscene_advent_last_attempt'] },
        'infinityhd.net': { keys: ['pt_ihd_reel_last_date', 'pt_ihd_reel_last_reward', 'pt_ihd_reel_last_attempt'] },
        'myfunzone.org': { keys: ['pt_myfunzone_spin_next_v1'] },
        '0dayfiles.net': { keys: ['pt_spinwheel_next_v1', 'pt_spinwheel_last_reward_v1', 'pt_0df_attendance_last_confirmed', 'pt_0df_attendance_last_attempt', 'pt_0df_attendance_last_reward', 'pt_0df_xmas_last_date', 'pt_0df_xmas_last_reward', 'pt_0df_xmas_last_attempt'] },
        'filelist.io': { keys: ['pt_filelist_spin_next_v1', 'pt_filelist_last_reward_v1', FL_GIFT_NEXT_KEY, FL_GIFT_LAST_REWARD_KEY] },
        'retrotoon.world': { keys: ['pt_retro_advent_last_date', 'pt_retro_advent_last_reward', 'pt_retro_advent_last_attempt',
            'pt_retro_attend_last_reward', RETRO_ATTEND_DONE_KEY, RETRO_DAILY_DONE_TS_KEY] },
        'dirtybytes.net': { keys: [dailyOnceDoneKey('dirtybytes.net')] },
        'aftershock.hu': { keys: ['pt_aftershock_advent_last_date', 'pt_aftershock_advent_last_reward', 'pt_aftershock_advent_last_attempt'] },
        'ztracker.cc': { keys: ['pt_ztracker_advent_last_date', 'pt_ztracker_advent_last_reward', 'pt_ztracker_advent_last_attempt'] },
        'speedapp.io': { keys: ['pt_speedapp_doors_last_date', 'pt_speedapp_doors_last_reward', 'pt_speedapp_doors_last_attempt'] },
        'retroflix.net': { keys: ['pt_retroflix_doors_last_date', 'pt_retroflix_doors_last_reward', 'pt_retroflix_doors_last_attempt'] },
        'seedfile.io': { keys: ['pt_seedfile_gift_last_date', 'pt_seedfile_gift_last_reward', 'pt_seedfile_gift_last_attempt', SF_GIFT_NEXT_KEY] },
        'nordicbytes.org': { keys: ['pt_nordic_calendar_last_date', 'pt_nordic_calendar_last_reward', 'pt_nordic_calendar_last_attempt',
            NORDIC_SPIN_NEXT_KEY, NORDIC_SPIN_LAST_REWARD_KEY,
            UNIT3D_SPIN_SEEN_KEY('nordicbytes.org'), UNIT3D_SPIN_MISSED_KEY('nordicbytes.org'),
            UNIT3D_SPIN_RETIRED_KEY('nordicbytes.org'), UNIT3D_SPIN_CHECKED_KEY('nordicbytes.org')] },
        'tracker.vietmediaf.store': { keys: ['pt_vmf_spin_last_date', 'pt_vmf_spin_last_reward', 'pt_vmf_spin_last_attempt'] },
        'c411.org': { keys: ['pt_c411_calendar_last_date', 'pt_c411_calendar_last_reward', 'pt_c411_calendar_last_attempt'] },
        'happyfappy.net': { keys: ['pt_happy_advent_last_date', 'pt_happy_advent_last_reward', 'pt_happy_advent_last_attempt'] },
        'mese-vilag.net': { keys: ['pt_mese_advent_last_date', 'pt_mese_advent_last_reward', 'pt_mese_advent_last_attempt'] },
        'bigcore.eu': { keys: ['pt_bigcore_advent_last_date', 'pt_bigcore_advent_last_reward', 'pt_bigcore_advent_last_attempt'] },
        'punck-tracker.net': { keys: ['pt_punck_advent_last_date', 'pt_punck_advent_last_reward', 'pt_punck_advent_last_attempt'] },
        'torrentmasters.pro': { keys: ['pt_tm_advent_last_date', 'pt_tm_advent_last_reward', 'pt_tm_advent_last_attempt'] },
        'bitbazis.net': { keys: [BB_ADVENT_LAST_DATE_KEY, BB_ADVENT_LAST_REWARD_KEY, BB_ADVENT_ATTEMPT_KEY] },
        'diablotorrent.net': { keys: [DB_ADVENT_LAST_DATE_KEY, DB_ADVENT_LAST_REWARD_KEY, DB_ADVENT_ATTEMPT_KEY] },
        'majomparade.eu': { keys: ['pt_majom_advent_last_date', 'pt_majom_advent_last_reward', 'pt_majom_advent_last_attempt'] },
        'midnightscene.cc': { keys: [MSE_STATE_KEYS.daily.date, MSE_STATE_KEYS.daily.reward, MSE_STATE_KEYS.daily.attempt,
            MSE_STATE_KEYS.advent.date, MSE_STATE_KEYS.advent.reward, MSE_STATE_KEYS.advent.attempt] },
        'generation-free.org': { keys: ['pt_gf_advent_last_date', 'pt_gf_advent_last_reward', 'pt_gf_advent_last_attempt'] },
        'shadow.vip3ra.org': { keys: [SHADOW_ADVENT_LAST_DATE_KEY, SHADOW_ADVENT_LAST_REWARD_KEY, SHADOW_ADVENT_ATTEMPT_KEY] },
        'luminarr.me': { keys: [UG_GIFT_KEYS['luminarr.me'].date, UG_GIFT_KEYS['luminarr.me'].reward, UG_GIFT_KEYS['luminarr.me'].attempt] },
        'homiehelpdesk.net': { keys: [UG_GIFT_KEYS['homiehelpdesk.net'].date, UG_GIFT_KEYS['homiehelpdesk.net'].reward, UG_GIFT_KEYS['homiehelpdesk.net'].attempt] },
        'oldtoons.world': { keys: ['pt_otw_spin_last_date', 'pt_otw_spin_last_reward', 'pt_otw_spin_last_attempt',
            'pt_otw_event_last_date', 'pt_otw_event_last_reward', 'pt_otw_event_last_attempt'] },
        [BHO_HOST]: { keys: ['pt_bho_advent_last_date', 'pt_bho_advent_last_reward', 'pt_bho_advent_last_attempt'] },
        'fileiplay.org': { keys: ['pt_fip_advent_last_date', 'pt_fip_advent_last_reward', 'pt_fip_advent_last_attempt'] },
        [TL_HOST]: { keys: [TL_GIFT_LAST_DATE_KEY, TL_GIFT_LAST_REWARD_KEY, TL_GIFT_ATTEMPT_KEY, TL_GIFTS_PATH_KEY] },
        [HB_HOST]: { keys: [HB_ADVENT_LAST_DATE_KEY, HB_ADVENT_LAST_REWARD_KEY, HB_ADVENT_ATTEMPT_KEY] },
        [BL_HOST]: { keys: [BL_ADVENT_LAST_DATE_KEY, BL_ADVENT_LAST_REWARD_KEY, BL_ADVENT_ATTEMPT_KEY] },
        'dasunerwartete.biz': { keys: [DU_ADVENT_LAST_DATE_KEY, DU_ADVENT_LAST_REWARD_KEY, DU_ADVENT_ATTEMPT_KEY] },
        'alabala.net': { keys: ['pt_ala_advent_last_date', 'pt_ala_advent_last_reward', 'pt_ala_advent_last_attempt'] },
        'torrent.desi': { keys: ['pt_tds_slot_last_date', 'pt_tds_slot_last_reward', 'pt_tds_slot_last_attempt', 'pt_tds_slot_checked_ts'] },
        'docspedia.world': { keys: ['pt_docspedia_spin_last_date', 'pt_docspedia_spin_last_reward', 'pt_docspedia_spin_last_attempt', 'pt_docspedia_spin_next'] },
        [PMR_HOST]: { keys: [PMR_WHEEL_LAST_DATE_KEY, PMR_WHEEL_LAST_REWARD_KEY, PMR_WHEEL_ATTEMPT_KEY, PMR_WHEEL_NEXT_KEY] },
        'peergarden.org': { keys: ['pt_pg_calendar_last_date', 'pt_pg_calendar_last_reward', 'pt_pg_calendar_last_attempt',
            UNIT3D_SPIN_SEEN_KEY(PG_HOST), UNIT3D_SPIN_MISSED_KEY(PG_HOST),
            UNIT3D_SPIN_RETIRED_KEY(PG_HOST), UNIT3D_SPIN_CHECKED_KEY(PG_HOST)] },
        'czteam.me': { keys: ['pt_cz_balance_before'] },
        'seedcore.net': { keys: ['pt_seedcore_bubble_before', 'pt_seedcore_date_before', 'pt_seedcore_bubble_reward_v1'] },
        'digitalcore.club': { keys: ['pt_dc_points', dailyOnceDoneKey('digitalcore.club')] },
    };

function clearHostCache(host) {
    const PREFIXED = [
        STATUS_PREFIX, FAILURE_KEY_PREFIX, DEMOTE_REASON_KEY,
        EVENT_PATH_CACHE_PREFIX, PENDING_EVENTS_PREFIX, MULTI_EVENT_REWARDS_KEY,
    ];
    for (const p of PREFIXED) GM_deleteValue(p + host);
    GM_deleteValue(keyFor(host, 'pumpkin'));
    GM_deleteValue(lastOpenDateKey(host));
    const hostOnly = HOST_STATE_KEYS[host];
    if (hostOnly) for (const k of hostOnly.keys) GM_deleteValue(k);
    try {
        const keys = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const k = sessionStorage.key(i);
            if (k && k.startsWith('pt_')) keys.push(k);
        }
        keys.forEach(k => sessionStorage.removeItem(k));
    } catch (e) {}
}

// ============================================================
// 全局日切 reconcile（2026-12-06）
// 旧 checkDailyReset() 只在「当前页面所在站点」跑，且 auto tab 直接跳过；
// 而批量扫描/领取几乎都在 auto tab 里完成 → 大量站点的日期键永远等不到日切，
// 用户被迫手动点「重置今日」。这里在任务启动时统一对「全部站点」做一次日切：
// 只清日期键 / reward（保留 attempt 冷却与失败计数），避免误伤风控状态。
// 每个 UTC 日 + 每批次只跑一次，通过 GM 戳跨标签页去重。
// ============================================================
const DAY_RECONCILE_KEY = 'pt_day_reconcile_v1_';
/**
 * 每天 UTC 日自动做一次「轻量重置今日」：清掉所有站点的日期键与 reward，
 * 保留 attempt 冷却 / 失败计数 / 状态缓存。等价于用户手动点「重置今日」，
 * 但自动完成，无需人工干预。
 * 安全性：清键后重新扫描时，handler 读服务端页面；若服务端当天格子仍是
 * today-claimed，会重新写回日期键并返回 already，不会重复提交领取请求。
 * 按 UTC 日戳跨标签页去重；force=true 用于手动触发。
 */
function reconcileDayStateAll(force = false) {
    const stamp = new Date().toISOString().slice(0, 10);
    const key = DAY_RECONCILE_KEY + stamp;
    if (!force && GM_getValue(key, false) === true) return 0;
    let cleared = 0;
    const wipe = k => {
        if (!k || typeof k !== 'string') return;
        if (GM_getValue(k, null) !== null) { GM_deleteValue(k); cleared++; }
    };
    // 全局日期/reward 键（RESET_GLOBAL_KEYS 里名字含 date 或 reward 的）
    for (const k of RESET_GLOBAL_KEYS) {
        if (/date|reward/i.test(k)) wipe(k);
    }
    // 各站点 HOST_STATE_KEYS 中登记的日期/reward 键
    for (const cfg of Object.values(HOST_STATE_KEYS)) {
        for (const k of cfg.keys) if (/date|reward/i.test(k)) wipe(k);
    }
    // 2026-12-11：收集奖励（按站点）与 UNIT3D 转盘 reward 键是独立存储，
    // 名字不带 date/reward 前缀、不在 HOST_STATE_KEYS，旧日切一直漏清 → 面板残留旧奖励文字。
    for (const h of Object.keys(ALL_KNOWN_SITES)) {
        wipe(MULTI_EVENT_REWARDS_KEY + h);
        wipe(UNIT3D_SPIN_REWARD_KEY(h));
        wipe(UNIT3D_SPIN_DATE_KEY(h));
    }
    // 每个站点的「上次打开日」键，让 checkDailyReset 在下次打开时正常触发
    for (const h of Object.keys(ALL_KNOWN_SITES)) wipe(lastOpenDateKey(h));
    // 服务端日观测缓存跨日失效，避免昨日 mark 干扰今日判定
    for (const h of Object.keys(ALL_KNOWN_SITES)) wipe(SERVER_DAY_KEY_PREFIX + h);
    // 关键：清掉 claimed/already 的状态缓存。否则 probeAllSitesParallel 会因
    // TTL_RECHECK(12h) 直接复用昨天的 already 状态，压根不读服务端页面 —— 用户
    // 表现为「标注今天已领但实际是昨天的记录，必须手动重置」。attempt 冷却键不动。
    let statusCleared = 0;
    for (const h of Object.keys(ALL_KNOWN_SITES)) {
        const st = getSiteStatus(h);
        if (st && ['claimed', 'already'].includes(st.status)) {
            GM_deleteValue(keyFor(h));
            statusCleared++;
        }
    }
    GM_setValue(key, true);
    log(`[DayState] 每日自动轻量重置完成：清理 ${cleared} 个日期/reward 键、${statusCleared} 个已领状态缓存（UTC ${stamp}）`);
    return cleared + statusCleared;
}

function waitForSiteDone(host, timeout = SEQUENTIAL_TIMEOUT, opts = {}) {
    return new Promise(resolve => {
        const start = Date.now();
        const silentTimeout = opts.silentTimeout || 0;
        const openTs = opts.openTs || 0;
        let settled = false, timer = null, hardTimer = null, listenerId = null;
        const cleanup = () => {
            if (timer) clearInterval(timer);
            if (hardTimer) clearTimeout(hardTimer);
            if (listenerId !== null && typeof GM_removeValueChangeListener === 'function') {
                try { GM_removeValueChangeListener(listenerId); } catch (e) {}
            }
        };
        const finish = r => { if (!settled) { settled = true; cleanup(); resolve(r); } };
        const check = () => {
            if (settled) return true;
            const st = getSiteStatus(host);
            if (isTerminal(st)) { finish(st); return true; }
            const elapsed = Date.now() - start;
            // worker 无回写快速跳过（2026-12-11）：tab 开了但站内脚本没加载/没匹配域名时，
            // 状态 ts 会一直停在开 tab 前。超过 silentTimeout 且 ts 从未前进就提前返回，
            // 避免每站干等满 SEQUENTIAL_TIMEOUT（40s）。只要 worker 写过任何状态（ts 前进），
            // 就恢复正常等待，慢站/CF 验证站不受影响。inactive 探测超时(12s)<silent(15s)，自动不触发。
            if (silentTimeout && elapsed >= silentTimeout && elapsed < timeout
                && (!st.ts || Number(st.ts) <= openTs + WORKER_SILENT_TS_SLACK)) {
                log(`[WaitDone] ${host} worker ${Math.round(silentTimeout / 1000)}s 无状态回写，快速跳过`);
                finish({ status: 'timeout', message: 'worker 未回写（快速跳过）' }); return true;
            }
            if (elapsed > timeout) { finish({ status: 'timeout', message: '等待超时' }); return true; }
            return false;
        };
        if (check()) return;
        timer = setInterval(check, 250);
        try { listenerId = GM_addValueChangeListener(keyFor(host), () => check()); } catch (e) {}
        hardTimer = setTimeout(() => { if (!settled) finish({ status: 'timeout', message: '硬性超时' }); }, timeout + HARD_TIMEOUT_MARGIN);
    });
}

/**
 * 并行领取：等本批站点状态落定即返回，不再固定睡满 6.2 秒。
 * batchStart 之后每个站点的状态 ts 更新且进入终态，即视为该站完成；
 * 全部完成或超时即进下一批。减少空等、又不提高并发数。
 */
function waitForBatchSettled(hosts, batchStart, timeout = 30000) {
    return new Promise(resolve => {
        if (!hosts.length) return resolve();
        const pending = new Set(hosts);
        let done = false;
        const cleanup = () => { if (timer) clearInterval(timer); if (hardTimer) clearTimeout(hardTimer); };
        const finish = () => { if (!done) { done = true; cleanup(); resolve(); } };
        const check = () => {
            if (done) return;
            for (const host of [...pending]) {
                const st = getSiteStatus(host);
                // ts 必须晚于本批开始时间，避免沿用上一批的终态
                if (st && isTerminal(st) && st.ts > batchStart - OPEN_TAB_INTERVAL * 2) pending.delete(host);
            }
            if (!pending.size) { finish(); return; }
            if (Date.now() - batchStart > timeout) finish();
        };
        const timer = setInterval(check, 300);
        const hardTimer = setTimeout(finish, timeout + 1000);
        check();
    });
}

function getScanTargets(excludeHost) {
    const { scan } = siteSets();
    if (excludeHost) scan.delete(excludeHost);
    return [...scan];
}

const has0DayFilesTask = () => !attendanceDone()
    || GM_getValue(SPINWHEEL_NEXT_KEY, 0) <= Date.now()
    || (xmasInSeason() && !xmasDone());
// 转盘 + 降临节日历都是任务；南瓜是顺带试一次的附加动作，不能让它单独把 yu-scene 永久钉在任务列表里
/**
 * 通用「站点今日是否还有任务」判定工厂。
 * 合并 17 个同构的 hasXxxTask：统一处理活动季/已领/短冷却/失败冷却/12h 状态抑制。
 * opts: { host, season, done, cooling, sub, ttl statuses }
 *   season/done/cooling: 无参函数（缺省视为跳过该项）
 *   ttlStatuses: 可选，命中这些状态且 12h 内视为无需处理（解决站点时区跨日错位）
 */
function makeHasTask(opts) {
    // 委派统一决策入口。原语义：只有显式 ttlStatuses 才抑制终态、status 缺失视为可做。
    // statePolicy='task' 保留这一点；ttlMs 沿用原来的 12h。
    return () => decideSiteAction(opts.host, { ...opts, statePolicy: 'task', ttlMs: opts.ttlMs ?? 12 * HOUR }) === 'claim';
}
const TTL_CLAIMED = ['claimed', 'already', 'notopen'];
const TTL_CLAIMED_NO_NOTOPEN = ['claimed', 'already'];

const hasYusceneTask = () => !yusceneWheelDone() || (yusAdventInSeason() && !yusAdventDone());
const hasFilelistTask = () => (!flSpinEnded() && GM_getValue(FILELIST_SPIN_NEXT_KEY, 0) <= Date.now()) || flGiftPending();
// NordicBytes：转盘到期（且未被判阶段性结束）或圣诞日历当天未领，都算需要串行处理
const hasNordicTask = () => (!unit3dSpinIsRetired('nordicbytes.org') && unit3dSpinNext('nordicbytes.org') <= Date.now())
    || (nordicCalendarInSeason() && !nordicCalendarDone());
// Peergarden 同理：转盘 + 圣诞日历两个独立任务，状态键互不干扰。
const hasPeergardenTask = () => (!unit3dSpinIsRetired(PG_HOST) && unit3dSpinNext(PG_HOST) <= Date.now())
    || (pgCalendarInSeason() && !pgCalendarDone());
// VietMediaF：今日免费转盘未领且不在短冷却内才算任务，避免反复请求站点。
// 失败后按 FAILED_COOLDOWN 抑制重试；但不能用 needsRecheck 挡成功状态，否则次日新的一天会被昨天的 claimed 挡住。
const hasVmfTask = makeHasTask({ host: VMF_SPIN_HOST, done: vmfSpinDone, cooling: vmfSpinCooling });
const hasAftershockTask = makeHasTask({ noFailGuard: true, host: 'aftershock.hu', season: aftershockAdventInSeason, done: aftershockAdventDone, cooling: aftershockAdventCooling });
// ztracker.cc 圣诞日历：12/1–12/25 且当天未领、不在失败冷却内才算任务。
const hasZtrackerTask = makeHasTask({ noFailGuard: true, host: ZT_HOST, season: ztAdventInSeason, done: ztAdventDone, cooling: ztAdventCooling });
// speedapp.io Christmas week：12/19–12/25 且当天未领、不在失败冷却内才算任务。
const hasSpeedAppTask = makeHasTask({ noFailGuard: true, host: SA_HOST, season: saAdventInSeason, done: saAdventDone, cooling: saAdventCooling });
// retroflix.net Christmas week：与 speedapp 同平台同活动季（12/19–12/25）。
const hasRetroFlixTask = makeHasTask({ noFailGuard: true, host: RF_HOST, season: rfAdventInSeason, done: rfAdventDone, cooling: rfAdventCooling });
// seedfile.io Christmas gift：12/20–1/15 跨年且当日未领、不在失败冷却内才算任务。
const hasSeedFileTask = makeHasTask({ noFailGuard: true, host: SF_HOST, season: sfGiftInSeason, done: sfGiftDone, cooling: sfGiftCooling });

// c411 圣诞日历：只在 12/1–12/24 且今日未领、不在短冷却内才算任务。
const hasC411Task = makeHasTask({ noFailGuard: true, host: C411_HOST, season: c411CalendarInSeason, done: c411CalendarDone, cooling: c411CalendarCooling });

// happyfappy 圣诞日历同理（UTC 日界）。
const hasHappyTask = makeHasTask({ noFailGuard: true, host: HAPPY_HOST, season: happyAdventInSeason, done: happyAdventDone, cooling: happyAdventCooling });

// mese-vilag / bigcore 圣诞日历：失败后按统一失败冷却抑制，避免每轮重复 POST。
const hasHuAdventTask = host => makeHasTask({
    host, season: () => meseAdventInSeason(host),
    done: () => meseAdventDone(host), cooling: () => meseAdventCooling(host),
})();
const hasIhdReelTask = makeHasTask({ host: IHD_HOST, season: ihdReelInSeason, done: ihdReelDone, cooling: ihdReelCooling });
const hasMeseTask = () => hasHuAdventTask(MESE_HOST);
const hasBigcoreTask = () => hasHuAdventTask(BIGCORE_HOST);
const hasPunckTask = () => hasHuAdventTask(PUNCK_HOST);
const hasBlTask = () => hasHuAdventTask(BL_HOST);
const hasTmTask = () => hasHuAdventTask(TM_HOST);
const hasBbTask = () => hasHuAdventTask(BB_HOST);
// majomparade 圣诞日历：当天可领取且不在短冷却/失败冷却内才算任务。
const hasMajomTask = makeHasTask({ host: MAJOM_HOST, season: majomAdventInSeason, done: majomAdventDone, cooling: majomAdventCooling });
const hasGfTask = makeHasTask({ host: GF_HOST, season: gfAdventInSeason, done: gfAdventDone, cooling: gfAdventCooling });
const hasAlaTask = makeHasTask({ host: ALA_HOST, season: alaAdventInSeason, done: alaAdventDone, cooling: alaAdventCooling });
// 站点时区与浏览器可能差一天；今日键只作面板显示，真正任务状态以站点页面探针为准，
// 成功/已领后由 12h 状态 TTL 抑制重复处理。统一入口默认终态集合已覆盖这三类。
const hasUgGiftTask = host => decideSiteAction(host, {
    season: () => ugGiftInSeason(host),
    done: () => ugGiftDone(host), // 2026-12-11：用当天日期键判「今日已领」，避免状态 TTL 跨日把新的一天误挡住
    cooling: () => ugGiftCooling(host),
    ttlStatuses: ['claimed', 'already', 'notopen'],
}) === 'claim';
// clearjav.com 圣诞日历：活动期内未领且不在短冷却/失败冷却内才算任务。
const hasCjTask = makeHasTask({ host: CJ_HOST, season: cjAdventInSeason, done: cjAdventDone, cooling: cjAdventCooling, ttlStatuses: TTL_CLAIMED });
const hasHtTask = makeHasTask({ host: HT_HOST, season: htAdventInSeason, done: htAdventDone, cooling: htAdventCooling, ttlStatuses: TTL_CLAIMED });
const hasDbTask = makeHasTask({ host: DB_HOST, season: dbAdventInSeason, done: dbAdventDone, cooling: dbAdventCooling, ttlStatuses: TTL_CLAIMED });
const hasHdtTask = makeHasTask({ host: HDT_HOST, done: hdtGiftDone, cooling: hdtGiftCooling, ttlStatuses: TTL_CLAIMED_NO_NOTOPEN });
const hasOtwEventTask = makeHasTask({ host: OTW_EVENT_HOST, sub: 'event', season: otwEventInSeason, done: otwEventDone, cooling: otwEventCooling, ttlStatuses: TTL_CLAIMED });
const hasOtwTask = makeHasTask({ host: OTW_SPIN_HOST, done: otwSpinDone, cooling: otwSpinCooling });
// shadow.vip3ra.org：每日礼物（主状态，靠 status TTL）+ 降临节日历（子状态 advent）任一未完成都要进队列
const hasShadowGiftTask = makeHasTask({ host: SHADOW_ADVENT_HOST, ttlStatuses: TTL_CLAIMED });
const hasShadowAdventTask = makeHasTask({ host: SHADOW_ADVENT_HOST, sub: 'advent', season: shadowAdventInSeason, done: shadowAdventDone, cooling: shadowAdventCooling, ttlStatuses: TTL_CLAIMED });
const hasBhoTask = makeHasTask({ host: BHO_HOST, season: bhoAdventInSeason, done: bhoAdventDone, cooling: bhoAdventCooling });
const hasFipTask = makeHasTask({ host: FIP_HOST, season: fipAdventInSeason, done: fipAdventDone, cooling: fipAdventCooling });
const hasTlGiftTask = makeHasTask({ host: TL_HOST, season: tlGiftInSeason, done: tlGiftDone, cooling: tlGiftCooling });
const hasHbAdventTask = makeHasTask({ host: HB_HOST, season: hbAdventInSeason, done: hbAdventDone, cooling: hbAdventCooling });
const hasDuTask = makeHasTask({ host: DU_HOST, season: duAdventInSeason, done: duAdventDone, cooling: duAdventCooling });
const hasDocspediaTask = () => decideSiteAction(DP_HOST, {
    done: () => { const next = dpSpinNextTs(); return next ? next > Date.now() : dpSpinDone(); },
    cooling: dpSpinCooling,
    statePolicy: 'task', // 原版只看 failed 冷却，不抑制终态
}) === 'claim';
const hasPmrWheelTask = () => decideSiteAction(PMR_HOST, {
    done: () => { const next = pmrSpinNext(); return next ? next > Date.now() : pmrSpinDone(); },
    cooling: pmrSpinCooling,
    statePolicy: 'task',
}) === 'claim';

const NEXT_TS_TABS = [
    { key: SPINWHEEL_NEXT_KEY, host: '0dayfiles.net', path: '/spin-wheel', url: 'https://0dayfiles.net/spin-wheel' },
    { key: MYFUNZONE_SPIN_NEXT_KEY, host: 'myfunzone.org', path: '/wheel', url: 'https://myfunzone.org/wheel' },
    { key: FILELIST_SPIN_NEXT_KEY, host: 'filelist.io', path: '/spin.php', url: 'https://filelist.io/spin.php', when: () => !flSpinEnded() },
    { key: FL_GIFT_NEXT_KEY, host: 'filelist.io', path: '/gift.php', url: `https://${FL_GIFT_HOST}${FL_GIFT_PATH}`, task: ':gift' },
    // 2026-12-28：seedfile 礼物按滚动 24h 冷却（页面倒计时），到期自动补领
    { key: SF_GIFT_NEXT_KEY, host: 'seedfile.io', path: '/gift', url: `${SF_ORIGIN}${SF_GIFT_PATH}`, task: ':gift', when: () => sfGiftInSeason() },
];
function checkNextTsTab(t) {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (isHardPaused(t.host)) return;
    if (t.when && !t.when()) return;
    const nextTs = GM_getValue(t.key, 0);
    if (!nextTs || nextTs > Date.now()) return;
    if (HOST === t.host && location.pathname === t.path) return;
    // 1 次机会转盘：领到后 next 键被推到 24h 后，自然停；失败每天最多再试 2 次
    // 同站双任务（filelist 转盘 + 圣诞礼物）用独立 task 名，避免共享每日复查额度互相挡掉
    const task = 'nextts:' + t.host + (t.task || '');
    if (autoAttemptGate(task)) return;
    autoAttemptBump(task);
    GM_setValue(t.key, 0);
    log(`[NextTs] 到期自动复查：${t.host}${t.task || ''}（余 ${Math.round((Date.now() - nextTs) / 1000)}s）`);
    spawnClaimTab(t.url + CLAIM_HASH);
}
// 2026-12-27：Spin 下线后每 12h 后台 silent 复核（不开标签、不发礼物请求），
// 一旦活动重新上线立即解除下线标记、恢复 Spin 行与入口。
async function checkFilelistSpinRecovery() {
    if (!flSpinEnded()) return;
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked() || isHardPaused('filelist.io')) return;
    if (Date.now() - GM_getValue(FL_SPIN_CHECKED_KEY, 0) < FL_SPIN_RECHECK_TICK) return;
    GM_setValue(FL_SPIN_CHECKED_KEY, Date.now());
    const st = await filelistProbe();
    if (st.status !== 'inactive') {
        log(`[FileList] 后台低频复核：Spin 活动恢复（${st.status} · ${st.message || ''}）`);
        try { refreshUI(); } catch (e) {}
    }
}
function check0DayFilesAttendance() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (isHardPaused('0dayfiles.net')) return;
    if (location.pathname === '/attendance' || location.pathname === '/spin-wheel') return;
    if (attendanceDone()) return;
    // 故障站：每天最多自动扫 2 次
    if (autoAttemptGate('attendance:0dayfiles.net')) return;
    if (Date.now() - GM_getValue(ATTENDANCE_LAST_ATTEMPT_KEY, 0) < ATTENDANCE_ATTEMPT_COOLDOWN) return;
    autoAttemptBump('attendance:0dayfiles.net');
    bumpRetryFail(ATTENDANCE_LAST_ATTEMPT_KEY);
    spawnClaimTab('https://0dayfiles.net/attendance' + CLAIM_HASH);
}
function check0DayFilesXmas() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (isHardPaused('0dayfiles.net')) return;
    if (location.pathname.includes('/holidays/christmas')) return;
    if (!xmasInSeason() || xmasDone()) return;
    // 故障站：每天最多自动扫 2 次
    if (autoAttemptGate('xmas:0dayfiles.net')) return;
    if (Date.now() - GM_getValue(XMAS_ATTEMPT_KEY, 0) < XMAS_ATTEMPT_COOLDOWN) return;
    autoAttemptBump('xmas:0dayfiles.net');
    bumpRetryFail(XMAS_ATTEMPT_KEY);
    spawnClaimTab('https://0dayfiles.net' + XMAS_ADVENT_PATH + CLAIM_HASH);
}
async function checkNordicCalendar() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (!nordicCalendarInSeason() || nordicCalendarDone()) return;
    // 1 次机会日历：领到即停（done 判定）；失败每天最多自动扫 2 次
    if (autoAttemptGate('nordic-calendar')) return;
    autoAttemptBump('nordic-calendar');
    // API 直领不依赖当前页 DOM，也不需要开 tab；冷却由 nordicCalendarClaim 自己设置。
    setSiteStatus(NORDIC_HOST, await claimOnNordicCalendar());
    try { renderDashboard(); } catch (e) {}
}
function checkPeergardenCalendar() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (!pgCalendarInSeason() || pgCalendarDone()) return;
    // 1 次机会日历：领到即停；失败每天最多自动扫 2 次
    if (autoAttemptGate('pg-calendar')) return;
    autoAttemptBump('pg-calendar');
    // API 直领不依赖当前页 DOM，不需要开 tab；在日历页时也照常领取（旧版在这里 return，
    // 指望 runClaim 兜底，但用户手动打开日历页没有 #pt-claim hash，runClaim 不跑 → 永远不领）。
    // 冷却由 pgCalendarClaim 自己设置。
    pgCalendarClaim();
}
async function checkYusceneAdvent() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (!yusAdventInSeason() || yusAdventDone()) return;
    // 1 次机会降临节：领到即停；失败每天最多自动扫 2 次
    if (autoAttemptGate('yus-advent')) return;
    autoAttemptBump('yus-advent');
    // 表单直领不依赖当前页 DOM；冷却由 yusAdventClaim 自己设置。
    // 2026-12-11：降临节结果写子状态，不能覆盖主状态（主状态是「转盘」，
    // 旧版把 +2 FL 写进主状态 → 面板把降临节奖励误显示成转盘已领）。
    setSiteStatus('yu-scene.net', await claimOnYusAdvent(), 'yusadvent');
    try { renderDashboard(); } catch (e) {}
}
function checkYusceneSpin() {
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    const nextTs = GM_getValue(YUSCENE_SPIN_NEXT_KEY, 0);
    if (nextTs > Date.now() && pumpkinDone()) return;
    if (HOST === 'yu-scene.net' && (location.pathname === '/prize-wheel' || location.hash === PUMPKIN_HASH)) return;
    // 1 次机会转盘/南瓜：领到即停；失败每天最多自动扫 2 次
    const task = 'yus-spin';
    if (autoAttemptGate(task)) return;
    if (nextTs <= Date.now()) {
        autoAttemptBump(task);
        GM_setValue(YUSCENE_SPIN_NEXT_KEY, 0);
        spawnClaimTab('https://yu-scene.net/prize-wheel' + CLAIM_HASH);
    } else if (pumpkinRetryable()) {
        autoAttemptBump(task);
        spawnClaimTab('https://yu-scene.net/' + PUMPKIN_HASH);
    }
}
function startSpinTimers() {
    // 只有拿到调度租约的标签页才启动全局定时器；心跳维持租约，关闭页面后自动过期。
    if (!_timers.sched) _timers.sched = setInterval(touchScheduler, TASK_HEARTBEAT_MS);
    if (!_timers.spin) {
        NEXT_TS_TABS.forEach(checkNextTsTab);
        checkFilelistSpinRecovery();
        // 1 分钟轮询：到期开标签 + 兜底刷新面板（防止后台标签写值后跨标签监听漏刷）
        _timers.spin = setInterval(() => {
            NEXT_TS_TABS.forEach(checkNextTsTab);
            checkFilelistSpinRecovery();
            // 2026-12-29：僵尸扫描自愈（执行标签页被冻结/丢弃后，阶段 1 会静默挂死）
            try { checkZombieScanRecovery(); } catch (e) {}
            try { refreshUI(); } catch (e) {}
        }, NEXT_TS_POLL_TICK);
    }
    if (!_timers.attendance) {
        setTimeout(check0DayFilesAttendance, ATTENDANCE_FIRST_DELAY);
        _timers.attendance = setInterval(check0DayFilesAttendance, ATTENDANCE_CHECK_TICK);
    }
    if (!_timers.xmas) {
        setTimeout(check0DayFilesXmas, ATTENDANCE_FIRST_DELAY + 3000);
        _timers.xmas = setInterval(check0DayFilesXmas, XMAS_CHECK_TICK);
    }
    if (!_timers.yuscene) {
        checkYusceneSpin();
        _timers.yuscene = setInterval(checkYusceneSpin, SPIN_CHECK_TICK);
    }
    if (!_timers.yusAdvent) {
        setTimeout(checkYusceneAdvent, ATTENDANCE_FIRST_DELAY + 12000);
        _timers.yusAdvent = setInterval(checkYusceneAdvent, XMAS_CHECK_TICK);
    }
    if (!_timers.nordicCal) {
        setTimeout(checkNordicCalendar, ATTENDANCE_FIRST_DELAY + 6000);
        _timers.nordicCal = setInterval(checkNordicCalendar, XMAS_CHECK_TICK);
    }
    if (!_timers.pgCal) {
        setTimeout(checkPeergardenCalendar, ATTENDANCE_FIRST_DELAY + 9000);
        _timers.pgCal = setInterval(checkPeergardenCalendar, XMAS_CHECK_TICK);
    }
    // 多机会 SPIN（nordicbytes/peergarden）：按面板配置的间隔复查当天追加转盘次数。
    // 定时器用固定的 30 分钟轮询粒度，实际间隔由 checkMultiSpin 内部按配置判断——
    // 这样用户在面板改间隔后立即生效，不必重建定时器；也不受 NEXT_TS_TABS 的 10 分钟高频影响。
    if (!_timers.multiSpin) {
        _timers.multiSpin = setInterval(() => {
            checkMultiSpin('nordicbytes.org');
            checkMultiSpin(PG_HOST);
        }, MULTISPIN_POLL_TICK);
    }
}
function maybeAutoScan() {
    if (!isSchedulerLeader()) return;
    if (GM_getValue(AUTO_SCAN_ENABLED, false) !== true || isTaskLocked()) return;
    if (isAutoScanRunning || isSequentialRunning) return;
    if (Date.now() - GM_getValue(AUTO_SCAN_TIME_KEY, 0) < TTL_AUTO_SCAN_MIN) return;
    // 先占位再派发，避免同一批里多个定时器入口抢跑。
    GM_setValue(AUTO_SCAN_TIME_KEY, Date.now());
    setTimeout(() => { if (!isTaskLocked()) startAutoScan(true); }, 3000);
}

async function withTab(host, url, timeout, tabKey = host) {
    // 优化：强制静默打开标签页
    const isAuto = isAutoOpenedTab() || location.hash === CLAIM_HASH || location.hash === DETECT_HASH;
    markHostBusy(host, Math.max(timeout || SEQUENTIAL_TIMEOUT, 60 * 1000) + 60 * 1000);
    try {
        // 记录开 tab 前的状态时间戳，用于识别 worker 是否真的回写过（无回写则快速跳过）
        const openTs = Number(getSiteStatus(host).ts) || 0;
        openTabQ(tabKey, url, !isAuto);
        await waitForSiteDone(host, timeout, { silentTimeout: WORKER_SILENT_TIMEOUT, openTs });
        return getSiteStatus(host);
    } finally {
        closeTab(tabKey);
        unmarkHostBusy(host);
    }
}

async function runPumpkinTab(host, { active = false, waitMs = 20000 } = {}) {
    if (!pumpkinRetryable()) return false;
    const key = host + '#pumpkin';
    closeTab(key); // 👈 新增：打开前先强制清理可能残留的旧标签页
    openTabQ(key, buildClaimUrl(host, 'pumpkin'), active);
    const start = Date.now();
    while (Date.now() - start < waitMs) {
        if (pumpkinDone()) break;
        await sleep(500);
    }
    closeTab(key);
    return true;
}

// RetroToon 两项任务严格串行：签到 tab 关闭后再开日历 tab，且同一时刻只允许一个日历 tab。
// 2026-12-12：不再依赖「签到页内跳日历」的串联，避免新旧两个日历页同时存在轮换 CSRF token。
async function runRetroAdventTab({ active = false, waitMs = 30000 } = {}) {
    if (!retroAdventInSeason() || retroAdventDone()) return false;
    const key = 'retrotoon.world#advent';
    await sleep(400); // 等签到 tab 彻底卸载，避免两页同时存在顶掉 token
    if (retroAdventDone()) return false;
    const old = tabRegistry[key];
    if (!old || old.closed) openTabQ(key, buildClaimUrl('retrotoon.world', 'advent'), active);
    const start = Date.now();
    await waitFor(() => {
        const st = getSiteStatus('retrotoon.world');
        return (isSettled(st) && st.ts > start) || Date.now() - start > waitMs;
    }, waitMs, 500);
    closeTab(key);
    return true;
}

// NordicBytes 转盘与圣诞日历共用 host 状态；日历改为 API 直领，不再开 tab 抢标签页。
async function runNordicCalendarTab({ active = false, waitMs = 30000 } = {}) {
    if (!nordicCalendarInSeason() || nordicCalendarDone()) return false;
    log(`[Sequential] ${NORDIC_HOST} 开始附加日历任务`);
    const r = await claimOnNordicCalendar();
    // 只允许终态覆盖主任务状态；非终态（网络卡住/半途结果）保留原状态，避免 UI 停在「领取中」。
    if (!r || !isTerminal(r)) {
        log(`[Sequential] ${NORDIC_HOST} 附加日历未返回终态，保留原状态：${r && r.status || '无响应'}`);
        return false;
    }
    log(`[Sequential] ${NORDIC_HOST} 附加日历完成：${r.status}`);
    setSiteStatus(NORDIC_HOST, r);
    try { renderDashboard(); } catch (e) {}
    return true;
}
/** 附加任务看门狗：任何单站附加动作卡住都不能拖死整条串行队列。 */
function withTaskGuard(task, ms, label) {
    let timer = null;
    return Promise.race([
        Promise.resolve()
            .then(() => task())
            .catch(e => { logError(`[Sequential] ${label} 异常`, e && (e.stack || e.message) || e); return null; })
            .finally(() => { if (timer) clearTimeout(timer); }),
        new Promise(resolve => {
            timer = setTimeout(() => {
                log(`[Sequential] ${label} 超过 ${Math.round(ms / 1000)}s，强制继续下一站`);
                resolve(null);
            }, ms);
        }),
    ]);
}

async function startAutoScan(isAuto = false) {
    if (isAutoScanRunning || isSequentialRunning) {
        log('[Scan] 跳过：本页已有扫描/串行领取在运行');
        return;
    }
    // 每日自动轻量重置：跨站点日界时清掉陈旧日期键，替代手动「重置今日」。
    // 只清日期/reward，不动 attempt 冷却；每个 UTC 日只跑一次。
    try { reconcileDayStateAll(); } catch (e) { logWarn('[DayState] reconcile 异常', e && e.message); }
    // 2026-12-27：年度圣诞季终的纯日历站直接落季终终态并移出扫描队列，不占探测预算
    const scanTargets = getScanTargets(HOST);
    const xmasEndedTargets = scanTargets.filter(h =>
        ANNUAL_XMAS_ENDS[h] && !XMAS_ENDED_KEEP_MAIN.has(h) && annualXmasEnded(h));
    for (const h of xmasEndedTargets) setSiteStatus(h, { status: 'skip', message: XMAS_ENDED_MSG });
    let allTargets = scanTargets.filter(h => !xmasEndedTargets.includes(h)).slice(0, AUTO_SCAN_CFG.maxPerRun);
    // 2026-12-29：续跑上次被中断的扫描（执行标签页被 Chrome 冻结/丢弃/关闭）。
    // recoverZombieScan() 同时清理残留任务锁、放开当日流水线占位键，
    // 使「每日流水线」的当天占位不会把这一轮卡死在阶段 1。
    const zombieHosts = recoverZombieScan() || [];
    if (zombieHosts.length) {
        const front = zombieHosts.filter(h => allTargets.includes(h));
        if (front.length) {
            allTargets = [...front, ...allTargets.filter(h => !front.includes(h))];
            log(`[Scan] 续跑优先队列（${front.length} 站）：${front.join('、')}`);
        }
    }
    if (!allTargets.length) { GM_setValue(AUTO_SCAN_TIME_KEY, Date.now()); renderStats(); return; }    if (!tryAcquireTaskLock('autoScan')) {
        showToast('⏳ 其它标签页任务运行中，请稍后再试');
        return;
    }
    isAutoScanRunning = true;
    renderStats(); toggleButtons(true);
    try {
        if (HOST === '0dayfiles.net') {
            if (!attendanceDone()) {
                bumpRetryFail(ATTENDANCE_LAST_ATTEMPT_KEY);
                spawnClaimTab('https://0dayfiles.net/attendance' + CLAIM_HASH);
            }
            if (GM_getValue(SPINWHEEL_NEXT_KEY, 0) <= Date.now()) {
                GM_setValue(SPINWHEEL_NEXT_KEY, 0);
                spawnClaimTab('https://0dayfiles.net/spin-wheel' + CLAIM_HASH);
            }
            if (xmasInSeason() && !xmasDone() && Date.now() - GM_getValue(XMAS_ATTEMPT_KEY, 0) >= XMAS_ATTEMPT_COOLDOWN) {
                bumpRetryFail(XMAS_ATTEMPT_KEY);
                // 和签到/转盘错开一点，避免同一站点三个后台标签同时抢状态
                setTimeout(() => spawnClaimTab('https://0dayfiles.net' + XMAS_ADVENT_PATH + CLAIM_HASH), 900);
            }
        }
        log(`[Scan] 阶段 1：并发探测 ${allTargets.length} 个站点`);
        // 探测是纯 HTTP（不开 tab、无状态写入），6 并发安全；领取仍保持 3 站/批
        const probeResults = await probeAllSitesParallel(allTargets, 6);
        const needTabHosts = [], claimTargets = [];
        for (const host of allTargets) {
            const r = probeResults[host];
            if (GM_getValue(PROBE_MODE_KEY, 'gm_xhr') === 'tab' || (r && r.needsTab)) needTabHosts.push(host);
            else if (r && r.status === 'available') claimTargets.push(host);
            else if (host === 'yu-scene.net' && r && r.status === 'already' && hasYusceneTask()) claimTargets.push(host);
        }
        log(`[Scan] 阶段 2a：特殊站点开 tab 探测/领取 (${needTabHosts.length} 个)`);
        for (let i = 0; i < needTabHosts.length; i++) {
            const host = needTabHosts[i];
            const st0 = getSiteStatus(host);
            if (st0.status === 'claimed' || st0.status === 'already') continue;
            setSiteStatus(host, { status: 'pending', message: 'tab 探测中...' });
            const isInactiveHost = !!KNOWN_INACTIVE[host] || getAutoDemoted().includes(host);
            // 2026-12-15：所有后台超时站都转 tab 复核（不再只限 4 站）。这些站一旦被自动降级，
            // 就会走 12s 的 INACTIVE_DETECT_TIMEOUT，页面环境常加载不完就误判失败；
            // 统一给足 40s（SEQUENTIAL_TIMEOUT），确保重试能像手动打开一样拿到真实状态。
            const detectTimeout = SEQUENTIAL_TIMEOUT;
            const afterSt = await withTab(host, buildClaimUrl(host, 'detect'), detectTimeout);
            if (afterSt.status === 'pending' || afterSt.status === 'claiming') {
                setSiteStatus(host, { status: 'timeout', message: '探测超时' });
            }
            if (afterSt.status === 'available' || TAB_ONLY_HANDLERS.has(SITES[host] && SITES[host].handler)) {
                claimTargets.push(host);
            }
            if (i < needTabHosts.length - 1) await sleep(AUTO_SCAN_CFG.intervalBetween);
        }
        log(`[Scan] 阶段 2b：为检测到可领取的站点开 tab 领取 (${claimTargets.length} 个)`);
        for (let i = 0; i < claimTargets.length; i++) {
            const host = claimTargets[i];
            setSiteStatus(host, { status: 'pending', message: '领取中...' });
            if (host === 'yu-scene.net') {
                const wheelSt = getSiteStatus(host);
                if (['maintenance', 'failed', 'auth'].includes(wheelSt.status)) {
                    log(`[Scan] ${host} 状态为 ${wheelSt.status}，跳过`);
                    continue;
                }
                if (!yusceneWheelDone()) await withTab(host, buildClaimUrl(host, 'claim'), SEQUENTIAL_TIMEOUT);
                await sleep(SEQUENTIAL_GAP);
                await runPumpkinTab(host);
                continue;
            }
            await withTab(host, buildClaimUrl(host), SEQUENTIAL_TIMEOUT);
            if (host === 'nordicbytes.org') {
                await sleep(SEQUENTIAL_GAP);
                const nbSt = getSiteStatus(host);
                if (!['auth', 'maintenance', 'ssl'].includes(nbSt.status)) await runNordicCalendarTab({ active: false });
            }
            if (host === PG_HOST) {
                await sleep(SEQUENTIAL_GAP);
                const pgSt = getSiteStatus(host);
                if (!['auth', 'maintenance', 'ssl'].includes(pgSt.status)) {
                    await withTaskGuard(() => pgCalendarClaim(), 45000, `${host} 圣诞日历附加任务`);
                }
            }
            if (host === 'retrotoon.world') {
                await sleep(SEQUENTIAL_GAP);
                await withTaskGuard(() => runRetroAdventTab({ active: false }), 60000, 'retrotoon 圣诞日历附加任务');
            }
            if (i < claimTargets.length - 1) await sleep(AUTO_SCAN_CFG.intervalBetween);
        }
        // 扫描结束后统一提醒所有未登录站点，而不是只在单个站点状态里显示
        const authHosts = allTargets.filter(h =>
            (probeResults[h] && probeResults[h].status === 'auth') || getSiteStatus(h).status === 'auth');
        if (authHosts.length) {
            const shown = authHosts.slice(0, 4).join('、') + (authHosts.length > 4 ? ` 等 ${authHosts.length} 个` : '');
            const msg = `🔒 有 ${authHosts.length} 个站点未登录：${shown}`;
            log(`[Scan] ${msg}（完整列表：${authHosts.join('、')}）`);
            showToast(msg);
        }
        log(`[Scan] 完成：总计 ${allTargets.length}，开 tab 领取 ${claimTargets.length}，特殊 tab 探测 ${needTabHosts.length}`);
    } finally {
        isAutoScanRunning = false;
        releaseTaskLock();
        toggleButtons(false);
        refreshUI();
        GM_setValue(AUTO_SCAN_TIME_KEY, Date.now());
        // 2026-12-29：标记本轮扫描正常结束（未写 'done' 时会被其它标签页判定为僵尸扫描）
        writeScanProgress('done', 0, 0, []);
    }
}

async function runSequential(hosts, { taskName, activeTab, pendingMessage, stateFlag }) {
    if (isSequentialRunning || isAutoScanRunning) {
        log(`[Sequential] 跳过：本页已有扫描/串行领取在运行 (${taskName})`);
        return;
    }
    if (!tryAcquireTaskLock(taskName)) {
        showToast('⏳ 其它标签页任务运行中，请稍后再试');
        return;
    }
    if (!hosts.length) { releaseTaskLock(); alert('没有需要处理的任务'); return; }
    stateFlag(true);
    renderStats(); toggleButtons(true);
    try {
        for (let i = 0; i < hosts.length; i++) {
            const host = hosts[i];
            log(`[Sequential] 进度 ${i + 1}/${hosts.length} ${host}`);
            markHostBusy(host, SEQUENTIAL_TIMEOUT + 60 * 1000);
            setSiteStatus(host, { status: 'pending', message: pendingMessage });
            try {
                // 优化：强制静默打开
                const claimUrl = buildClaimUrl(host);
                log(`[Sequential] 打开 ${host} → ${claimUrl}`);
                openTabQ(host, claimUrl, activeTab);
                let result = await waitForSiteDone(host);
                if (result.status === 'timeout' && !isTerminal(getSiteStatus(host))) {
                    // worker 一次都没 enter：多为后台标签被浏览器节流/未真正加载。
                    // 前台激活重试一次（closeTab 会释放 intent，重开生成新 token），仍失败才判 timeout。
                    log(`[Sequential] ${host} worker 未回写，前台激活重试一次`);
                    try { closeTab(host); } catch (e) {}
                    await sleep(400);
                    openTabQ(host, claimUrl, true);
                    result = await waitForSiteDone(host, Math.min(SEQUENTIAL_TIMEOUT, 25000));
                }
                if (result.status === 'timeout' && !isTerminal(getSiteStatus(host))) {
                    setSiteStatus(host, { status: 'timeout', message: `${result.message || '超时'}（重试后 worker 仍未回写，请手动点该站重试）` });
                }
            } finally {
                closeTab(host);
                unmarkHostBusy(host);
            }
            if (host === 'yu-scene.net') {
                await sleep(SEQUENTIAL_GAP);
                const wheelSt = getSiteStatus(host);
                if (['maintenance', 'failed', 'timeout', 'auth'].includes(wheelSt.status)) {
                    log(`[Sequential] ${host} 状态为 ${wheelSt.status}，跳过南瓜`);
                    continue;
                }
                await withTaskGuard(() => runPumpkinTab(host, { active: activeTab }), 60000, `${host} 南瓜附加任务`);
            }
            if (host === 'nordicbytes.org') {
                await sleep(SEQUENTIAL_GAP);
                const nbSt = getSiteStatus(host);
                if (['maintenance', 'auth', 'ssl'].includes(nbSt.status)) {
                    log(`[Sequential] ${host} 状态为 ${nbSt.status}，跳过圣诞日历`);
                    continue;
                }
                await withTaskGuard(() => runNordicCalendarTab({ active: activeTab }), 30000, `${host} 圣诞日历附加任务`);
            }
            if (host === PG_HOST) {
                await sleep(SEQUENTIAL_GAP);
                const pgSt = getSiteStatus(host);
                if (['maintenance', 'auth', 'ssl'].includes(pgSt.status)) {
                    log(`[Sequential] ${host} 状态为 ${pgSt.status}，跳过圣诞日历`);
                    continue;
                }
                await withTaskGuard(() => pgCalendarClaim(), 45000, `${host} 圣诞日历附加任务`);
            }
            if (host === 'retrotoon.world') {
                await sleep(SEQUENTIAL_GAP);
                const rtSt = getSiteStatus(host);
                if (['maintenance', 'auth', 'ssl'].includes(rtSt.status)) {
                    log(`[Sequential] ${host} 状态为 ${rtSt.status}，跳过圣诞日历`);
                    continue;
                }
                await withTaskGuard(() => runRetroAdventTab({ active: activeTab }), 60000, `${host} 圣诞日历附加任务`);
            }
            // 每站结束强制刷新统计，避免跨标签页监听器漏触发时进度数停在旧值。
            try { renderStats(); } catch (e) {}
            if (i < hosts.length - 1) await sleep(SEQUENTIAL_GAP);
        }
    } finally {
        stateFlag(false);
        releaseTaskLock();
        toggleButtons(false);
        refreshUI();
    }
}

function pickWorkHosts() {
    return Object.keys(getActiveSites()).filter(h => {
        if (h === '0dayfiles.net') return has0DayFilesTask();
        if (h === 'retrotoon.world') return !retroBothDone24h() && (needsRecheck(h) || (retroAdventInSeason() && !retroAdventDone()));
        if (h === 'dirtybytes.net' || h === 'digitalcore.club') return !dailyOnceDone(h);
        if (h === 'yu-scene.net') return hasYusceneTask();
        if (h === 'nordicbytes.org') return hasNordicTask();
        if (h === PG_HOST) return hasPeergardenTask();
        if (h === CJ_HOST) return hasCjTask();
        if (h === HT_HOST) return hasHtTask();
        if (h === DB_HOST) return hasDbTask();
        if (h === HDT_HOST) return hasHdtTask();
        if (h === 'tracker.vietmediaf.store') return hasVmfTask();
        if (h === 'aftershock.hu') return hasAftershockTask();
        if (h === ZT_HOST) return hasZtrackerTask();
        if (h === SA_HOST) return hasSpeedAppTask();
        if (h === RF_HOST) return hasRetroFlixTask();
        if (h === SF_HOST) return hasSeedFileTask();
        if (h === 'c411.org') return hasC411Task();
        if (h === 'happyfappy.net') return hasHappyTask();
        if (h === MESE_HOST) return hasMeseTask();
        if (h === BIGCORE_HOST) return hasBigcoreTask();
        if (h === PUNCK_HOST) return hasPunckTask();
        if (h === BL_HOST) return hasBlTask();
        if (h === TM_HOST) return hasTmTask();
        if (h === BB_HOST) return hasBbTask();
        if (h === MAJOM_HOST) return hasMajomTask();
        if (h === MSE_HOST) return hasMseTask() || needsRecheck(h);
        if (h === GF_HOST) return hasGfTask();
        if (UG_GIFT_PATHS[h]) return hasUgGiftTask(h);
        if (h === OTW_SPIN_HOST) return hasOtwTask() || hasOtwEventTask();
        if (h === SHADOW_ADVENT_HOST) return hasShadowGiftTask() || hasShadowAdventTask();
        if (h === BHO_HOST) return hasBhoTask();
        if (h === FIP_HOST) return hasFipTask();
        if (h === TL_HOST) return hasTlGiftTask();
        if (h === HB_HOST) return hasHbAdventTask();
        if (h === DU_HOST) return hasDuTask();
        if (h === ALA_HOST) return hasAlaTask();
        // torrent.desi：免费转与常规 /events 是两个独立任务，任一未完成都要进队列
        if (h === TDS_HOST) return hasTdsSlotTask() || needsRecheck(h);
        if (h === DP_HOST) return hasDocspediaTask();
        if (h === PMR_HOST) return hasPmrWheelTask();
        if (h === 'filelist.io') return hasFilelistTask();
        if (h === IHD_HOST && ihdReelInSeason() && !ihdReelDone()) return hasIhdReelTask();
        return needsRecheck(h);
    });
}
function startAllSequential() {
    const hosts = pickWorkHosts();
    if (!hosts.length) { showToast('没有需要领取的活跃站点'); return Promise.resolve(); }
    return runSequential(hosts, { taskName: 'sequential', activeTab: true, pendingMessage: '等待中...', stateFlag: v => { isSequentialRunning = v; } });
}
// ==========================================
// 每日自动流水线：重置今日 → 扫描全部 → 串行领取
// 用日期键保证每天/每个浏览器只跑一次；跨标签页共享，不会重复重置。
// ==========================================
const pipelineToday = () => new Date(Date.now() + 8 * HOUR).toISOString().slice(0, 10);
function shouldRunDailyPipeline() {
    if (GM_getValue(AUTO_PIPELINE_ENABLED, false) !== true) return false;
    if (isAutoOpenedTab() || isScriptOpenedTab()) return false;
    if ([DASHBOARD_HASH, CLAIM_HASH, DETECT_HASH, PUMPKIN_HASH, VIEW_HASH].includes(location.hash)) return false;
    if (document.visibilityState !== 'visible') return false;
    return GM_getValue(DAILY_PIPELINE_DATE_KEY, '') !== pipelineToday();
}
function scheduleDailyPipeline() {
    // 只有调度租约持有者能排流水线；先写日期键占位，杜绝多标签同时通过 shouldRunDailyPipeline。
    if (!isSchedulerLeader()) return false;
    if (!shouldRunDailyPipeline()) return false;
    GM_setValue(DAILY_PIPELINE_DATE_KEY, pipelineToday());
    setTimeout(() => runDailyPipeline(true), 2000);
    return true;
}
async function runDailyPipeline(force = false, _retry = 0) {
    if (!force && !shouldRunDailyPipeline()) return;
    // 菜单/面板显式触发：若本页还不是中控，尝试拿租约并启动心跳定时器。
    // 手动流水线只跑这一次，不附带启动后台自动定时器（除非用户显式开启自动扫描）。
    if (force && GM_getValue(AUTO_SCAN_ENABLED, false) === true && !isSchedulerLeader() && tryAcquireScheduler()) startSpinTimers();
    const lock = GM_getValue(TASK_LOCK_KEY, null);
    if (isTaskLocked() || isAutoScanRunning || isSequentialRunning) {
        // 2026-12-23：旧版无限 30s 重试，跑扫描的标签页被关/冻结留下陈旧锁时会永远「卡住」且无提示。
        // 改为最多重试 3 次，日志带锁类型与心跳年龄，超时明确提示手动解锁。
        const lockInfo = lock && lock.ts
            ? `锁类型=${lock.type || '?'}，${lock.hb ? Math.round((Date.now() - lock.hb) / 1000) + 's 前心跳' : '已标记 orphan'}`
            : `本页标志(scan=${isAutoScanRunning},seq=${isSequentialRunning})`;
        log(`[Pipeline] 已有任务在运行（${lockInfo}），30 秒后重试 ${_retry + 1}/3`);
        if (_retry >= 3) {
            showToast('❌ 流水线未启动：任务锁持续占用，请用菜单「🔓 强制释放任务锁」后重试');
            return;
        }
        setTimeout(() => runDailyPipeline(force, _retry + 1), 30 * 1000);
        return;
    }
    try {
        pipelineStage = '重置今日';
        showToast('🤖 每日流水线：重置今日');
        resetAllStatuses();
        GM_setValue(DAILY_PIPELINE_DATE_KEY, pipelineToday());
        renderStats();

        pipelineStage = '扫描全部';
        showToast('🔍 每日流水线：扫描全部');
        await startAutoScan(true);

        pipelineStage = '串行领取';
        showToast('▶ 每日流水线：串行领取');
        await startAllSequential();

        pipelineStage = '';
        renderStats();
        showToast('✅ 每日流水线完成');
        log('[Pipeline] 完成：重置 → 扫描 → 串行领取');
    } catch (e) {
        pipelineStage = '';
        renderStats();
        logError('[Pipeline] 失败', e && (e.stack || e.message) || e);
        showToast(`❌ 每日流水线失败：${(e && e.message) || e}`);
    }
}

async function startAllParallel() {
    if (isSequentialRunning || isAutoScanRunning) { alert('其它任务正在运行中'); return; }
    if (!tryAcquireTaskLock('parallel')) {
        showToast('⏳ 其它标签页任务运行中，请稍后再试');
        return;
    }
    const hosts = pickWorkHosts();
    if (!hosts.length) { releaseTaskLock(); alert('没有需要领取的活跃站点'); return; }

    isSequentialRunning = true;
    renderStats(); toggleButtons(true);
    try {
        const batchSize = 3;
        for (let i = 0; i < hosts.length; i += batchSize) {
            const batch = hosts.slice(i, i + batchSize);
            const batchStart = Date.now();
            for (const host of batch) setSiteStatus(host, { status: 'pending', message: '等待中...' });
            batch.forEach((host, j) => setTimeout(() => {
                const st = getSiteStatus(host);
                if (host === 'yu-scene.net' && ['maintenance', 'failed'].includes(st.status)) {
                    log(`[Parallel] ${host} 状态为 ${st.status}，跳过`);
                    return;
                }
                openTabQ(host, buildClaimUrl(host), false);
                if (host === 'yu-scene.net' && pumpkinRetryable()) {
                    openTabQ(host + '#pumpkin', buildClaimUrl(host, 'pumpkin'), false);
                }
            }, j * OPEN_TAB_INTERVAL));
            // 事件驱动：本批状态一落定就进下一批，不再固定睡满 batchSize*INTERVAL+5s。
            // 站点 tab 完成领取后会写回状态；这里只等「有结果」或超时，缩短空等。
            await waitForBatchSettled(batch, batchStart, 30000);
        }
        // 等所有站点落定再放锁，否则别的标签页会在领取途中又起一轮扫描
        await Promise.all(hosts.map(h => waitForSiteDone(h)));
    } finally {
        for (const h of hosts) { closeTab(h); closeTab(h + '#pumpkin'); }
        isSequentialRunning = false;
        releaseTaskLock();
        toggleButtons(false);
        refreshUI();
    }
}

// ==========================================
// 面板层 (包含 UI 优化)
// ==========================================
let _ptCssApplied = false;
function ensurePanelCss() {
    if (_ptCssApplied || document.getElementById('pt-panel-css')) return;
    const css = panelCss();
    if (!css) { logWarn('[UI] 样式资源为空，面板将以无样式呈现'); return; }
    const fullCss = css + `
        /* ====== 折叠时变身小 Logo 悬浮球（覆盖沉浸式居中定位） ====== */
        #pt-dashboard-root.collapsed {
            width: 56px !important; height: 56px !important; min-width: 56px !important; max-width: 56px !important;
            max-height: none !important; transform: none !important;
            border-radius: 50% !important; padding: 0 !important; margin: 0 !important;
            left: auto !important; top: auto !important; right: 20px !important; bottom: 20px !important;
            background: linear-gradient(135deg, #2a2a2a, #1a1a1a) !important;
            border: 2px solid #ffb266 !important; box-shadow: 0 4px 15px rgba(0,0,0,0.6) !important;
            cursor: pointer !important; overflow: visible !important; transition: transform 0.2s, box-shadow 0.2s !important;
            z-index: 2147483647 !important; display: flex !important; align-items: center !important; justify-content: center !important;
        }
        #pt-dashboard-root.collapsed:hover {
            transform: scale(1.1) !important; box-shadow: 0 6px 20px rgba(255,178,102,0.4) !important;
        }
        #pt-dashboard-root.collapsed > *:not(#pt-header) { display: none !important; }
        #pt-dashboard-root.collapsed #pt-header {
            display: flex !important; align-items: center !important; justify-content: center !important;
            width: 100% !important; height: 100% !important; margin: 0 !important; padding: 0 !important;
            background: transparent !important; border: none !important; cursor: pointer !important; box-shadow: none !important; border-radius: 50% !important;
        }
        #pt-dashboard-root.collapsed #pt-header * { display: none !important; }
        #pt-dashboard-root.collapsed #pt-header::after { content: "🎁"; display: block !important; font-size: 28px !important; line-height: 1 !important; }
        /* Badge 提示 */
        #pt-dashboard-root.collapsed::before {
            content: attr(data-badge); position: absolute; top: -4px; right: -4px;
            background: #ff3b30; color: #fff; border-radius: 10px; padding: 2px 6px;
            font-size: 12px; font-weight: bold; border: 2px solid #1a1a1a;
            display: none; align-items: center; justify-content: center; min-width: 20px;
        }
        #pt-dashboard-root.collapsed[data-badge]:not([data-badge=""])::before { display: flex; }
        /* 可拖动定位：仅折叠态生效；展开态始终居中/浮层，不被旧的悬浮球位置带偏 */
        #pt-dashboard-root.pt-dragged.collapsed {
            left: var(--pt-x) !important; top: var(--pt-y) !important;
            right: auto !important; bottom: auto !important;
        }
        #pt-dashboard-root.collapsed #pt-header { touch-action: none; }
        .btn-copy-log { cursor: pointer; color: #82aaff; margin-left: 4px; }
        /* ====== 2026-12-15 操作列排版：加宽列 + chip 化换行，避免「·」落行首、中文链接被拆断 ====== */
        #pt-dashboard-root table colgroup col:nth-child(1) { width: 22% !important; }
        #pt-dashboard-root table colgroup col:nth-child(2) { width: 12% !important; }
        #pt-dashboard-root table colgroup col:nth-child(3) { width: 42% !important; }
        #pt-dashboard-root table colgroup col:nth-child(4) { width: 24% !important; }
        #pt-dashboard-root td.pt-actions-cell { word-break: normal !important; vertical-align: middle !important; padding: 10px 12px !important; }
        #pt-dashboard-root .pt-acts { display: flex; flex-wrap: wrap; gap: 5px 7px; align-items: center; }
        #pt-dashboard-root .pt-act { display: inline-flex; align-items: center; white-space: nowrap; line-height: 1.5; }
        #pt-dashboard-root .pt-act a { white-space: nowrap; }
        /* 旧规则 td:last-child a+a 会加左边距，chip 内部由 gap 接管，避免双重间距 */
        #pt-dashboard-root td.pt-actions-cell a + a,
        #pt-dashboard-root td.pt-actions-cell a ~ a,
        #pt-dashboard-root .pt-act .btn-copy-log { margin-left: 0 !important; }
    `;
    // 严格 CSP 站点（如 seedfile.io 的 style-src 'self'）会拦截 <style> 注入导致整个面板裸奔。
    // 构造样式表（adoptedStyleSheets）走 CSSOM，不受 CSP 限制，优先用它；不支持的老浏览器退回 <style>。
    try {
        if (typeof CSSStyleSheet !== 'undefined'
            && CSSStyleSheet.prototype && 'replaceSync' in CSSStyleSheet.prototype
            && 'adoptedStyleSheets' in document) {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync(fullCss);
            document.adoptedStyleSheets = [...(document.adoptedStyleSheets || []), sheet];
            _ptCssApplied = true;
            return;
        }
    } catch (e) {}
    const st = document.createElement('style');
    st.id = 'pt-panel-css';
    st.textContent = fullCss;
    (document.head || document.documentElement).appendChild(st);
    _ptCssApplied = true;
}

// 严格 CSP 站点会拦截 innerHTML 模板里的 style="..." 行内样式属性
// （控制台 renderInactive/renderStats 的 "Applying inline style violates CSP" 报错即由此而来）。
// CSSOM 赋值（el.style.cssText = ...）不受 CSP 限制：渲染后把 [style] 属性摘下来用 CSSOM 重新赋值。
function cspApplyInlineStyles(root) {
    if (!root || !root.querySelectorAll) return;
    try {
        for (const el of root.querySelectorAll('[style]')) {
            if (el.dataset.ptCspStyle === '1') continue;
            const cssText = el.getAttribute('style');
            if (!cssText) continue;
            el.dataset.ptCspStyle = '1';
            el.removeAttribute('style');
            try { el.style.cssText = cssText; } catch (e) {}
        }
    } catch (e) {}
}
function watchPanelCsp(root) {
    if (!root || root.dataset.ptCspWatch === '1') return;
    root.dataset.ptCspWatch = '1';
    cspApplyInlineStyles(root);
    try {
        new MutationObserver(() => cspApplyInlineStyles(root))
            .observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    } catch (e) {}
}

function mountPanel() {
    document.getElementById('pt-dashboard-root')?.remove();
    ensurePanelCss();
    const tpl = panelHtml();
    if (!tpl.trim()) { logError('[UI] 面板模板资源为空，跳过渲染'); return null; }
    // 默认折叠
    const collapsedNow = GM_getValue(COLLAPSE_KEY, true) === true;
    const filled = tpl
        .replace(/\{\{\s*TODAY\s*\}\}/g, getSiteToday(HOST))
        .replace(/\{\{\s*TOGGLE_ICON\s*\}\}/g, collapsedNow ? '▸' : '▾')
        .replace(/\{\{\s*AUTO_SCAN_CHECKED\s*\}\}/g, GM_getValue(AUTO_SCAN_ENABLED, false) === true ? 'checked' : '')
        .replace(/\{\{\s*MULTISPIN_HOURS\s*\}\}/g, String(Math.round(getMultiSpinIntervalMs() / HOUR)));
    const box = document.createElement('div');
    box.innerHTML = filled;
    let root = box.querySelector('#pt-dashboard-root');
    if (!root) {
        root = document.createElement('div');
        root.id = 'pt-dashboard-root';
        while (box.firstChild) root.appendChild(box.firstChild);
    }
    document.body.appendChild(root);
    watchPanelCsp(root);
    // 沉浸模式（默认，居中近全屏）/ 浮层模式（右下角 720px），可一键切换
    if (GM_getValue(PANEL_MODE_KEY, 'immersive') === 'float') root.classList.add('pt-float');
    applyPanelPosition(root);
    return root;
}

let suppressHeaderClickUntil = 0;
function clampPanelPos(root, x, y) {
    const w = root.classList.contains('collapsed') ? 56 : Math.min(root.offsetWidth || 660, window.innerWidth - 16);
    const h = root.classList.contains('collapsed') ? 56 : Math.min(root.offsetHeight || 480, Math.round(window.innerHeight * 0.85));
    return {
        x: Math.max(8, Math.min(x, window.innerWidth - w - 8)),
        y: Math.max(8, Math.min(y, window.innerHeight - h - 8)),
    };
}
function setPanelPosition(root, x, y) {
    const pos = clampPanelPos(root, x, y);
    root.classList.add('pt-dragged');
    root.style.setProperty('--pt-x', `${Math.round(pos.x)}px`);
    root.style.setProperty('--pt-y', `${Math.round(pos.y)}px`);
    return pos;
}
function applyPanelPosition(root) {
    const pos = GM_getValue(PANEL_POS_KEY, null);
    if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return;
    setPanelPosition(root, pos.x, pos.y);
}
function enablePanelDrag(root, header) {
    if (!header || header.dataset.ptDragReady) return;
    header.dataset.ptDragReady = '1';
    let dragging = false, moved = false, startX = 0, startY = 0, originX = 0, originY = 0;
    header.addEventListener('pointerdown', e => {
        if (!root.classList.contains('collapsed')) return;
        if (e.target.closest('button,input,label')) return;
        dragging = true; moved = false;
        startX = e.clientX; startY = e.clientY;
        const rect = root.getBoundingClientRect();
        originX = rect.left; originY = rect.top;
        try { header.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault(); e.stopPropagation();
    });
    header.addEventListener('pointermove', e => {
        if (!dragging) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        setPanelPosition(root, originX + dx, originY + dy);
    });
    const finish = e => {
        if (!dragging) return;
        dragging = false;
        try { header.releasePointerCapture(e.pointerId); } catch (err) {}
        if (moved) {
            const rect = root.getBoundingClientRect();
            GM_setValue(PANEL_POS_KEY, { x: rect.left, y: rect.top });
            suppressHeaderClickUntil = Date.now() + 400;
            e.stopPropagation();
        }
    };
    header.addEventListener('pointerup', finish);
    header.addEventListener('pointercancel', finish);
}

async function openYusceneTab(mode) {
    const pumpkin = mode === 'pumpkin';
    if (pumpkin && !pumpkinRetryable()) return;
    const tabKey = pumpkin ? 'yu-scene.net#pumpkin' : 'yu-scene.net';
    openTabQ(tabKey, buildClaimUrl('yu-scene.net', pumpkin ? 'pumpkin' : 'wheel'), true);
    const start = Date.now();
    await waitFor(() => {
        const st = pumpkin ? getPumpkinStatus() : getSiteStatus('yu-scene.net');
        return (isSettled(st) && st.ts > start) || Date.now() - start > 60000;
    }, 60000, 500);
    closeTab(tabKey);
}
function retryHost(host) {
    // 手动点「重试」= 用户强制复查：清掉每日一次 / 双礼物 24h 门禁
    // 同时清主状态，绕开「当日已领终态防覆盖」，让重试的 pending 能写入、worker 重新回写
    GM_deleteValue(keyFor(host));
    // polishtorrent 转盘已结束并显示下次开启倒计时：期间服务端不再开放，开 tab 重试无意义。
    if (host === 'polishtorrent.top') {
        const next = Number(GM_getValue(POLISH_SPIN_NEXT_KEY, 0)) || 0;
        if (next > Date.now()) {
            const message = `今日转盘已结束 · 下次开启：${fmtClock(next)}（期间无需重试）`;
            setSiteStatus(host, { status: 'already', message }, 'spin');
            setSiteStatus(host, { status: 'already', message: `🎁 保持已领；🎡 ${message}` });
            return;
        }
    }
    // myfunzone 每天仅 1 次：罗马尼亚午夜前服务端不会再开放，重试开 tab 也领不到。
    if (host === 'myfunzone.org') {
        const next = Number(GM_getValue(MYFUNZONE_SPIN_NEXT_KEY, 0)) || 0;
        if (next > Date.now()) {
            const message = `今日已领 · 下次：${fmtClock(next)}（罗马尼亚时间，期间无需重试）`;
            setSiteStatus(host, { status: 'already', message }, 'spin');
            setSiteStatus(host, { status: 'already', message: `🎁 保持已领；🎡 ${message}` });
            return;
        }
    }
    if (DAILY_ONCE_HOSTS.has(host)) GM_deleteValue(dailyOnceDoneKey(host));
    if (host === 'retrotoon.world') GM_deleteValue(RETRO_DAILY_DONE_TS_KEY);
    // UNIT3D 转盘当天可能追加次数；手动点「重试」视为强制复查，直接清掉短冷却
    if (host === 'peergarden.org' || host === 'nordicbytes.org') {
        GM_deleteValue(UNIT3D_SPIN_NEXT_KEY(host));
        GM_deleteValue(UNIT3D_SPIN_CHECKED_KEY(host)); // 活动已判暂停时允许立即复核一次
        if (host === 'nordicbytes.org') GM_deleteValue(NORDIC_SPIN_NEXT_KEY);
    }
    // 用户手动重试也会开后台 tab；加忙碌标记，避免其他标签页的陈旧清理
    // 在 tab 还没加载完之前把状态改成 timeout。
    markHostBusy(host);
    const started = Date.now();
    setSiteStatus(host, { status: 'pending', message: '等待重试...' });
    // yu-scene 有两项独立任务：上面的 GM_deleteValue 已清掉转盘主状态，
    // buildClaimUrl(host) 的「转盘已完成 → 转日历」路由会误判回转盘，导致只复查转盘。
    // 重试时显式各开一个 tab，两项都能强制复查。
    const retryUrl = host === 'yu-scene.net' ? buildClaimUrl(host, 'wheel') : buildClaimUrl(host);
    openTabQ(host, retryUrl);
    if (host === 'yu-scene.net' && yusAdventInSeason()) {
        openTabQ(host + '#advent', buildClaimUrl(host, 'advent'));
    }
    if (host === 'yu-scene.net' && pumpkinRetryable()) {
        openTabQ(host + '#pumpkin', buildClaimUrl(host, 'pumpkin'));
    }
    if (host === 'retrotoon.world' && retroAdventInSeason() && !retroAdventDone()) {
        openTabQ(host + '#advent', buildClaimUrl(host, 'advent'));
    }
    waitFor(() => {
        const st = getSiteStatus(host);
        return (isSettled(st) && st.ts > started) || Date.now() - started >= HOST_BUSY_TTL;
    }, HOST_BUSY_TTL, 500).then(() => unmarkHostBusy(host));
}
async function checkHost(host) {
    setSiteStatus(host, { status: 'pending', message: '等待检测...' });
    const isInactiveHost = !!KNOWN_INACTIVE[host] || getAutoDemoted().includes(host);
    await withTab(host, buildClaimUrl(host), isInactiveHost ? INACTIVE_DETECT_TIMEOUT : SEQUENTIAL_TIMEOUT);
    const st = getSiteStatus(host);
    if (st.status === 'pending' || st.status === 'claiming') setSiteStatus(host, { status: 'timeout', message: '检测超时' });
    refreshUI();
}
async function onPanelClick(e) {
    const el = e.target.closest('[data-open-yuscene],[data-demote],[data-retry],[data-check],[data-restore],[data-hide],[data-copylog]');
    if (!el) return;
    e.preventDefault();
    const d = el.dataset;
    if (d.openYuscene) return openYusceneTab(d.openYuscene);
    if (d.demote) { demoteSite(d.demote); refreshUI(); return; }
    if (d.restore) { restoreDemotedSite(d.restore); refreshUI(); return; }
    if (d.retry) return retryHost(d.retry);
    if (d.check) return checkHost(d.check);
    if (d.hide) { addToDemoted(d.hide, '手动忽略'); refreshUI(); return; }
    if (d.copylog) {
        try {
            // PTLog.exportAll 接受一个 Set，传入单个 host 即可只导出该站
            PTLog.exportAll(new Set([d.copylog]));
            showToast(`✅ 已导出 ${d.copylog} 日志文件`);
        } catch (e) {
            showToast(`❌ 导出失败：${e.message}`);
        }
        return;
    }
}

function updateDiagLegend(root = document) {
    const box = root.querySelector ? root.querySelector('#pt-diag-legend') : document.getElementById('pt-diag-legend');
    if (!box) return;
    const common = ['NEED_LOGIN', 'LOGIN_PAGE', 'HTTP_403', 'HTTP_404', 'HTTP_429', 'MAINTENANCE_PAGE', 'CF_BLOCKED', 'SSL_CIPHER', 'NET_TIMEOUT', 'NET_CONN'];
    box.innerHTML = `<b>诊断码：</b>` + common.map(code => {
        const d = DIAG_CODES[code];
        return `<span title="${escapeHtml(d.desc)}">${escapeHtml(code)} ${escapeHtml(d.short)}</span>`;
    }).join('') + `<span title="完整含义见各站状态标签的悬浮提示">更多…</span>`;
}

function renderDashboard() {
    try {
        if (!document.body) return;
        const root = mountPanel();
        if (!root) return;
        const $ = id => root.querySelector('#' + id);
        const collapsed = GM_getValue(COLLAPSE_KEY, true) === true;
        root.classList.toggle('collapsed', collapsed);
        applyPanelPosition(root);
        const header = $('pt-header') || root.querySelector('.pt-header');
        enablePanelDrag(root, header);
        const toggleBtn = $('pt-toggle') || root.querySelector('.pt-toggle');
        const dateEl = $('pt-date') || root.querySelector('.pt-sub');
        const setToggleIcon = c => { if (toggleBtn) toggleBtn.textContent = c ? '▸' : '▾'; };
        if (dateEl) dateEl.textContent = getSiteToday(HOST);
        setToggleIcon(collapsed);
        const autoBox = $('pt-toggle-autoscan');
        if (autoBox) autoBox.checked = GM_getValue(AUTO_SCAN_ENABLED, false) === true;
        const spinHoursEl = $('pt-multispin-hours');
        if (spinHoursEl) spinHoursEl.value = String(Math.round(getMultiSpinIntervalMs() / HOUR));
        const toggleCollapse = () => {
            const c = root.classList.toggle('collapsed');
            setToggleIcon(c);
            GM_setValue(COLLAPSE_KEY, c);
        };
        header?.addEventListener('click', e => {
            if (Date.now() < suppressHeaderClickUntil) return;
            if (e.target.closest('button,input,label')) return;
            toggleCollapse();
        });
        toggleBtn?.addEventListener('click', e => { e.stopPropagation(); toggleCollapse(); });
        const on = (id, fn) => $(id)?.addEventListener('click', fn);
        on('pt-btn-pipeline', () => runDailyPipeline(true));
        on('pt-btn-seq', startAllSequential);
        on('pt-btn-parallel', startAllParallel);
        on('pt-btn-scan', () => startAutoScan(false));
        on('pt-btn-reset', () => {
            if (confirm('确定重置今日所有站点的领取状态？')) {
                GM_deleteValue(DAILY_PIPELINE_DATE_KEY);
                resetAllStatuses();
            }
        });
        on('pt-btn-log', exportLogs);
        on('pt-btn-clearlog', () => { if (confirm('清空所有站点的本地日志？')) clearLogs(); });
        // === 新版 UI：沉浸/浮层切换、搜索、状态筛选 ===
        const modeBtn = $('pt-btn-mode');
        if (modeBtn) {
            const mode = GM_getValue(PANEL_MODE_KEY, 'immersive');
            modeBtn.textContent = mode === 'float' ? '⤡' : '⤢';
            modeBtn.title = mode === 'float' ? '切换为沉浸模式（居中大面板）' : '切换为浮层模式（右下角）';
            modeBtn.addEventListener('click', e => {
                e.stopPropagation();
                const next = GM_getValue(PANEL_MODE_KEY, 'immersive') === 'float' ? 'immersive' : 'float';
                GM_setValue(PANEL_MODE_KEY, next);
                renderDashboard();
            });
        }
        const searchEl = $('pt-search');
        if (searchEl) {
            searchEl.value = String(GM_getValue(UI_SEARCH_KEY, '') || '');
            searchEl.addEventListener('input', e => {
                GM_setValue(UI_SEARCH_KEY, e.target.value);
                refreshUI();
            });
        }
        const filterBox = $('pt-filters');
        if (filterBox) {
            const syncFilterBtns = () => {
                const cur = GM_getValue(UI_FILTER_KEY, 'all') || 'all';
                filterBox.querySelectorAll('button[data-filter]').forEach(b =>
                    b.classList.toggle('active', b.dataset.filter === cur));
            };
            syncFilterBtns();
            filterBox.addEventListener('click', e => {
                const btn = e.target.closest('button[data-filter]');
                if (!btn) return;
                e.stopPropagation();
                const f = btn.dataset.filter || 'all';
                GM_setValue(UI_FILTER_KEY, f);
                // 兼容旧的「只看有活动」菜单开关，避免两个筛选源互相打架
                GM_setValue(FILTER_ONLY_AVAIL_KEY, f === 'available');
                syncFilterBtns();
                refreshUI();
            });
        }
        autoBox?.addEventListener('change', e => { e.stopPropagation(); GM_setValue(AUTO_SCAN_ENABLED, e.target.checked); });
        spinHoursEl?.addEventListener('change', e => {
            e.stopPropagation();
            let h = Math.round(Number(e.target.value) || UNIT3D_SPIN_SCAN_TICK / HOUR);
            h = Math.min(24, Math.max(1, h));
            e.target.value = String(h);
            GM_setValue(MULTISPIN_INTERVAL_KEY, h);
        });
        root.addEventListener('click', onPanelClick);
        updateDiagLegend(root);
        setupListeners();
        refreshUI();
    } catch (e) {
        console.error(LOG, '渲染面板失败:', e);
    }
}

function setupListeners() {
    if (listenersRegistered) return;
    listenersRegistered = true;
    const refresh = refreshUI;
    const keys = new Set([...Object.keys(ALL_KNOWN_SITES), ...getAutoDemoted()].map(h => keyFor(h)));
    // 2026-12-11：旧版这里只手写了十几个键，大量站点专属的 date/reward/next 键没监听 →
    // worker 在领取 tab 里写值后中控面板不刷新，用户要手动打开页面才看到「已领」。
    // 直接复用 RESET_GLOBAL_KEYS（覆盖全部站点专属键）+ HOST_STATE_KEYS，一次补全。
    for (const k of RESET_GLOBAL_KEYS) keys.add(k);
    for (const cfg of Object.values(HOST_STATE_KEYS)) for (const k of cfg.keys) keys.add(k);
    // UNIT3D 转盘（nordicbytes/peergarden）与主状态子键是动态构造的，显式补上
    for (const h of Object.keys(ALL_KNOWN_SITES)) {
        keys.add(UNIT3D_SPIN_NEXT_KEY(h));
        keys.add(UNIT3D_SPIN_REWARD_KEY(h));
        keys.add(UNIT3D_SPIN_DATE_KEY(h));
        keys.add(UNIT3D_SPIN_SEEN_KEY(h));
        keys.add(UNIT3D_SPIN_MISSED_KEY(h));
        keys.add(UNIT3D_SPIN_RETIRED_KEY(h));
        keys.add(UNIT3D_SPIN_CHECKED_KEY(h));
        keys.add(keyFor(h, 'daily'));
        keys.add(keyFor(h, 'advent'));
        keys.add(keyFor(h, 'spin'));
        keys.add(keyFor(h, 'event'));
        keys.add(keyFor(h, 'slot'));
        keys.add(keyFor(h, 'sub'));
        keys.add(keyFor(h, 'pumpkin'));
        keys.add(keyFor(h, 'yusadvent'));
        keys.add(MULTI_EVENT_REWARDS_KEY + h);
    }
    for (const k of [
        PROMOTED_KEY, DEMOTED_KEY, AUTO_SCAN_ENABLED, AUTO_PIPELINE_ENABLED, AUTO_SCAN_TIME_KEY,
        SPINWHEEL_NEXT_KEY, SPINWHEEL_LAST_REWARD_KEY,
        PUMPKIN_LAST_CLAIM_KEY, PUMPKIN_LAST_REWARD_KEY, PUMPKIN_RETIRED_KEY,
        YUSCENE_SPIN_NEXT_KEY, YUSCENE_ADVENT_LAST_DATE_KEY, YUSCENE_ADVENT_LAST_REWARD_KEY, YUSCENE_ADVENT_ATTEMPT_KEY,
        FILELIST_SPIN_NEXT_KEY, FILELIST_LAST_REWARD_KEY,
        FL_SPIN_ENDED_KEY, FL_SPIN_CHECKED_KEY,
        MYFUNZONE_SPIN_NEXT_KEY,
        MULTISPIN_INTERVAL_KEY,
    ]) keys.add(k);
    for (const k of keys) if (k) GM_addValueChangeListener(k, refresh);
}

// 状态写入很密集（扫描时几十次），合并成一次渲染
let _refreshTimer = null;
const refreshUI = () => {
    if (_refreshTimer) return;
    _refreshTimer = setTimeout(() => {
        _refreshTimer = null;
        renderTable(); renderInactive(); renderStats();
    }, 120);
};

/**
 * 通用「日历/礼物」格子渲染（工厂）。
 * 合并 13 个此前逐字重复的 xxxCellHtml：统一处理未开放 / 已领(含奖励) / 冷却中 / 未领。
 * opts: { rewardKey, season, done, cooling, label, statusDone }
 *   season: 可选，活动季判定；缺省视为「无季节限制」（如 hdturk 每日礼物盒），不显示「未开放」。
 *   done:   可选，本地日期键判定；缺省视为未领。
 *   statusDone: 可选，形如 ['claimed','already','notopen']，命中且 12h 内视为已领。
 */
const giftCell = opts => st => {
    // 本季已结束（年度活动）：纯日历站直接给干净终态，不显示「未领/未到时间」与旧状态脚注。
    // 2026-12-28：多任务站（XMAS_ENDED_KEEP_MAIN）不能在此短路，否则 calendar 季终会把
    // 常年每日任务的主状态（如 infinityhd.net 的 already / 4715 魔力）整个吞掉。
    const ended = (opts.ended && opts.ended()) || (st && st.host && annualXmasEnded(st.host));
    if (ended && !(st && st.host && XMAS_ENDED_KEEP_MAIN.has(st.host))) {
        return xmasEndedLine(opts.label || '🎄 圣诞日历');
    }
    const reward = GM_getValue(opts.rewardKey, '');
    // 默认认 claimed/already 状态：很多站点 worker 只写状态、不一定写本地日期键，
    // 旧版只有显式传 statusDone 的站点才认，导致「验证已领但 UI 显示未领」。
    // 12h 窗口放宽到 24h（与每日一次节奏一致）。
    const doneStatuses = opts.statusDone || ['claimed', 'already', 'notopen'];
    const statusHit = st && doneStatuses.includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const done = (opts.done ? opts.done() : false) || !!statusHit;
    const cooling = opts.cooling ? opts.cooling() : false;
    // season 缺省必须视为 true：每日礼物盒类站点没有活动季，原版直接判 done/冷却/未领
    const inSeason = opts.season ? opts.season() : true;
    const body = ended
        ? XMAS_ENDED_SPAN
        : (!inSeason
            ? '<span style="color:#7a6a5a">— 未开放</span>'
            : (done
                ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
                : (cooling
                    ? '<span style="color:#a89680">⏳ 冷却中</span>'
                    : '<span style="color:#ffb266">⏳ 未领</span>')));
    return `<div>${opts.label || '🎄 圣诞日历'}：${body}</div>${statusFootnoteHtml(st)}`;
};

const spinCellHtml = (nextTs, lastReward, label = '🎡 Spin') => {
    const last = escapeHtml(lastReward);
    return nextTs > Date.now()
        ? `${label}：<span style="color:#ffb266">冷却中</span> · 上次：<b>${last}</b> · 下次：${fmtNext(nextTs)}（${remainMin(nextTs)} 分钟后）`
        : `${label}：<span style="color:#9ccc65">可领取</span> · 上次：<b>${last}</b>`;
};
// 2026-12-23：阶段性转盘智能显示。连续 3 天未探测到弹出时不再显示「可领取」，
// 改为灰色「活动未开放」，并注明持续低频监测（以后恢复即可自动重新显示）。
const unit3dSpinCell = (host, label = '🎡 每日转盘') => {
    const info = unit3dSpinRetiredInfo(host);
    if (info.retired) {
        return `${label}：<span style="color:#7a6a5a">— 活动未开放（连续 ${info.days} 天未探测到，持续低频监测）</span>`;
    }
    return spinCellHtml(unit3dSpinNext(host), unit3dSpinReward(host), label);
};
const spinSummaryHtml = (label, nextTs) => nextTs > Date.now()
    ? ` · <span style="color:#ffb266">${label}: ${remainMin(nextTs)} 分钟后</span>`
    : ` · <span style="color:#9ccc65">${label}: 可领取</span>`;
const emptyTable = rowsHtml => `<table><colgroup><col style="width:22%"><col style="width:13%"><col style="width:49%"><col style="width:16%"></colgroup><tbody>${rowsHtml}</tbody></table>`;

const yusceneCellHtml = () => {
    const st = getSiteStatus('yu-scene.net');
    const wheelLabel = STATUS_LABELS[st.status] || st.status;
    let pumpkinLine;
    if (pumpkinIsRetired()) {
        pumpkinLine = `<span style="color:#7a6a5a">🎃 南瓜：已下线（万圣节活动结束）</span>`;
    } else if (pumpkinAttemptsToday() >= PUMPKIN_MAX_ATTEMPTS) {
        pumpkinLine = `<span style="color:#ffb266">🎃 南瓜：今日已尝试 ${PUMPKIN_MAX_ATTEMPTS} 次未确认</span> · 明日再试`;
    } else if (pumpkinDone()) {
        const reward = GM_getValue(PUMPKIN_LAST_REWARD_KEY, '');
        pumpkinLine = `<span style="color:#9ccc65">🎃 南瓜：已领</span>${reward ? ` · 上次 ${escapeHtml(reward)}` : ''}`;
    } else {
        const pumpkinSt = getPumpkinStatus();
        const pumpkinLabel = STATUS_LABELS[pumpkinSt.status] || pumpkinSt.status;
        pumpkinLine = `<span style="color:#ffb266">🎃 南瓜：${pumpkinLabel}</span> · ${escOrDash(pumpkinSt.message)}`;
    }
    const advReward = GM_getValue(YUSCENE_ADVENT_LAST_REWARD_KEY, '');
    const adv = !yusAdventInSeason()
        ? '<span style="color:#7a6a5a">🎄 降临节日历：未开放</span>'
        : (yusAdventDone()
            ? `<span style="color:#9ccc65">🎄 降临节日历：已领</span>${advReward ? ` · ${escapeHtml(advReward)}` : ''}`
            : (yusAdventCooling()
                ? '<span style="color:#a89680">🎄 降临节日历：冷却中</span>'
                : '<span style="color:#ffb266">🎄 降临节日历：未领</span>'));
    return `<div>🎡 转盘：<b>${wheelLabel}</b> · ${escOrDash(st.message)}</div>` +
           `<div style="margin-top:4px;color:#a89680;font-size:11px">${adv}</div>` +
           `<div style="margin-top:4px;color:#a89680;font-size:11px">${pumpkinLine}</div>`;
};
const filelistCellHtml = () => {
    // Spin 活动已下线 → 整行隐藏（不再显示误导性的「可领取 · 上次：未知」），
    // 由 checkFilelistSpinRecovery 每 12h 后台复核，恢复即显示。
    const spinLine = flSpinEnded()
        ? '' : `<div>${spinCellHtml(GM_getValue(FILELIST_SPIN_NEXT_KEY, 0), GM_getValue(FILELIST_LAST_REWARD_KEY, '未知'))}</div>`;
    const next = GM_getValue(FL_GIFT_NEXT_KEY, 0);
    const reward = GM_getValue(FL_GIFT_LAST_REWARD_KEY, '');
    const gift = !flGiftInSeason()
        ? '<span style="color:#7a6a5a">— 未开放</span>'
        : (next > Date.now()
            ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` · ${escapeHtml(reward)}` : ''} · ${remainMin(next)} 分钟后复查`
            : '<span style="color:#ffb266">⏳ 未领</span>');
    return spinLine
        + `<div${spinLine ? ' style="margin-top:4px;color:#a89680;font-size:11px"' : ''}>🎁 圣诞礼物：${gift}</div>`;
};
const zerofilesCellHtml = () => {
    const attendOk = attendanceDone();
    const attendReward = GM_getValue(ATTENDANCE_LAST_REWARD_KEY, '');
    const attendStatus = attendOk
        ? `<span style="color:#9ccc65">✅ 已签到</span>${attendReward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(attendReward)}</span>` : ''}`
        : '<span style="color:#ffb266">⏳ 未签到</span>';
    const spinInfo = spinCellHtml(GM_getValue(SPINWHEEL_NEXT_KEY, 0), GM_getValue(SPINWHEEL_LAST_REWARD_KEY, '未知'));
    const xmasReward = GM_getValue(XMAS_LAST_REWARD_KEY, '');
    const xmasStatus = !xmasInSeason()
        ? '<span style="color:#7a6a5a">— 未开放</span>'
        : (xmasDone()
            ? `<span style="color:#9ccc65">✅ 已领</span>${xmasReward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(xmasReward.slice(0, 60))}</span>` : ''}`
            : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>${spinInfo}</div>`
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">📅 签到：${attendStatus}</div>`
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">🎄 圣诞礼物：${xmasStatus}</div>`;
};
const retrotoonCellHtml = st => {
    const done = ['claimed', 'already'].includes(st.status);
    // 2026-12-14：签到行只读签到自己的奖励键，不再拼 st.message。
    // st.message 是 host 级状态，会被随后开的圣诞日历 tab 覆盖成日历文案，
    // 旧写法既丢掉签到的 398pts，又让日历奖励在两行各显示一次（重复）。
    const attendReward = GM_getValue(RETRO_ATTEND_LAST_REWARD_KEY, '');
    const attend = done
        ? `<span style="color:#9ccc65">✅ 今日签到已完成</span>${attendReward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(attendReward)}</span>` : ''}`
        : `<span style="color:#ffb266">${escapeHtml(STATUS_LABELS[st.status] || st.status)}</span>${escOrDash(st.message) !== '—' ? ` · ${escOrDash(st.message)}` : ''}`;
    const reward = GM_getValue(RETRO_ADVENT_LAST_REWARD_KEY, '');
    const adv = annualXmasEnded(st.host) || !retroAdventInSeason()
        ? (annualXmasEnded(st.host) ? XMAS_ENDED_SPAN : '<span style="color:#7a6a5a">— 未开放</span>')
        : (retroAdventDone()
            ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
            : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>📅 签到：${attend}</div>`
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">🎄 圣诞日历：${adv}</div>`;
};
const aftershockCellHtml = giftCell({ rewardKey: AFTERSHOCK_ADVENT_LAST_REWARD_KEY, season: aftershockAdventInSeason, done: aftershockAdventDone });
const ztrackerCellHtml = giftCell({ rewardKey: ZT_ADVENT_LAST_REWARD_KEY, season: ztAdventInSeason, done: ztAdventDone });
const speedAppCellHtml = giftCell({ rewardKey: SA_ADVENT_LAST_REWARD_KEY, season: saAdventInSeason, done: saAdventDone });
const retroFlixCellHtml = giftCell({ rewardKey: RF_ADVENT_LAST_REWARD_KEY, season: rfAdventInSeason, done: rfAdventDone });
const seedFileCellHtml = st => {
    const next = sfGiftNext();
    const reward = GM_getValue(SF_GIFT_LAST_REWARD_KEY, '');
    const body = !sfGiftInSeason()
        ? '<span style="color:#7a6a5a">— 未开放</span>'
        : (next > Date.now()
            ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` · <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''} · ${sfNextMsg(next)}`
            : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>🎁 圣诞礼物：${body}</div>${statusFootnoteHtml(st)}`;
};

const nordicCellHtml = st => {
    const spin = unit3dSpinCell('nordicbytes.org');
    const reward = GM_getValue(NORDIC_CALENDAR_LAST_REWARD_KEY, '');
    const adv = annualXmasEnded('nordicbytes.org') || !nordicCalendarInSeason()
        ? (annualXmasEnded('nordicbytes.org') ? XMAS_ENDED_SPAN : '<span style="color:#7a6a5a">— 未开放</span>')
        : (nordicCalendarDone()
            ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
            : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>${spin}</div>`
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">🎄 圣诞日历：${adv}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const pgCellHtml = st => {
    const spin = unit3dSpinCell(PG_HOST);
    const reward = GM_getValue(PG_CALENDAR_LAST_REWARD_KEY, '');
    const adv = annualXmasEnded(PG_HOST) || !pgCalendarInSeason()
        ? (annualXmasEnded(PG_HOST) ? XMAS_ENDED_SPAN : '<span style="color:#7a6a5a">— 未开放</span>')
        : (pgCalendarDone()
            ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
            : (pgCalendarCooling()
                ? '<span style="color:#a89680">⏳ 冷却中</span>'
                : '<span style="color:#ffb266">⏳ 未领</span>'));
    return `<div>${spin}</div>`
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">🎄 圣诞日历：${adv}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const vmfCellHtml = st => {
    const statusDone = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const done = vmfSpinDone() || !!statusDone;
    const reward = GM_getValue(VMF_SPIN_LAST_REWARD_KEY, '');
    const spin = done
        ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
        : (vmfSpinCooling() ? '<span style="color:#a89680">⏳ 冷却中</span>' : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>🎡 幸运转盘（仅免费）：${spin}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const c411CellHtml = giftCell({ rewardKey: C411_CALENDAR_LAST_REWARD_KEY, season: c411CalendarInSeason, done: c411CalendarDone, cooling: c411CalendarCooling });

const happyCellHtml = giftCell({ rewardKey: HAPPY_ADVENT_LAST_REWARD_KEY, season: happyAdventInSeason, done: happyAdventDone, cooling: happyAdventCooling });

const huAdventCellHtml = host => {
    const cfg = huAdventCfg(host);
    return st => {
        const reward = GM_getValue(cfg.reward, '');
        const statusDone = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
        const adv = annualXmasEnded(host) || !meseAdventInSeason(host)
            ? (annualXmasEnded(host) ? XMAS_ENDED_SPAN : '<span style="color:#7a6a5a">— 未开放</span>')
            : (meseAdventDone(host) || statusDone
                ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
                : (meseAdventCooling(host)
                    ? '<span style="color:#a89680">⏳ 冷却中</span>'
                    : '<span style="color:#ffb266">⏳ 未领</span>'));
        return `<div>🎄 圣诞日历：${adv}</div>`
            + `${statusFootnoteHtml(st)}`;
    };
};
const meseCellHtml = huAdventCellHtml(MESE_HOST);
const bigcoreCellHtml = huAdventCellHtml(BIGCORE_HOST);
const punckCellHtml = huAdventCellHtml(PUNCK_HOST);
const blCellHtml = huAdventCellHtml(BL_HOST);
const tmCellHtml = huAdventCellHtml(TM_HOST);
const bbCellHtml = huAdventCellHtml(BB_HOST);
// 2026-12-28：infinityhd 是「圣诞日历(/events/4) + 常年每日奖励(/events/3)」双任务站。
// 季终后主状态只承载每日奖励，旧版 giftCell 短路成一行季终文案、且 statusFootnoteHtml
// 会隐藏 already 的奖励数值，导致「复核已领 4715 魔力但面板看不到」。季终显式展示每日奖励行。
const ihdReelCellHtml = st => {
    const gift = giftCell({
        rewardKey: IHD_REEL_LAST_REWARD_KEY, season: ihdReelInSeason,
        ended: ihdReelSeasonEnded, done: ihdReelDone, cooling: ihdReelCooling,
    });
    if (!ihdReelSeasonEnded()) return gift(st);
    const statusHit = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const msg = String((st && st.message) || '').trim();
    const hasMsg = msg && msg !== '—';
    const daily = statusHit
        ? `<span style="color:#9ccc65">✅ 已领取</span>${hasMsg ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(msg)}</span>` : ''}`
        : `<span style="color:#ffb266">${escapeHtml(STATUS_LABELS[st && st.status] || (st && st.status) || '⏳ 未探测')}</span>${hasMsg ? ` · ${escapeHtml(msg)}` : ''}`;
    return xmasEndedLine('🎄 圣诞日历')
        + `<div style="margin-top:4px;color:#a89680;font-size:11px">🎁 每日奖励：${daily}</div>`;
};

const majomCellHtml = giftCell({ rewardKey: MAJOM_ADVENT_LAST_REWARD_KEY, season: majomAdventInSeason, done: majomAdventDone, cooling: majomAdventCooling });

const gfCellHtml = giftCell({ rewardKey: GF_ADVENT_LAST_REWARD_KEY, season: gfAdventInSeason, done: gfAdventDone, cooling: gfAdventCooling });

const alaCellHtml = giftCell({ rewardKey: ALA_ADVENT_LAST_REWARD_KEY, season: alaAdventInSeason, done: alaAdventDone, cooling: alaAdventCooling });

const ugGiftCellHtml = host => {
    const keys = ugGiftKeys(host);
    return st => {
        const reward = GM_getValue(keys.reward, '');
        const done = st.status === 'claimed' || st.status === 'already' || ugGiftDone(host);
        const gift = !ugGiftInSeason(host)
            ? '<span style="color:#7a6a5a">— 未开放</span>'
            : (done
                ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
                : (ugGiftCooling(host)
                    ? '<span style="color:#a89680">⏳ 冷却中</span>'
                    : '<span style="color:#ffb266">⏳ 未领</span>'));
        return `<div>🎁 每日礼物：${gift}</div>`
            + `${statusFootnoteHtml(st)}`;
    };
};
const otwCellHtml = st => {
    const reward = GM_getValue(OTW_SPIN_LAST_REWARD_KEY, '');
    const spinDone = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const spin = otwSpinDone() || spinDone
        ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
        : (otwSpinCooling() ? '<span style="color:#a89680">⏳ 冷却中</span>' : '<span style="color:#ffb266">⏳ 未领</span>');
    const evSt = getSiteStatus(OTW_EVENT_HOST, 'event');
    const evReward = GM_getValue(OTW_EVENT_LAST_REWARD_KEY, '');
    const evDone = otwEventDone() || (evSt && ['claimed', 'already', 'notopen'].includes(evSt.status) && Date.now() - evSt.ts < 12 * HOUR);
    const event = !otwEventInSeason()
        ? '<span style="color:#7a6a5a">— 未开放</span>'
        : (evDone
            ? `<span style="color:#9ccc65">✅ 已领</span>${evReward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(evReward)}</span>` : ''}`
            : (otwEventCooling() ? '<span style="color:#a89680">⏳ 冷却中</span>' : '<span style="color:#ffb266">⏳ 未领</span>'));
    return `<div>🎡 每日转盘：${spin}</div>`
        + `<div style="margin-top:4px">🎄 圣诞日历：${event}</div>`
        + `${statusFootnoteHtml(st)}`;
};
/** shadow.vip3ra.org：每日礼物与降临节日历各占一行，日历结果写子状态 advent */
const shadowCellHtml = st => {
    const giftDone = !!(st && ['claimed', 'already'].includes(st.status) && Date.now() - st.ts < DAY);
    // 2026-12-28：主行前缀已是「🎁 每日礼物：」，消息本身也以「每日礼物：」开头，
    // 直接拼接会出现「🎁 每日礼物：✅ 已领 每日礼物：+4971 魔力」的重复标签。
    const giftText = String((st && st.message) || '').replace(/^(?:每日礼物|圣诞礼物)：/, '');
    const gift = giftDone
        ? `<span style="color:#9ccc65">✅ 已领</span>${giftText ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(giftText)}</span>` : ''}`
        : (st && ['failed', 'skip'].includes(st.status) && Date.now() - st.ts < FAILED_COOLDOWN
            ? '<span style="color:#a89680">⏳ 稍后重试</span>'
            : '<span style="color:#ffb266">⏳ 未领</span>');
    const advSt = getSiteStatus(SHADOW_ADVENT_HOST, 'advent');
    const advReward = GM_getValue(SHADOW_ADVENT_LAST_REWARD_KEY, '');
    const advDone = shadowAdventDone() || (advSt && ['claimed', 'already'].includes(advSt.status) && Date.now() - advSt.ts < DAY);
    const advent = !shadowAdventInSeason()
        ? '<span style="color:#7a6a5a">— 未开放</span>'
        : (advDone
            ? `<span style="color:#9ccc65">✅ 已领</span>${advReward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(advReward)}</span>` : ''}`
            : (advSt && advSt.status === 'skip' && Date.now() - advSt.ts < SHADOW_ADVENT_COOLDOWN
                ? '<span style="color:#a89680">⏳ Token 过期，稍后重试</span>'
                : (shadowAdventCooling()
                    ? '<span style="color:#a89680">⏳ 冷却中</span>'
                    : '<span style="color:#ffb266">⏳ 未领</span>')));
    return `<div>🎁 每日礼物：${gift}</div>`
        + `<div style="margin-top:4px">🎄 降临节日历：${advent}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const bhoCellHtml = giftCell({ rewardKey: BHO_ADVENT_LAST_REWARD_KEY, season: bhoAdventInSeason, done: bhoAdventDone, cooling: bhoAdventCooling });

const fipCellHtml = giftCell({ rewardKey: FIP_ADVENT_LAST_REWARD_KEY, season: fipAdventInSeason, done: fipAdventDone, cooling: fipAdventCooling });
const tlGiftCellHtml = giftCell({ rewardKey: TL_GIFT_LAST_REWARD_KEY, label: '🎁 圣诞礼物', season: tlGiftInSeason, done: tlGiftDone, cooling: tlGiftCooling });
const hbCellHtml = giftCell({ rewardKey: HB_ADVENT_LAST_REWARD_KEY, season: hbAdventInSeason, done: hbAdventDone, cooling: hbAdventCooling });

const duCellHtml = giftCell({ rewardKey: DU_ADVENT_LAST_REWARD_KEY, season: duAdventInSeason, done: duAdventDone, cooling: duAdventCooling });

const mseCellHtml = st => {
    const line = kind => {
        const icon = kind === 'daily' ? '📅' : '🎄';
        const reward = GM_getValue(MSE_STATE_KEYS[kind].reward, '');
        const sub = getSiteStatus(MSE_HOST, kind);
        // 只认「当天」的已领状态：跨日子状态残留不能把今天未领的圣诞日历误报成已领。
        const subDone = sub && ['claimed', 'already'].includes(sub.status) && sub.ts && Date.now() - sub.ts < DAY;
        if (kind === 'advent' && annualXmasEnded(MSE_HOST)) {
            return `${icon} ${MSE_LABELS[kind]}：${XMAS_ENDED_SPAN}`;
        }
        if (mseDone(kind) || subDone) {
            return `${icon} ${MSE_LABELS[kind]}：<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`;
        }
        if (sub && sub.status === 'notopen') return `${icon} ${MSE_LABELS[kind]}：<span style="color:#a89680">今日未开放</span>`;
        if (mseCooling(kind)) return `${icon} ${MSE_LABELS[kind]}：<span style="color:#a89680">⏳ 冷却中</span>`;
        return `${icon} ${MSE_LABELS[kind]}：<span style="color:#ffb266">⏳ 未领</span>`;
    };
    return `<div>${line('daily')}</div><div style="margin-top:4px">${line('advent')}</div>`
        + `${statusFootnoteHtml(st)}`;
};
// 2026-12-15：torrent.desi /events 明确「无活动」的判定（inactive + 空活动文案），
// 供面板脚注行与「📅 每日奖励」操作链接共用。带诊断信息的 inactive（如页面结构变化）不算无活动。
const tdsHasNoEvent = st => !!(st && st.status === 'inactive'
    && /活动列表为空|活动已全部过期|均无今日活动|无活动可领取/.test(String(st.message || '')));
// 2026-12-15：/events 无活动但每日免费转已领（该站每天真正要做的是免费转），
// 状态 chip 应显示「今日已领」而非误导性的「💤 无活动」。返回 already 作为覆盖状态。
const tdsChipOverride = (host, st) =>
    (host === TDS_HOST && tdsHasNoEvent(st) && tdsSlotDone()) ? 'already' : null;
// 2026-12-27：filelist.io Spin 下线时主状态若是 inactive（转盘活动已结束）会让 chip 显示
// 「💤 无活动」，但圣诞礼物仍在 24h 滚动领取；按礼物实际状态覆盖 chip，避免误会。
const flChipOverride = (host, st) => {
    if (host !== FL_GIFT_HOST || !flSpinEnded() || !flGiftInSeason()) return null;
    return GM_getValue(FL_GIFT_NEXT_KEY, 0) > Date.now() ? 'claimed' : 'available';
};
const tdsCellHtml = st => {
    const reward = GM_getValue(TDS_SLOT_LAST_REWARD_KEY, '');
    const slot = getSiteStatus(TDS_HOST, 'slot');
    const slotHtml = tdsSlotDone()
        ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
        : (slot && slot.status === 'already'
            ? '<span style="color:#9ccc65">今日已用完</span>'
            : '<span style="color:#ffb266">⏳ 未领</span>');
    // 2026-12-15：/events 探测照常执行（SITE_PROBES 不改），但确认「无活动」时不再显示
    // 「💤 无活动 · 活动列表为空」脚注行，只保留老虎机行；有活动（available/claimed/already）
    // 与带诊断信息的 inactive（如页面结构变化）照常显示，避免误隐藏真实故障。
    // 2026-12-26：/events/6 圣诞日历与 /games/slot 免费转是两项独立每日奖励。
    // 旧版把 /events 结果交给 statusFootnoteHtml，而它对 already/claimed + 纯奖励文案
    // 返回空串，导致「已领 4974 魔力」整行被吞掉，面板只剩老虎机一行，看起来像只有
    // 「每日礼物已领取」。有活动时单独渲染圣诞日历行，明确展示已领状态与奖励。
    let eventHtml = '';
    if (!tdsHasNoEvent(st)) {
        const s = st && st.status;
        const msg = String((st && st.message) || '').trim();
        if ((s === 'claimed' || s === 'already') && msg) {
            eventHtml = `<div>🎄 圣诞日历：<span style="color:#9ccc65">✅ 已领</span>`
                + ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(msg)}</span></div>`;
        } else {
            eventHtml = statusFootnoteHtml(st);
        }
    }
    return `<div>🎰 每日免费转：${slotHtml}</div>` + eventHtml;
};
const dpCellHtml = st => {
    const next = dpSpinNextTs();
    const statusDone = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const done = (dpSpinDone() && (!next || next > Date.now())) || !!statusDone;
    const reward = GM_getValue(DP_SPIN_LAST_REWARD_KEY, '');
    const spin = done
        ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
        : (dpSpinCooling() ? '<span style="color:#a89680">⏳ 冷却中</span>' : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>🎡 每日转盘（仅免费）：${spin}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const pmrCellHtml = st => {
    const next = pmrSpinNext();
    const statusDone = st && ['claimed', 'already'].includes(st.status) && st.ts && Date.now() - st.ts < DAY;
    const done = (pmrSpinDone() && (!next || next > Date.now())) || !!statusDone;
    const reward = pmrNormRewardText(GM_getValue(PMR_WHEEL_LAST_REWARD_KEY, ''));
    const spin = done
        ? `<span style="color:#9ccc65">✅ 已领</span>${reward ? ` <span style="color:#9ccc65;font-weight:700">${escapeHtml(reward)}</span>` : ''}`
        : (pmrSpinCooling() ? '<span style="color:#a89680">⏳ 冷却中</span>' : '<span style="color:#ffb266">⏳ 未领</span>');
    return `<div>🎡 每日转盘：${spin}</div>`
        + `${statusFootnoteHtml(st)}`;
};
const dirtybytesCellHtml = st => {
    const isClaimed = st.status === 'claimed' || st.status === 'already';
    const detail = st.message ? escapeHtml(st.message) : '';
    if (isClaimed) return `<div style="color:#c4b5a0;font-size:12px">${detail || '<span class="msg empty">—</span>'}</div>`;
    const color = st.status === 'available' ? '#ffcb6b' : '#ffb266';
    const tag = st.status === 'available' ? '⏳ 待发放' : '⏳ 检测中';
    return `<div><span style="color:${color};font-weight:700">${tag}</span></div>`
        + (detail ? `<div style="margin-top:4px;color:#c4b5a0;font-size:12px">${detail}</div>` : '');
};
const cjCellHtml = giftCell({ rewardKey: CJ_ADVENT_LAST_REWARD_KEY, season: cjAdventInSeason, done: cjAdventDone, cooling: cjAdventCooling, statusDone: ['claimed','already','notopen'] });

const htCellHtml = giftCell({ rewardKey: HT_ADVENT_LAST_REWARD_KEY, season: htAdventInSeason, ended: htAdventSeasonEnded, done: htAdventDone, cooling: htAdventCooling, statusDone: ['claimed','already','notopen'] });

const dbCellHtml = giftCell({ rewardKey: DB_ADVENT_LAST_REWARD_KEY, season: dbAdventInSeason, done: dbAdventDone, cooling: dbAdventCooling, statusDone: ['claimed','already','notopen'] });

const hdtCellHtml = giftCell({ rewardKey: HDT_GIFT_LAST_REWARD_KEY, done: hdtGiftDone, cooling: hdtGiftCooling, statusDone: ['claimed','already'], label: '🎁 每日礼物盒' });

/** polishtorrent / myfunzone：每日奖励与转盘各占一行，手动单任务 tab 的结果写子状态 */
const multiTaskCellHtml = host => st => {
    const ev = getSiteStatus(host, 'event');
    const spSub = getSiteStatus(host, 'spin');
    const valid = s => !!(s && s.ts && Date.now() - s.ts < DAY);
    const sp = valid(spSub) ? spSub : st;
    const lineHtml = (label, s, fallback) => {
        const has = valid(s);
        const text = has ? (s.status === 'empty' ? '没有' : (STATUS_LABELS[s.status] || s.status)) : fallback;
        const msg = has && s.message ? ` · ${escOrDash(s.message)}` : '';
        return `${label}：<b>${escapeHtml(text)}</b>${msg}`;
    };
    // 2026-12-14：polishtorrent / myfunzone 共用此渲染。/events 没有活动（探针写入 status=empty）
    // 时不显示「🎁 每日奖励：没有」整行，只保留转盘行；未探测到有效 event 状态的历史占位也不显示，
    // 避免误导。注意：这里只改 UI 显示，SITE_PROBES 里的 /events 探测照常执行（用户要求保持探测）。
    // 2026-12-14：兼容旧脚本写入的历史残留——之前「手动只领 /events 无活动」写的是
    // skip「今日没有活动安排」（24h 内有效），升级后不重新探测就一直显示；这类残留同样隐藏。
    const staleNoEventSkip = ev && ev.status === 'skip' && /没有活动安排/.test(ev.message || '');
    const showEvents = valid(ev) && ev.status !== 'empty' && !staleNoEventSkip;
    const eventsLine = showEvents ? `<div>${lineHtml('🎁 每日奖励', ev, '没有每日奖励')}</div>` : '';
    return eventsLine
        + `<div${eventsLine ? ' style="margin-top:4px"' : ''}>${lineHtml('🎡 转盘', sp, '没有转盘')}</div>`;
};

/** UNIT3D 同站多个 /events/N：探测阶段每项奖励都留档，UI 逐行显示，不再被最后一项覆盖 */
const unit3dEventsCellHtml = host => st => {
    const rewards = getCollectedRewards(host);
    const lines = Object.keys(rewards).filter(p => /^\/events\/\d+/.test(p))
        .map(p => `<div>🎁 ${escapeHtml(p)}：${escapeHtml(String(rewards[p] || ''))}</div>`);
    if (!lines.length) return escOrDash(st.message);
    const done = ['claimed', 'already'].includes(st.status);
    return lines.join('') + (done ? '' : `<div style="margin-top:4px">${escOrDash(st.message)}</div>`);
};

/** seedcore：气泡与签到分别留档，两行展示，避免后者覆盖前者 */
const seedcoreCellHtml = st => {
    const rewards = getCollectedRewards('seedcore.net');
    const lines = [];
    if (rewards.bubble) lines.push(`<div>🫧 ${escapeHtml(String(rewards.bubble))}</div>`);
    if (rewards['/events/2']) lines.push(`<div>📅 ${escapeHtml(String(rewards['/events/2']))}</div>`);
    if (!lines.length) return escOrDash(st.message);
    return lines.join('');
};

const CELL_RENDERERS = {
    'clearjav.com': cjCellHtml,
    'bitbazis.net': bbCellHtml,
    'diablotorrent.net': dbCellHtml,
    'huntorrent.org': htCellHtml,
    'hdturk.club': hdtCellHtml,
    'shadow.vip3ra.org': shadowCellHtml,
    '0dayfiles.net': zerofilesCellHtml,
    'retrotoon.world': retrotoonCellHtml,
    'aftershock.hu': aftershockCellHtml,
    'ztracker.cc': ztrackerCellHtml,
    'speedapp.io': speedAppCellHtml,
    'retroflix.net': retroFlixCellHtml,
    'seedfile.io': seedFileCellHtml,
    'nordicbytes.org': nordicCellHtml,
    'peergarden.org': pgCellHtml,
    'tracker.vietmediaf.store': vmfCellHtml,
    'c411.org': c411CellHtml,
    'happyfappy.net': happyCellHtml,
    'mese-vilag.net': meseCellHtml,
    'bigcore.eu': bigcoreCellHtml,
    'punck-tracker.net': punckCellHtml,
    [BL_HOST]: blCellHtml,
    'torrentmasters.pro': tmCellHtml,
    'infinityhd.net': ihdReelCellHtml,
    'majomparade.eu': majomCellHtml,
    'generation-free.org': gfCellHtml,
    'alabala.net': alaCellHtml,
    'luminarr.me': ugGiftCellHtml('luminarr.me'),
    'homiehelpdesk.net': ugGiftCellHtml('homiehelpdesk.net'),
    'oldtoons.world': otwCellHtml,
    [BHO_HOST]: bhoCellHtml,
    'fileiplay.org': fipCellHtml,
    [TL_HOST]: tlGiftCellHtml,
    [HB_HOST]: hbCellHtml,
    'dasunerwartete.biz': duCellHtml,
    'torrent.desi': tdsCellHtml,
    'midnightscene.cc': mseCellHtml,
    'docspedia.world': dpCellHtml,
    [PMR_HOST]: pmrCellHtml,
    'dirtybytes.net': dirtybytesCellHtml,
    'yu-scene.net': yusceneCellHtml,
    'filelist.io': filelistCellHtml,
    'polishtorrent.top': multiTaskCellHtml('polishtorrent.top'),
    'myfunzone.org': multiTaskCellHtml('myfunzone.org'),
    'shareisland.org': unit3dEventsCellHtml('shareisland.org'),
    'seedcore.net': seedcoreCellHtml,
};

// 以下站点操作列都是同一句「🎄 圣诞日历 + 重试」，合并为一个集合判断，避免逐站复制分支。
const ADVENT_ACTION_HOSTS = new Set([
    CJ_HOST, HT_HOST, DB_HOST, 'aftershock.hu', 'ztracker.cc', SA_HOST, RF_HOST, SF_HOST, FIP_HOST, TL_HOST, HB_HOST, C411_HOST,
    HAPPY_HOST, MESE_HOST, BIGCORE_HOST, PUNCK_HOST, BL_HOST, TM_HOST, BB_HOST, MAJOM_HOST, GF_HOST, ALA_HOST, BHO_HOST, DU_HOST,
]);

function actionHtmlFor(host, st, isPromoted) {
    // 纯圣诞日历季终休眠：不显示「🎄 圣诞日历 / 重试」，避免误点后再报「未到时间」。
    // 常年任务与圣诞日历并存的站点走各自分支，只隐藏日历入口、保留每日任务入口。
    if (annualXmasEnded(host) && ANNUAL_XMAS_ENDS[host] && !XMAS_ENDED_KEEP_MAIN.has(host)) {
        return `<span style="color:#7a6a5a">🎄 本季已结束（明年 12 月再开）</span>`
            + (isPromoted ? ` · <a href="#" data-demote="${host}">取消提升</a>` : '');
    }
    let html;
    if (host === HDT_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎁 每日礼物盒</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === SHADOW_ADVENT_HOST) {
        const advLink = shadowAdventInSeason()
            ? ` · <a href="${buildClaimUrl(host, 'advent')}" target="_blank">🎄 降临节日历</a>` : '';
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎁 每日礼物</a>${advLink} · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === '0dayfiles.net') {
        const xmasLink = xmasInSeason()
            ? ` · <a href="${buildClaimUrl('0dayfiles.net', 'xmas')}" target="_blank">🎄 圣诞礼物</a>` : '';
        html = `<a href="https://0dayfiles.net/attendance#pt-claim" target="_blank">📅 签到</a> · <a href="https://0dayfiles.net/spin-wheel#pt-claim" target="_blank">🎡 转盘</a>${xmasLink}`;
    } else if (host === 'retrotoon.world') {
        const advLink = retroAdventInSeason()
            ? ` · <a href="${buildClaimUrl(host, 'advent')}" target="_blank">🎄 圣诞日历</a>` : '';
        html = `<a href="${buildClaimUrl(host)}" target="_blank">📅 签到</a>${advLink} · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === TDS_HOST) {
        // 2026-12-15：/events 无活动时不显示「📅 每日奖励」操作链接，有活动再显示；免费转每天都有，始终保留。
        const tdsHost = tdsActiveHost();
        const eventsLink = tdsHasNoEvent(st)
            ? ''
            : `<a href="https://${tdsHost}/events${CLAIM_HASH}" target="_blank">📅 每日奖励</a> · `;
        html = eventsLink
            + `<a href="https://${tdsHost}${TDS_SLOT_PATH}${CLAIM_HASH}" target="_blank">🎰 免费转</a>`
            + ` · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === MSE_HOST) {
        const advLink = annualXmasEnded(MSE_HOST)
            ? '' : ` · <a href="${buildClaimUrl(host, 'advent')}" target="_blank">🎄 圣诞日历</a>`;
        html = `<a href="${buildClaimUrl(host, 'daily')}" target="_blank">📅 Daily login</a>${advLink}`
            + ` · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === FL_GIFT_HOST) {
        // Spin 下线时不显示「🎡 转盘」入口，后台复核恢复后再出现
        const spinLink = flSpinEnded()
            ? '' : `<a href="${buildClaimUrl(host)}" target="_blank">🎡 转盘</a>`;
        const giftLink = flGiftInSeason()
            ? `<a href="${buildClaimUrl(host, 'gift')}" target="_blank">🎁 圣诞礼物</a>` : '';
        html = [spinLink, giftLink, `<a href="#" data-retry="${host}">重试</a>`].filter(Boolean).join(' · ');
    } else if (host === 'nordicbytes.org' || host === PG_HOST) {
        const advLink = (host === 'nordicbytes.org' ? nordicCalendarInSeason() : pgCalendarInSeason())
            ? ` · <a href="${buildClaimUrl(host, 'calendar')}" target="_blank">🎄 圣诞日历</a>` : '';
        const spinLink = unit3dSpinIsRetired(host)
            ? '' : `<a href="${buildClaimUrl(host)}" target="_blank">🎡 每日转盘</a>`;
        const prefix = spinLink ? spinLink + advLink : advLink.replace(/^ · /, '');
        html = `${prefix}${prefix ? ' · ' : ''}<a href="#" data-retry="${host}">重试</a>`;
    } else if (host === VMF_SPIN_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎡 幸运转盘（免费）</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (ADVENT_ACTION_HOSTS.has(host)) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎄 圣诞日历</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (UG_GIFT_PATHS[host]) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎁 每日礼物</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === OTW_SPIN_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎡 每日转盘</a>`
            + ` · <a href="${buildClaimUrl(host, 'event')}" target="_blank">🎄 圣诞日历</a>`
            + ` · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === DP_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎡 每日转盘（仅免费）</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === PMR_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎡 每日转盘</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === BP_HOST) {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">📅 每日签到</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === 'dirtybytes.net') {
        html = `<a href="${DIRTYBYTES_ORIGIN}/" target="_blank">打开</a>`;
    } else if (host === IHD_HOST) {
        const reelLink = ihdReelInSeason()
            ? ` · <a href="${buildClaimUrl(host, 'reel')}" target="_blank">🎄 圣诞日历</a>` : '';
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎁 每日奖励</a>${reelLink} · <a href="#" data-retry="${host}">重试</a>`;
    } else if (host === 'yu-scene.net') {
        const pumpkinRetired = pumpkinIsRetired();
        const advLink = yusAdventInSeason()
            ? ` · <a href="${buildClaimUrl(host, 'advent')}" target="_blank">🎄 降临节日历</a>` : '';
        html = `<a href="#" data-open-yuscene="wheel">🎡 转盘</a>${advLink} · ` +
            (pumpkinRetired
             ? `<span style="color:#7a6a5a;text-decoration:line-through">🎃 南瓜（已下线）</span>`
             : `<a href="#" data-open-yuscene="pumpkin">🎃 南瓜</a>`) +
            ` · <a href="#" data-retry="${host}">重试</a>`;
    } else if (MULTI_TASK_PARALLEL_HOSTS.has(host) && st.status !== 'auth' && st.status !== 'ssl') {
        html = `<a href="${buildClaimUrl(host, 'events')}" target="_blank">🎁 每日奖励</a>`
            + ` · <a href="${buildClaimUrl(host, 'spin')}" target="_blank">🎡 转盘</a>`
            + ` · <a href="#" data-retry="${host}">重试</a>`;
    } else if (st.status === 'ssl') {
        html = `<span style="color:#ff8a80">站点 TLS 故障</span> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (st.status === 'auth') {
        html = `<a href="https://${host}/login" target="_blank">登录</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (st.status === 'available') {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">🎁 领取</a> · <a href="#" data-retry="${host}">重试</a>`;
    } else if (['failed', 'skip', 'timeout', 'notopen', 'maintenance'].includes(st.status)) {
        html = `<a href="https://${host}/" target="_blank">打开</a> · <a href="#" data-retry="${host}">重试</a> · <a href="#" data-hide="${host}">忽略</a>`;
    } else if (st.status === 'empty') {
        html = `<a href="#" data-retry="${host}">立即重试</a>`;
    } else {
        html = `<a href="${buildClaimUrl(host)}" target="_blank">打开</a>`;
    }
    if (isPromoted) html += ` · <a href="#" data-demote="${host}">取消提升</a>`;

    // 新增单站日志复制
    html += ` · <span class="btn-copy-log" data-copylog="${host}" title="导出此站日志">📥日志</span>`;
    return html;
}

// 2026-12-15：操作列排版。actionHtmlFor 产出的是「A · B · C」纯文本串，在 16% 窄列里
// 换行会把「日志」「重试」拆成两半、分隔符「·」落到行首。统一转成 flex-wrap 的 chip，
// 每个操作整块换行（nowrap），既不拆字也不出现行首孤点。集中在这里转换，不动各站点分支。
function actionsCellHtml(actions) {
    const parts = String(actions || '').split(' · ').map(s => s.trim()).filter(Boolean);
    return `<div class="pt-acts">${parts.map(p => `<span class="pt-act">${p}</span>`).join('')}</div>`;
}

/** 站点表格行（活跃表 / 已停止表共用） */
function rowHtml({ host, tag = '', failBadge = '', note = '', sub = '', cls, statusText, code = '', msg, actions }) {
    return `<tr>`
        + `<td><div class="host">${siteIconHtml(host)}<div class="host-body"><div class="host-name"><a href="https://${escapeHtml(host)}/${VIEW_HASH}" target="_blank" rel="noopener noreferrer" title="纯打开网页（不触发领取），手动核对是否已领">${escapeHtml(host)}</a>${tag}${failBadge}</div>${note}${sub}</div></div></td>`
        + `<td class="${cls}"><span class="pt-chip">${statusText}</span>${code}</td>`
        + `<td class="msg">${msg}</td>`
        + `<td class="pt-actions-cell">${actionsCellHtml(actions)}</td>`
        + `</tr>`;
}

function renderTable() {
    const tbody = document.getElementById('pt-tbody');
    if (!tbody) return;
    const activeSites = getActiveSites();
    const promoted = getPromoted();

    // 新版筛选：工具栏状态筛选 + 文本搜索；兼容旧「只看有活动」菜单开关
    const filter = GM_getValue(UI_FILTER_KEY, 'all') || 'all';
    const search = String(GM_getValue(UI_SEARCH_KEY, '') || '').trim().toLowerCase();
    const oldOnlyAvail = GM_getValue(FILTER_ONLY_AVAIL_KEY, false) === true;
    const matchText = (host, st) => {
        let html = '';
        try {
            const r = CELL_RENDERERS[host];
            const cellSt = st && typeof st === 'object' ? { ...st, host } : st;
            html = r ? r(cellSt) : escOrDash(st.message);
        } catch (err) { html = escOrDash(st.message); }
        return (host + ' ' + String(html).replace(/<[^>]*>/g, ' ')).toLowerCase();
    };
    const statusOk = (st, f) => {
        switch (f) {
            case 'available': return ['available', 'claiming', 'pending'].includes(st.status);
            case 'done': return ['claimed', 'already'].includes(st.status);
            case 'problem': return ['failed', 'timeout', 'ssl', 'maintenance', 'skip'].includes(st.status);
            case 'auth': return st.status === 'auth';
            default: return oldOnlyAvail ? ['available', 'claimed', 'already', 'failed'].includes(st.status) : true;
        }
    };
    const allHosts = Object.keys(activeSites);
    const hosts = allHosts.filter(host => {
        const st = getSiteStatus(host);
        if (!statusOk(st, filter)) return false;
        if (search && !matchText(host, st).includes(search)) return false;
        return true;
    });
    // 同步筛选按钮高亮（菜单命令切换筛选时也生效）
    document.querySelectorAll('#pt-filters button[data-filter]').forEach(b =>
        b.classList.toggle('active', b.dataset.filter === filter));
    const countEl = document.getElementById('pt-count');
    if (countEl) countEl.textContent = `显示 ${hosts.length} / ${allHosts.length}`;

    tbody.innerHTML = hosts.map(host => {
        const cfg = activeSites[host];
        const st = getSiteStatus(host);
        // 2026-12-15：torrent.desi /events 无活动但免费转已领 → chip 显示「今日已领」，
        // 不显示误导性的「💤 无活动」；底层 st 不变，格子渲染/诊断码/操作列仍按真实状态。
        const chipStatus = tdsChipOverride(host, st) || flChipOverride(host, st) || st.status;
        const label = STATUS_LABELS[chipStatus] || chipStatus;
        const renderer = CELL_RENDERERS[host];
        // 单个站点渲染异常不应拖垮整张表（曾因 hdtCellHtml 抛错导致面板整体卡在「加载中」）
        let msg;
        const cellSt = st && typeof st === 'object' ? { ...st, host } : st;
        try { msg = renderer ? renderer(cellSt) : escOrDash(st.message); }
        catch (err) { msg = escOrDash(st.message); log(`[UI] ${host} 格子渲染异常：${err.message}`); }
        const note = cfg.note ? `<div class="note">${escapeHtml(cfg.note)}</div>` : '';
        const isPromoted = promoted.includes(host);
        const tag = isPromoted ? `<span class="promoted-tag">自动提升</span>` : '';
        const failCount = getFailureCount(host);
        const failBadge = (failCount > 0 && failCount < AUTO_SCAN_CFG.failureThreshold)
            ? `<span class="fail-badge" title="连续失败次数">⚠ ${failCount}/${AUTO_SCAN_CFG.failureThreshold}</span>` : '';
        return rowHtml({
            host, tag, failBadge, note,
            cls: `st-${chipStatus}`, statusText: label, code: diagCodeHtml(st), msg,
            actions: actionHtmlFor(host, st, isPromoted),
        });
    }).join('');
}

function computeScanBadge(st) {
    if ((st.status === 'claiming' || st.status === 'pending') && st.ts) return `<span class="scan-badge scanning">🔄 探测中</span>`;
    if (!st.ts) return `<span class="scan-badge pending">⏰ 未探测</span>`;
    const t = new Date(st.ts);
    const time = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
    const dayLabel = (Date.now() - st.ts) < DAY ? '今日' : `${Math.floor((Date.now() - st.ts) / DAY)} 天前`;
    const map = {
        skip: ['无活动', 'negative'], timeout: ['超时', 'negative'], failed: ['失败', 'negative'],
        auth: ['未登录', 'warning'], available: ['有活动', 'positive'], already: ['已领', 'positive'],
        claimed: ['已领', 'positive'], notopen: ['未开放', 'warning'], maintenance: ['维护中', 'warning'],
        ssl: ['SSL 故障', 'negative'],
    };
    const [text, color] = map[st.status] || [st.status, 'positive'];
    return `<span class="scan-badge ${color}">✓ ${dayLabel}已探测 (${text}) ${time}</span>`;
}

function renderInactive() {
    const container = document.getElementById('pt-inactive');
    if (!container) return;
    const inactiveMap = getInactiveOnly();
    const hosts = Object.keys(inactiveMap);
    if (!hosts.length) { container.innerHTML = ''; return; }
    const rows = hosts.map(host => {
        const cfg = inactiveMap[host];
        const st = getSiteStatus(host);
        const isAutoDemoted = !!cfg.autoDemoted;
        const isPaused = !!cfg.paused;
        const msg = (isPaused || !st.message) ? (cfg.reason ? escapeHtml(cfg.reason) : '<span class="msg empty">—</span>') : escapeHtml(st.message);
        const tag = isPaused ? `<span class="demoted-tag">维护暂停</span>`
                  : isAutoDemoted ? `<span class="demoted-tag">自动降级</span>` : '';
        const failCount = getFailureCount(host);
        const failBadge = (isAutoDemoted && failCount > 0) ? `<span class="fail-badge">${failCount} 次失败</span>` : '';
        const actions = isAutoDemoted
            ? `<a href="https://${host}/" target="_blank">打开</a> · <a href="#" data-check="${host}">检测</a> · <a href="#" data-restore="${host}">恢复</a>`
            : `<a href="https://${host}/" target="_blank">打开</a> · <a href="#" data-check="${host}">检测</a>`;
        return rowHtml({
            host, tag, failBadge,
            sub: `<div style="margin-top:4px">${computeScanBadge(st)}</div>`,
            cls: 'st-inactive', statusText: isPaused ? '🛠 维护中' : '💤 无活动', code: diagCodeHtml(st), msg, actions,
        });
    }).join('');
    const promotedCount = getPromoted().length, demotedCount = getAutoDemoted().length;
    const badges = [];
    if (demotedCount > 0) badges.push(`<span class="badge demoted">${demotedCount} 个自动降级</span>`);
    if (promotedCount > 0) badges.push(`<span class="badge recovered">${promotedCount} 个已提升</span>`);
    if (!badges.length) badges.push(`<span class="badge">${hosts.length} 个</span>`);
    container.innerHTML = `<h2 class="section-title">已停止活动 ${badges.join(' ')}</h2>${emptyTable(rows)}`;
}

function renderStats() {
    const hosts = Object.keys(getActiveSites());
    let done = 0;
    for (const h of hosts) {
        const s = getSiteStatus(h);
        if (s.status === 'claimed' || s.status === 'already') done++;
    }
    const pct = hosts.length ? (done / hosts.length) * 100 : 0;
    const bar = document.getElementById('pt-progress');
    if (bar) bar.style.width = `${pct}%`;
    const sum = document.getElementById('pt-summary');
    if (sum) {
        const running = isSequentialRunning ? ' <span class="running">（串行领取中...）</span>' : '';
        const scanning = isAutoScanRunning ? ' <span class="running">（两阶段扫描中...）</span>' : '';
        const pipeline = pipelineStage ? ` <span class="running">（🤖 流水线：${escapeHtml(pipelineStage)}...）</span>` : '';
        const lastTs = GM_getValue(AUTO_SCAN_TIME_KEY, 0);
        const scanInfo = lastTs
            ? ` · <span style="color:#9ccc65">上次扫描：${fmtAgo(lastTs)}</span>`
            : ' · <span style="color:#a89680">尚未自动扫描</span>';
        const parts = [];
        const attendOk = attendanceDone();
        parts.push(spinSummaryHtml('0DayFiles Spin', GM_getValue(SPINWHEEL_NEXT_KEY, 0)));
        parts.push(` · <span style="color:${attendOk ? '#9ccc65' : '#ffb266'}">签到: ${attendOk ? '已签到' : '未签到'}</span>`);
        const dbSt = getSiteStatus('dirtybytes.net');
        if (dbSt && ['claimed', 'already', 'available'].includes(dbSt.status)) {
            const color = ['claimed', 'already'].includes(dbSt.status) ? '#9ccc65' : '#ffcb6b';
            parts.push(` · <span style="color:${color}">DirtyBytes: ${escapeHtml((dbSt.message || '').split('·')[0].trim() || dbSt.status)}</span>`);
        }
        const pumpkinSt = getPumpkinStatus();
        const pumpkinRetired = pumpkinIsRetired();
        parts.push(pumpkinRetired
                   ? ' · <span style="color:#7a6a5a">南瓜: 已下线</span>'
                   : pumpkinAttemptsToday() >= PUMPKIN_MAX_ATTEMPTS
                   ? ` · <span style="color:#ffb266">南瓜: 今日已试 ${PUMPKIN_MAX_ATTEMPTS} 次</span>`
                   : pumpkinDone()
                   ? ' · <span style="color:#9ccc65">南瓜: 已领</span>'
                   : ` · <span style="color:#ffb266">南瓜: ${STATUS_LABELS[pumpkinSt.status] || pumpkinSt.status}</span>`);
        parts.push(spinSummaryHtml('YUSCENE 转盘', GM_getValue(YUSCENE_SPIN_NEXT_KEY, 0)));
        const filelistSt = getSiteStatus('filelist.io');
        if (filelistSt.status === 'claimed' || filelistSt.status === 'already') {
            parts.push(' · <span style="color:#9ccc65">FileList: 已领</span>');
        } else if (filelistSt.status === 'inactive') {
            parts.push(' · <span style="color:#7a6a5a">FileList: 无活动</span>');
        } else {
            parts.push(spinSummaryHtml('FileList Spin', GM_getValue(FILELIST_SPIN_NEXT_KEY, 0)));
        }
        // 未登录站点常驻提醒：扫描结束后依然能看到，不用逐条翻表格
        const authHosts = hosts.filter(h => getSiteStatus(h).status === 'auth');
        if (authHosts.length) {
            const shown = authHosts.slice(0, 6).join('、') + (authHosts.length > 6 ? '…' : '');
            parts.push(` · <span style="color:#ff8a80">🔒 未登录 ${authHosts.length}：${escapeHtml(shown)}</span>`);
        }
        const problemHosts = hosts.filter(h => ['ssl', 'maintenance', 'failed', 'timeout'].includes(getSiteStatus(h).status));
        if (problemHosts.length) {
            const shown = problemHosts.slice(0, 6).join('、') + (problemHosts.length > 6 ? '…' : '');
            parts.push(` · <span style="color:#ff8a80">⚠️ 异常 ${problemHosts.length}：${escapeHtml(shown)}</span>`);
        }
        sum.innerHTML = `活跃进度：${done} / ${hosts.length} （${Math.round(pct)}%）${running}${scanning}${pipeline}${scanInfo}${parts.join('')}`;
    }
    // === 新版统计卡片：把长段 summary 里的关键数字提出来做概览 ===
    const setStat = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const availCount = hosts.filter(h => getSiteStatus(h).status === 'available').length;
    const authCount = hosts.filter(h => getSiteStatus(h).status === 'auth').length;
    const problemCount = hosts.filter(h => ['ssl', 'maintenance', 'failed', 'timeout'].includes(getSiteStatus(h).status)).length;
    const statTs = GM_getValue(AUTO_SCAN_TIME_KEY, 0);
    setStat('pt-stat-done', `${done} / ${hosts.length}`);
    setStat('pt-stat-avail', String(availCount));
    setStat('pt-stat-problem', String(authCount + problemCount));
    setStat('pt-stat-problem-note', `未登录 ${authCount} · 异常 ${problemCount}`);
    setStat('pt-stat-scan', statTs
        ? new Date(statTs).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
        : '—');
    setStat('pt-stat-scan-note', statTs ? `上次扫描 ${fmtAgo(statTs)}` : '尚未自动扫描');
    const badge = document.getElementById('pt-active-badge');
    if (badge) {
        const p = getPromoted().length, d = getAutoDemoted().length;
        const parts = [`${hosts.length} 个`];
        if (p > 0) parts.push(`含 ${p} 个提升`);
        if (d > 0) parts.push(`${d} 个降级移出`);
        badge.textContent = parts.join('，');
    }

    // 更新悬浮球 Badge
    const root = document.getElementById('pt-dashboard-root');
    if (root) {
        let availCount = 0;
        for (const h of hosts) {
            if (getSiteStatus(h).status === 'available') availCount++;
        }
        if (availCount > 0) root.setAttribute('data-badge', availCount);
        else root.removeAttribute('data-badge');
    }
}

function toggleButtons(disabled) {
    for (const id of ['pt-btn-pipeline', 'pt-btn-seq', 'pt-btn-parallel', 'pt-btn-scan', 'pt-btn-reset']) {
        const el = document.getElementById(id);
        if (el) el.disabled = disabled;
    }
}

function openDashboard() {
    if (location.hash !== DASHBOARD_HASH) location.hash = DASHBOARD_HASH;
    renderDashboard();
}

function registerPanelEntry() {
    GM_registerMenuCommand('📊 打开奖励控制面板', openDashboard);
    GM_registerMenuCommand('🤖 立即执行每日流水线（重置→扫描→领取）', () => runDailyPipeline(true));
    GM_registerMenuCommand('📍 重置悬浮球位置', () => {
        GM_deleteValue(PANEL_POS_KEY);
        renderDashboard();
        showToast('悬浮球已回到右下角');
    });
    GM_registerMenuCommand('📋 导出日志', exportLogs);
    GM_registerMenuCommand('🗑️ 清空日志', clearLogs);
    GM_registerMenuCommand('👁️ 切换：只看有活动/已领站点', () => {
        // 与面板工具栏共用同一个筛选状态源，避免两处互相覆盖
        const cur = GM_getValue(UI_FILTER_KEY, 'all') || 'all';
        const next = cur === 'available' ? 'all' : 'available';
        GM_setValue(UI_FILTER_KEY, next);
        GM_setValue(FILTER_ONLY_AVAIL_KEY, next === 'available');
        refreshUI();
        showToast(`过滤模式：${next === 'available' ? '只看活跃' : '显示全部'}`);
    });
    GM_registerMenuCommand('🌐 切换网络日志 hook', () => {
        const cur = GM_getValue(DEBUG_NETLOG_KEY, false);
        GM_setValue(DEBUG_NETLOG_KEY, !cur);
        alert('网络日志 hook：' + (!cur ? '已开启（刷新页面生效）' : '已关闭（刷新页面生效）'));
    });
    GM_registerMenuCommand('🐞 调试：不自动关领取标签页', () => {
        const cur = GM_getValue(DEBUG_KEEP_TAB_KEY, false);
        GM_setValue(DEBUG_KEEP_TAB_KEY, !cur);
        alert('调试保留标签页：' + (!cur ? '已开启' : '已关闭'));
    });
    GM_registerMenuCommand('🔓 强制释放任务锁（流水线卡死时）', () => {
        if (!confirm('确定强制释放跨标签页任务锁？\n仅在确认没有其它标签页正在扫描/领取时使用。')) return;
        GM_deleteValue(TASK_LOCK_KEY);
        GM_deleteValue(SCHED_LOCK_KEY);
        log('[TaskLock] 用户手动强制释放任务锁与调度租约');
        showToast('🔓 任务锁已释放，现在可重新点「一键流水线」');
    });
    GM_registerMenuCommand('🧹 清空本站 GM 缓存', () => {
        if (!confirm(`确定清空 ${HOST} 的全部本地缓存？\n（状态 / 路径 / pending / 失败计数 / 循环保护 / 站点专属）`)) return;
        clearHostCache(HOST);
        alert(`已清空 ${HOST} 的缓存\n请刷新页面后重新点「扫描」。`);
    });
    window.addEventListener('hashchange', () => { if (location.hash === DASHBOARD_HASH) renderDashboard(); });
}

// ==========================================
// 入口
// ==========================================
const NAVIGATE_TIMEOUT = 30 * 1000;
const _navWatchdogs = new Map();
function armNavigateWatchdog(host, timeout = NAVIGATE_TIMEOUT) {
    // 慢站给更长的跳转宽限
    if (host === 'jme-reunit3d.de' || host === 'filelist.io') timeout = 45000;
    if (_navWatchdogs.has(host)) {
        clearTimeout(_navWatchdogs.get(host));
        _navWatchdogs.delete(host);
    }
    const startTs = Date.now();
    // DOM 就绪说明已经跳过来了，提前撤销；once 避免监听器堆积
    const onLoad = () => { clearTimeout(timer); _navWatchdogs.delete(host); };
    const timer = setTimeout(() => {
        window.removeEventListener('DOMContentLoaded', onLoad);
        _navWatchdogs.delete(host);
        const st = getSiteStatus(host);
        if (st.status === 'claiming' && (st.ts || 0) <= startTs) {
            log(`[Watchdog] ${host} navigating 超时（${Math.round(timeout / 1000)}s），标记 timeout`);
            setSiteStatus(host, { status: 'timeout', message: '提交后未收到服务端响应/跳转' });
            try { renderDashboard(); } catch (e) {}
            closeSelf();
        }
    }, timeout);
    _navWatchdogs.set(host, timer);
    window.addEventListener('DOMContentLoaded', onLoad, { once: true });
}

/** 多任务站点的手动子任务结果：分别存 daily/spin 子状态，再汇总成一行主状态 */
function aggregateMultiTaskStatus(host) {
    const ev = getSiteStatus(host, 'event');
    const sp = getSiteStatus(host, 'spin');
    const valid = s => !!(s && s.ts && Date.now() - s.ts < DAY);
    const parts = [], statuses = [];
    const label = s => s.status === 'empty' ? '没有' : (STATUS_LABELS[s.status] || s.status);
    if (valid(ev)) { statuses.push(ev.status); parts.push(`🎁 ${label(ev)}${ev.message ? ' · ' + ev.message : ''}`); }
    if (valid(sp)) { statuses.push(sp.status); parts.push(`🎡 ${label(sp)}${sp.message ? ' · ' + sp.message : ''}`); }
    let status = 'pending';
    if (statuses.includes('available') || statuses.includes('claiming') || statuses.includes('pending')) status = 'available';
    else if (statuses.includes('claimed')) status = 'claimed';
    else if (statuses.includes('already')) status = 'already';
    else if (statuses.includes('empty')) status = 'empty';
    else if (statuses.length) status = statuses[0];
    return { status, message: parts.join('；') };
}

function finishClaim(result) {
    if (!result) return;
    if (isNavigating(result)) { armNavigateWatchdog(HOST); return; }
    markDailyOnceDone(HOST, result);
    const only = taskOnlyMode();
    if (MULTI_TASK_PARALLEL_HOSTS.has(HOST)) {
        // 2026-12-16：一键流水线/自动扫描开的 tab 走 buildClaimUrl(host) 默认 mode='claim'，
        // URL 不带 pt_task，taskOnlyMode()=null。旧逻辑因此只写主状态 claimed，
        // 而 UI 转盘行读的是 spin 子状态——仍停留在探测阶段写的 available（"转盘可领取"），
        // 于是实际已旋转领取、面板却一直显示「🎁 检测到可领取 · 转盘可领取」。
        // 修复：无 pt_task 时按最终落地页补判子任务（/wheel|/spin → spin，/events → event），
        // 写对应子状态后再聚合主状态，和手动 ?pt_task=spin 路径一致。
        let sub = only;
        if (!sub) {
            const p = String(location.pathname || '');
            sub = /\/(wheel|spin)/.test(p) ? 'spin' : (/\/events/.test(p) ? 'events' : null);
        }
        if (sub) {
            setSiteStatus(HOST, result, sub === 'events' ? 'event' : 'spin');
            setSiteStatus(HOST, aggregateMultiTaskStatus(HOST));
        } else {
            setSiteStatus(HOST, withCollectedRewards(HOST, result));
        }
    } else {
        setSiteStatus(HOST, withCollectedRewards(HOST, result));
    }
    if (!isAutoOpenedTab() && !window.opener) {
        try { renderDashboard(); } catch (e) {}
    }
    closeSelf();
}

async function runClaim() {
    const pageHtml = document.documentElement?.outerHTML || '';
    const pageText = document.body?.innerText || '';
    const hasNormalUI = /events__prize|pw__status|attendance-checkin|attendance-dot-wrap|attendance-today__form|gift-btn|spinWheel|ratio-bar__points|dw-wrap|#spin/i.test(pageHtml);
    if (!hasNormalUI && isMaintenanceText(pageText)) {
        setSiteStatus(HOST, { status: 'maintenance', message: '站点维护中 (503)' });
        return closeSelf();
    }
    if (HOST === CJ_HOST) return finishClaim(await claimOnCjAdvent());
    if (HOST === HT_HOST) return finishClaim(await claimOnHtAdvent());
    if (HOST === DB_HOST) return finishClaim(await claimOnDbAdvent());
    if (HOST === HDT_HOST) return finishClaim(await claimOnHdtGift());
    if (HOST === '0dayfiles.net') {
        const path = location.pathname;
        const r = path.includes('/holidays/christmas')
            ? await claimOn0DayFilesXmas()
            : (path === '/attendance' ? await claimOn0DayFilesAttendance() : await claimOn0DayFilesSpinWheel());
        return finishClaim(r);
    }
    if (HOST === 'nordicbytes.org' && location.pathname === NORDIC_CALENDAR_PATH) {
        return finishClaim(await claimOnNordicCalendar());
    }
    if (HOST === PG_HOST && location.pathname === PG_CALENDAR_PATH) {
        return finishClaim(await claimOnPeergardenCalendar());
    }
    if (HOST === 'retrotoon.world') {
        // 签到与圣诞日历共用 host 状态：handler 内部按当前路径分派，并保证先签到后日历。
        return finishClaim(await claimOnRetroToon());
    }
    if (HOST === IHD_HOST && location.pathname === IHD_REEL_PATH) {
        // /events/4 是圣诞日历 reel（data-reel + x-csrf-token），不能被通用 event 逻辑当成普通活动页。
        setSiteStatus(HOST, await claimOnIhdReel());
        return closeSelf();
    }
    if (HOST === MSE_HOST && (location.pathname === MSE_DAILY_PATH || location.pathname === MSE_ADVENT_PATH)) {
        // two tasks：页面内先领当前项，未完成的另一项跳转继续。
        const kind = location.pathname === MSE_ADVENT_PATH ? 'advent' : 'daily';
        const r = kind === 'advent' ? await claimOnMseAdvent() : await claimOnMseDaily();
        setSiteStatus(HOST, r, kind);
        const other = kind === 'daily' ? 'advent' : 'daily';
        if (mseNeedCheck(other)) {
            setSiteStatus(HOST, { status: 'pending', message: `前往 ${MSE_LABELS[other]}...` });
            location.href = location.origin + (other === 'daily' ? MSE_DAILY_PATH : MSE_ADVENT_PATH) + CLAIM_HASH;
            return;
        }
        const subs = [getSiteStatus(HOST, 'daily'), getSiteStatus(HOST, 'advent')];
        setSiteStatus(HOST, {
            status: subs.some(s => s && s.status === 'claimed') ? 'claimed' : 'already',
            message: subs.map(s => s && s.message).filter(Boolean).join('；'),
        });
        return closeSelf();
    }
    if (HOST === TDS_HOST && location.pathname === TDS_SLOT_PATH) {
        // torrent.desi 老虎机页：先领每日免费转（页内活 DOM 判定 free），再回 /events 领常规每日奖励。
        const slot = await claimOnTdsSlot();
        setSiteStatus(HOST, slot, 'slot');
        setSiteStatus(HOST, { status: 'pending', message: '前往今日活动...' });
        location.href = location.origin + '/events' + CLAIM_HASH;
        return;
    }
    if (HOST === 'yu-scene.net') {
        // /events/10 是降临节日历（原生表单 POST），不能被通用 event 逻辑当成转盘活动处理。
        if (location.pathname === YUSCENE_ADVENT_PATH) {
            setSiteStatus(HOST, await claimOnYusAdvent(), 'yusadvent');
            return closeSelf();
        }
        if (isOnEventPage()) {
            const r = await handleMultiEventClaim();
            if (r && ['inactive', 'notopen', 'skip'].includes(r.status) && !isNavigating(r)) {
                if (yusceneWheelDone()) {
                    setSiteStatus(HOST, { status: 'already', message: `活动已过期，今日转盘也已完成${r.message ? '（' + r.message + '）' : ''}` });
                    return closeSelf();
                }
                setSiteStatus(HOST, { status: 'pending', message: '活动已过期，转去转盘...' });
                location.href = location.origin + '/prize-wheel' + CLAIM_HASH;
                return;
            }
            setSiteStatus(HOST, r);
            return closeSelf();
        }
        if (location.pathname === '/events' || location.pathname === '/events/') {
            const list = checkEventList(document, HOST);
            if (list.paths && list.paths.length) {
                if (list.paths.length > 1) setPendingEvents(HOST, list.paths);
                setSiteStatus(HOST, { status: 'pending', message: '前往今日活动...' });
                location.href = location.origin + list.paths[0] + CLAIM_HASH;
                return;
            }
            setSiteStatus(HOST, { status: 'pending', message: '无今日活动，转去转盘...' });
            location.href = location.origin + '/prize-wheel' + CLAIM_HASH;
            return;
        }
        if (location.pathname !== '/prize-wheel') {
            setSiteStatus(HOST, { status: 'pending', message: '导航到转盘页面...' });
            location.href = location.origin + '/prize-wheel' + CLAIM_HASH;
            return;
        }
        setSiteStatus(HOST, await claimOnYusceneSpinWheel());
        return closeSelf();
    }
    // oldtoons.world 圣诞日历页：领取结果写 event 子状态；当天转盘未完成时接着去 /games。
    if (HOST === OTW_SPIN_HOST && isOnEventPage()) {
        const event = await claimOnOtwEvent();
        setSiteStatus(HOST, event, 'event');
        if (!otwSpinDone()) {
            setSiteStatus(HOST, { status: 'pending', message: '圣诞日历完成，前往每日转盘...' });
            location.href = location.origin + OTW_SPIN_PATH + CLAIM_HASH;
            return;
        }
        return finishClaim(event);
    }
    setSiteStatus(HOST, { status: 'claiming', message: '正在领取...' });
    const cfg = ALL_KNOWN_SITES[HOST];
    if (!cfg) { setSiteStatus(HOST, { status: 'failed', message: '未配置的站点' }); return closeSelf(); }
    const isPromotedNow = getPromoted().includes(HOST);
    if (KNOWN_INACTIVE[HOST] && !isPromotedNow && !cfg.rewardPath && !cfg.handler && !cfg.rewardLinkText) {
        setSiteStatus(HOST, { status: 'skip', message: cfg.reason || '暂时无活动' });
        return closeSelf();
    }
    let result;
    try { result = await dispatchHandler(cfg); }
    catch (e) { result = { status: STATUS.FAILED, code: 'UNKNOWN_ERROR', message: `异常：${e.message || e}` }; }
    finishClaim(result || { status: 'skip', message: '无处理结果' });
}

function setupYuscenePumpkin() {
    if (HOST !== 'yu-scene.net') return;
    setTimeout(() => claimYuscenePumpkin(), 2000);
}

async function main() {
    if (!ALL_KNOWN_SITES[HOST]) return;
    log(`[Main] enter host=${HOST} hash=${location.hash} vis=${document.visibilityState}`);
    // 面板点击站点域名打开的「纯浏览」标签：不登录校验、不扫描、不领取、不启动流水线/定时器，
    // 只让站点页面正常加载，方便手动核对礼物是否已领。
    if (location.hash === VIEW_HASH) {
        log('[Main] 纯浏览标签（#pt-view）：跳过自动扫描/领取/流水线');
        return;
    }
    if (HOST === 'samaritano.cc' || GM_getValue(DEBUG_NETLOG_KEY, false)) PTLog.installNetworkLog(W);
    // 手动模式：只有显式开启「每日自动扫描」才做自动日切；否则等用户点「重置今日」。
    if (GM_getValue(AUTO_SCAN_ENABLED, false) === true) checkDailyReset();
    migrateRenamedSites();
    migrateTorrentMastersDomain();
    migrateBhoDomain();
    migrateTdsNoEventDemote();
    migrateResumedSites();
    migrateAuthDetection();
    cleanupStalePending();
    maybeClearStaleLock();
    // 角色分离：脚本打开的领取/检测标签只执行当前任务，不启动全局定时器；
    // 手动站点页只在拿到「调度租约」时才成为中控，其余页面只看状态。
    const scriptTab = isScriptOpenedTab();
    const autoTab = isAutoOpenedTab();
    if (scriptTab && !validateClaimIntent()) return closeSelf();
    if (!scriptTab && !autoTab && GM_getValue(AUTO_SCAN_ENABLED, false) === true && tryAcquireScheduler()) startSpinTimers();
    if (location.hash === DASHBOARD_HASH) { registerPanelEntry(); return renderDashboard(); }
    if (HOST === 'yu-scene.net' && location.hash === PUMPKIN_HASH) {
        markAutoTab(); // 直接标记，不废话
        await claimYuscenePumpkin();
        return closeSelf();
    }
    if (scriptTab || autoTab || location.hash === CLAIM_HASH || location.hash === DETECT_HASH) {
        markAutoTab();
        return runClaim();
    }
    // infinityhd 圣诞日历：用户手动打开 /events/4（无 hash）也直接 POST 领取。
    if (HOST === IHD_HOST && location.pathname === IHD_REEL_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnIhdReel());
        try { renderDashboard(); } catch (e) {}
        registerPanelEntry();
        return;
    }
    // yu-scene 降临节日历：用户手动打开 /events/10（无 hash）也直接提交当天门表单。
    if (HOST === 'yu-scene.net' && location.pathname === YUSCENE_ADVENT_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnYusAdvent(), 'yusadvent');
        try { renderDashboard(); } catch (e) {}
        registerPanelEntry();
        return;
    }
    // NordicBytes 日历：手动打开 /games/calendar（无 #pt-claim hash）也直接 API 领取。
    if (HOST === NORDIC_HOST && location.pathname === NORDIC_CALENDAR_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnNordicCalendar());
        try { renderDashboard(); } catch (e) {}
        registerPanelEntry();
        return;
    }
    // Peergarden 日历：用户手动打开 /games/calendar（无 #pt-claim hash）时也要直接领取。
    // 旧版把日历领取只挂在 runClaim 里，而 runClaim 只在带 claim hash / 自动 tab 时执行，
    // 手动打开日历页就完全不触发（日志里只剩转盘）。API 直领不需要开 tab，这里直接做。
    if (HOST === PG_HOST && location.pathname === PG_CALENDAR_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnPeergardenCalendar());
        try { renderDashboard(); } catch (e) {}
        registerPanelEntry();
        return;
    }
    // 脚本标签已在前面统一分派到 runClaim，这里只剩手动页面。
    // 这几个站点在普通页面直接出面板，不做导航
    if (HOST === '0dayfiles.net' || HOST === 'dirtybytes.net' || HOST === 'yu-scene.net') {
        if (HOST === '0dayfiles.net' && (location.pathname === '/attendance' || location.pathname === '/spin-wheel')) {
            setSiteStatus(HOST, location.pathname === '/attendance'
                ? await claimOn0DayFilesAttendance()
                : await claimOn0DayFilesSpinWheel());
        }
        if (HOST === 'dirtybytes.net') {
            if (dailyOnceDone(HOST)) setSiteStatus(HOST, dailyOnceCached(HOST));
            else {
                const r = await claimOnDirtyBytes();
                setSiteStatus(HOST, r);
                markDailyOnceDone(HOST, r);
            }
        }
        renderDashboard();
        if (HOST === 'yu-scene.net' && (location.pathname === '/' || location.pathname === '')) setupYuscenePumpkin();
        registerPanelEntry();
        return;
    }
    // mese-vilag / bigcore / punck-tracker / torrentmasters / bitbazis 手动打开日历页（无 hash）也直接领取当天礼物。
    // bitbazis 的展示页与 POST 接口不同路径，这里按 readPath 判定。
    if (HU_ADVENT_HOSTS[HOST] && location.pathname === (huAdventCfg(HOST).readPath || huAdventCfg(HOST).path)) {
        const claimers = {
            [MESE_HOST]: claimOnMeseAdvent,
            [BIGCORE_HOST]: claimOnBigcoreAdvent,
            [PUNCK_HOST]: claimOnPunckAdvent,
            [BL_HOST]: claimOnBlAdvent,
            [TM_HOST]: claimOnTmAdvent,
            [BB_HOST]: claimOnBbAdvent,
        };
        setSiteStatus(HOST, await claimers[HOST]());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // majomparade.eu 用户手动打开日历页（无 hash）也直接尝试领取当天礼物。
    if (HOST === MAJOM_HOST && location.pathname === MAJOM_ADVENT_PATH) {
        setSiteStatus(HOST, await claimOnMajomAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // ztracker.cc 用户手动打开 /aven.php（含 ?act=N，无 hash）也直接尝试领取当天礼物。
    if (HOST === ZT_HOST && location.pathname === ZT_ADVENT_PATH) {
        setSiteStatus(HOST, await claimOnZtrackerAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // generation-free.org 用户手动打开日历页（无 hash）也直接领取当天礼物。
    if (HOST === GF_HOST && location.pathname === GF_ADVENT_PATH) {
        setSiteStatus(HOST, await claimOnGfAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // alabala.net 用户手动打开 events.php（无 hash）也直接领取当天礼物。
    if (HOST === ALA_HOST && location.pathname === '/events.php') {
        setSiteStatus(HOST, await claimOnAlaAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // luminarr.me / homiehelpdesk.net 用户手动打开 /giveaways/N（无 hash）也提交当天礼物表单。
    if (UG_GIFT_PATHS[HOST] && location.pathname === UG_GIFT_PATHS[HOST]) {
        setSiteStatus(HOST, await claimOnUgGiftForm());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // bithorlo.hu 圣诞日历：手动打开 /advent/ 或站点首页（无 hash）也直接领取。
    if (HOST === BHO_HOST && ['/', '/index/', BHO_PAGE_PATH].includes(location.pathname)) {
        setSiteStatus(HOST, await claimOnBhoAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // fileiplay.org 圣诞日历：用户手动打开 /advent/christmas-2026（无 hash）也直接领取。
    if (HOST === FIP_HOST && location.pathname === FIP_ADVENT_PATH) {
        setSiteStatus(HOST, await claimOnFipAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // torrentleech.cc 圣诞礼物：用户手动打开 /profile/<user>/gifts（无 hash）也直接领当天礼物。
    if (HOST === TL_HOST && /\/profile\/[^/]+\/gifts\/?$/.test(location.pathname)
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnTlGift());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // herobit.info 圣诞日历：用户手动打开 /advent.php（无 hash）也直接领取当天门。
    if (HOST === HB_HOST && location.pathname === HB_ADVENT_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnHbAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // dasunerwartete.biz 圣诞日历：用户手动打开 /weih.php（无 hash）也直接领取当天门。
    if (HOST === DU_HOST && location.pathname === DU_ADVENT_PATH) {
        setSiteStatus(HOST, await claimOnDuAdvent());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // midnightscene.cc 用户手动打开 /events/daily 或 /events/advent（无 hash）直接领对应任务。
    if (HOST === MSE_HOST && (location.pathname === MSE_DAILY_PATH || location.pathname === MSE_ADVENT_PATH)
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        const kind = location.pathname === MSE_ADVENT_PATH ? 'advent' : 'daily';
        const r = kind === 'advent' ? await claimOnMseAdvent() : await claimOnMseDaily();
        setSiteStatus(HOST, r, kind);
        const other = kind === 'daily' ? 'advent' : 'daily';
        if (mseNeedCheck(other)) {
            setSiteStatus(HOST, { status: 'pending', message: `前往 ${MSE_LABELS[other]}...` });
            location.href = location.origin + (other === 'daily' ? MSE_DAILY_PATH : MSE_ADVENT_PATH) + CLAIM_HASH;
            return;
        }
        const subs = [getSiteStatus(HOST, 'daily'), getSiteStatus(HOST, 'advent')];
        setSiteStatus(HOST, {
            status: subs.some(s => s && s.status === 'claimed') ? 'claimed' : 'already',
            message: subs.map(s => s && s.message).filter(Boolean).join('；'),
        });
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // torrent.desi 用户手动打开 /games/slot（无 hash）也直接领今日免费转。
    if (HOST === TDS_HOST && location.pathname === TDS_SLOT_PATH
        && location.hash !== CLAIM_HASH && location.hash !== DETECT_HASH && !isAutoOpenedTab()) {
        setSiteStatus(HOST, await claimOnTdsSlot(), 'slot');
        try { renderDashboard(); } catch (e) {}
        registerPanelEntry();
        return;
    }
    // oldtoons.world 用户手动打开 /games（无 hash）也直接领取；自动 tab 仍走 runClaim。
    if (HOST === OTW_SPIN_HOST && location.pathname === OTW_SPIN_PATH) {
        setSiteStatus(HOST, await claimOnOtwSpin());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // oldtoons.world 用户手动打开圣诞日历页（无 hash）也直接领取当天礼物。
    if (HOST === OTW_SPIN_HOST && isOnEventPage()) {
        const r = await claimOnOtwEvent();
        setSiteStatus(HOST, r, 'event');
        setSiteStatus(HOST, r);
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // docspedia.world 用户手动打开 /wheel.php（无 hash）也直接转免费 spin；不碰付费按钮。
    if (HOST === DP_HOST && location.pathname === DP_SPIN_PATH) {
        setSiteStatus(HOST, await claimOnDocspediaSpin());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    // trackerpmr.com 用户手动打开 /wheel.php（无 hash）直接转，won.t=again 时用累积机会继续；服务端保证重复打开不会二次旋转。
    if (HOST === PMR_HOST && location.pathname === PMR_SPIN_PATH) {
        setSiteStatus(HOST, await claimOnPmrWheel());
        renderDashboard();
        registerPanelEntry();
        return;
    }
    const cfg = ALL_KNOWN_SITES[HOST];
    const isUnit3DStyle = cfg && (cfg.handler === 'unit3d' || cfg.handler === 'infinityhd' || !cfg.handler);
    if (isUnit3DStyle && isOnEventPage()) {
        const visitKey = 'pt_auto_visit_' + HOST + '_' + location.pathname;
        let visited = false;
        try { visited = sessionStorage.getItem(visitKey) === '1'; } catch (e) {}
        if (!visited) {
            try { sessionStorage.setItem(visitKey, '1'); } catch (e) {}
            return runClaim();
        }
        if (isMaintenancePage(document.documentElement.outerHTML)) {
            setSiteStatus(HOST, { status: 'maintenance', message: '站点维护中' });
            return closeSelf();
        }
        return finishClaim(await handleMultiEventClaim());
    }
    // czteam / seedcore 只能在脚本打开的领取标签里直接领取。用户手动打开站点首页时
    // 没有领取 hash，必须渲染面板交由用户控制，不能自动领取（否则还会被误关页面）。
    if ((HOST === 'czteam.me' || (cfg && cfg.handler === 'seedcore')) && isScriptOpenedTab()) return runClaim();
    // 手动模式：打开面板不触发任何扫描/领取/流水线，全部由按钮/菜单显式驱动。
    renderDashboard();
    registerPanelEntry();
}

const _runMain = () => main().catch(e => logError('[Main] 未捕获异常', e && (e.stack || e.message) || e));

if (location.hash === CLAIM_HASH || location.hash === DETECT_HASH) {
    markAutoTab();
    _runMain();
} else {
    setTimeout(_runMain, 500);
}

})();
