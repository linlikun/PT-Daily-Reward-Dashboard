<div class="pt-header" id="pt-header">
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
</div>