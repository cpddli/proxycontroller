// ===========================================================================
//  Residential Proxy Controller — 单文件构建产物（请勿手工编辑）
//
//  由 scripts/bundle.mjs 从 src/ 生成，可直接粘贴到 Cloudflare Dashboard
//  在线编辑器覆盖部署，或用 wrangler deploy。
//
//  需要的绑定 / 变量：
//    D1  binding = DB
//    WEB_USER / WEB_PASS / PROXY_USER / PROXY_PASS / PROXY_PORT（可选）
// ===========================================================================

// ----- 资源：src/assets/dashboard.html -----
const ASSET_DASHBOARD_HTML = "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>住宅代理调度中心 · 节点可用性看板</title>\n<script src=\"https://cdn.tailwindcss.com\"></script>\n<style>\n  :root { color-scheme: dark; }\n  body {\n    background-image:\n      radial-gradient(circle at 18% 0%, rgba(14,165,233,.10), transparent 34rem),\n      radial-gradient(circle at 82% 10%, rgba(139,92,246,.10), transparent 30rem),\n      linear-gradient(135deg, #020617 0%, #0b1120 55%, #0f172a 100%);\n    background-attachment: fixed;\n  }\n  .glass {\n    background: linear-gradient(145deg, rgba(15,23,42,.92), rgba(15,23,42,.66));\n    border: 1px solid rgba(148,163,184,.12);\n    box-shadow: 0 18px 60px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.04);\n    backdrop-filter: blur(16px);\n  }\n  .kpi-value { font-variant-numeric: tabular-nums; letter-spacing: -.02em; }\n  .bar { display: flex; height: 6px; border-radius: 999px; overflow: hidden; background: rgba(148,163,184,.14); }\n  .bar > span { height: 100%; transition: width .35s ease; }\n  .bar .ok { background: linear-gradient(90deg, #059669, #34d399); }\n  .bar .warn { background: #f59e0b; }\n  .bar .bad { background: #f43f5e; }\n  .region-item { width: 100%; border: 1px solid transparent; border-radius: 12px; transition: all .15s ease; }\n  .region-item:hover { background: rgba(56,189,248,.07); border-color: rgba(56,189,248,.25); }\n  .region-item.active { background: rgba(56,189,248,.10); border-color: rgba(56,189,248,.35); }\n  .pulse-dot { box-shadow: 0 0 0 0 rgba(52,211,153,.7); animation: pulse 2s infinite; }\n  @keyframes pulse {\n    0% { box-shadow: 0 0 0 0 rgba(52,211,153,.6); }\n    70% { box-shadow: 0 0 0 8px rgba(52,211,153,0); }\n    100% { box-shadow: 0 0 0 0 rgba(52,211,153,0); }\n  }\n  .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }\n  .custom-scrollbar::-webkit-scrollbar-track { background: rgba(15,23,42,.6); }\n  .custom-scrollbar::-webkit-scrollbar-thumb { background: #155e75; border-radius: 999px; }\n  .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #22d3ee; }\n  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace; }\n  .toast { animation: toast-in .18s ease-out; }\n  @keyframes toast-in { from { transform: translateY(8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }\n  @media (max-width: 640px) { body { padding: 12px; } }\n</style>\n</head>\n<body class=\"text-slate-200 font-sans p-4 md:p-6 min-h-screen\">\n<div class=\"max-w-[1600px] mx-auto relative\">\n\n  <!-- ===================== 顶部 ===================== -->\n  <div class=\"flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5 mb-6\">\n    <div>\n      <div class=\"flex items-center gap-3 mb-2\">\n        <span class=\"w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-dot\"></span>\n        <span class=\"text-[11px] tracking-[0.28em] uppercase text-cyan-300/80 font-semibold\">Residential Edge Control</span>\n      </div>\n      <h1 class=\"text-3xl md:text-4xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent\">住宅代理调度中心</h1>\n      <p class=\"text-slate-400 mt-2 text-sm md:text-base\">单端口智能网络编排 · 主备双活 · 节点强制探测 · 按地区可用性统计</p>\n      <a href=\"api/proxies\" target=\"_blank\" class=\"inline-flex items-center gap-2 mt-3 text-xs text-cyan-300 hover:text-cyan-200 transition\">\n        提取代理列表\n        <span class=\"mono bg-slate-900/80 border border-cyan-400/20 rounded px-2 py-1\">{{ORIGIN}}/api/proxies</span>\n      </a>\n    </div>\n\n    <div class=\"flex flex-col sm:flex-row gap-3 xl:items-stretch\">\n      <div class=\"glass rounded-2xl p-3.5 min-w-[280px]\">\n        <p class=\"text-[10px] tracking-widest uppercase text-slate-500 mb-1.5\">Provision New VPS</p>\n        <code class=\"text-emerald-300 text-[11px] md:text-xs select-all break-all mono\">bash &lt;(curl -sL -u '{{WEB_USER}}:{{WEB_PASS}}' {{ORIGIN}}/agent)</code>\n      </div>\n      <div class=\"glass rounded-2xl p-3.5 text-xs text-slate-400 space-y-1.5 min-w-[230px]\">\n        <div class=\"flex justify-between gap-6\">面板凭证 <span class=\"text-cyan-300 font-bold mono\">{{WEB_USER}} / {{WEB_PASS}}</span></div>\n        <div class=\"flex justify-between gap-6\">代理凭证 <span class=\"text-amber-300 font-bold mono\">{{PROXY_USER}} / ······（已隐藏）</span></div>\n        <div class=\"flex justify-between gap-6\">代理端口 <span class=\"text-slate-200 font-bold mono\">{{PROXY_PORT}}</span></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- ===================== KPI ===================== -->\n  <div class=\"grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-5\">\n    <div class=\"glass rounded-2xl p-4\">\n      <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">测速合格节点</div>\n      <div id=\"kpi-available\" class=\"kpi-value text-3xl font-black text-emerald-300 mt-1\">--</div>\n      <div class=\"text-[11px] text-slate-500 mt-1\">已通过 1MB 快速测速</div>\n    </div>\n    <div class=\"glass rounded-2xl p-4\">\n      <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">检测中 / 待测</div>\n      <div id=\"kpi-pending\" class=\"kpi-value text-3xl font-black text-amber-300 mt-1\">--</div>\n      <div class=\"text-[11px] text-slate-500 mt-1\">不计入可用</div>\n    </div>\n    <div class=\"glass rounded-2xl p-4\">\n      <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">失败 / 隧道冷却</div>\n      <div id=\"kpi-dead\" class=\"kpi-value text-3xl font-black text-rose-400 mt-1\">--</div>\n      <div class=\"text-[11px] text-slate-500 mt-1\">TCP 失败 + OpenVPN 失败</div>\n    </div>\n    <div class=\"glass rounded-2xl p-4\">\n      <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">覆盖国家</div>\n      <div class=\"flex items-baseline gap-1.5 mt-1\">\n        <span id=\"kpi-countries\" class=\"kpi-value text-3xl font-black text-sky-300\">--</span>\n        <span id=\"kpi-countries-sub\" class=\"text-xs text-slate-500\">/ --</span>\n      </div>\n      <div class=\"text-[11px] text-slate-500 mt-1\">有可用节点的国家</div>\n    </div>\n    <div class=\"glass rounded-2xl p-4\">\n      <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">整体可用率</div>\n      <div id=\"kpi-rate\" class=\"kpi-value text-3xl font-black text-violet-300 mt-1\">--</div>\n      <div class=\"mt-2 h-1.5 rounded-full bg-slate-700/50 overflow-hidden\">\n        <div id=\"kpi-rate-bar\" class=\"h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all\" style=\"width:0%\"></div>\n      </div>\n    </div>\n    <div class=\"glass rounded-2xl p-4 flex flex-col justify-between\">\n      <div class=\"flex items-start justify-between gap-2\">\n        <div class=\"text-[10px] tracking-widest uppercase text-slate-500\">强制检测</div>\n        <span id=\"verify-state\" class=\"text-[10px] px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-300\">待命</span>\n      </div>\n      <button id=\"verify-btn\" onclick=\"forceVerify('')\" class=\"mt-2 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-bold py-2.5 transition shadow-lg shadow-cyan-900/30\">全量重新检测</button>\n      <div id=\"verify-sub\" class=\"text-[10px] text-slate-500 mt-1.5\">上次检测：--</div>\n    </div>\n  </div>\n\n  <!-- ===================== 主区域 ===================== -->\n  <div class=\"grid grid-cols-1 xl:grid-cols-12 gap-5 mb-5\">\n\n    <!-- 地区可用性 -->\n    <section class=\"xl:col-span-5 glass rounded-2xl p-5 flex flex-col max-h-[620px]\">\n      <div class=\"flex items-start justify-between gap-3\">\n        <div>\n          <p class=\"text-[11px] tracking-widest uppercase text-slate-500\">Regional Availability</p>\n          <h2 class=\"text-xl font-bold text-slate-100 mt-1\">地区可用性</h2>\n        </div>\n        <span class=\"px-2 py-1 rounded-full text-[10px] bg-emerald-400/10 text-emerald-300 border border-emerald-400/20 flex items-center gap-1.5\">\n          <span class=\"w-1.5 h-1.5 rounded-full bg-emerald-400\"></span>强制探测\n        </span>\n      </div>\n      <p class=\"text-xs text-slate-500 mt-1.5\">按国家聚合全部已上报节点：只有通过 agent 强制探测的节点才计入「可用」，点击任意地区查看节点明细。</p>\n      <div id=\"probe-warning\" class=\"hidden mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-200\">\n        ⚠ 检测到 agent 的 TCP 探测疑似被本机代理/透明转发拦截，可用性数据可能偏高，请检查 VPS 的透明代理配置。\n      </div>\n\n      <div class=\"flex gap-2 mt-3\">\n        <input id=\"region-filter\" oninput=\"renderRegions()\" type=\"search\" placeholder=\"搜索国家代码 / 名称\"\n               class=\"flex-1 min-w-0 bg-slate-900/70 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50\">\n        <select id=\"region-sort\" onchange=\"renderRegions()\" class=\"bg-slate-900/70 border border-white/10 rounded-lg px-2 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-400/50\">\n          <option value=\"available\">按可用数</option>\n          <option value=\"total\">按总数</option>\n          <option value=\"latency\">按延迟</option>\n          <option value=\"code\">按代码</option>\n        </select>\n      </div>\n\n      <div class=\"mt-3 relative\">\n        <div id=\"region-list\" class=\"max-h-[430px] overflow-y-auto custom-scrollbar pr-1 space-y-1\">\n          <div class=\"text-slate-500 text-xs py-6 text-center\">正在汇总节点可用性…</div>\n        </div>\n        <div class=\"pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#0b1120] to-transparent\"></div>\n      </div>\n\n      <div class=\"mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500\">\n        <span id=\"region-summary\">--</span>\n        <span class=\"mono\" id=\"updated-at\">--</span>\n      </div>\n    </section>\n\n    <!-- 策略控制 -->\n    <section class=\"xl:col-span-7 glass rounded-2xl p-5\">\n      <div class=\"flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4\">\n        <div>\n          <p class=\"text-[11px] tracking-widest uppercase text-slate-500\">Policy Console</p>\n          <h2 class=\"text-xl font-bold text-slate-100 mt-1\">连接策略控制</h2>\n          <p class=\"text-xs text-slate-500 mt-1\">端口、模式和节点策略保存后将同步到所有已纳管 VPS。</p>\n        </div>\n        <button onclick=\"saveConfig()\" class=\"bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-cyan-900/30 transition transform hover:-translate-y-0.5\">保存并全局下发</button>\n      </div>\n      <div id=\"config-form\" class=\"flex flex-wrap gap-3\">\n        <span class=\"text-gray-500 text-sm\">加载中…</span>\n      </div>\n      <div class=\"mt-4 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] px-3 py-2.5 text-[11px] text-cyan-200/80\">\n        调度顺序：隧道已验证 &gt; 探测可用 &gt; 未探测（不参与展示统计）。连续 3 次探测失败的节点会被标记下线并从候选里剔除；\n        agent 本地 1 秒级看门狗发现主隧道不通会立即切备用，不依赖面板心跳。\n      </div>\n      <div class=\"mt-4\">\n        <div class=\"flex items-center justify-between mb-2\">\n          <span class=\"text-[11px] text-slate-500\">可用地区速览 · 点击填入当前区域</span>\n          <span id=\"quick-count\" class=\"text-[10px] text-slate-600\"></span>\n        </div>\n        <div id=\"quick-countries\" class=\"flex flex-wrap gap-2\">\n          <span class=\"text-[11px] text-slate-600\">等待节点上报…</span>\n        </div>\n        <div class=\"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-slate-500\">\n          <span class=\"flex items-center gap-1.5\"><span class=\"w-2 h-2 rounded-full bg-emerald-400\"></span>有速度 · 可进入地区列表</span>\n          <span class=\"flex items-center gap-1.5\"><span class=\"w-2 h-2 rounded-full bg-sky-400\"></span>TCP 可达 · 等待隧道验证</span>\n          <span class=\"flex items-center gap-1.5\"><span class=\"w-2 h-2 rounded-full bg-rose-400\"></span>隧道失败 · 冷却中</span>\n          <span class=\"flex items-center gap-1.5\"><span class=\"w-2 h-2 rounded-full bg-slate-500\"></span>TCP 失败 / 待测</span>\n        </div>\n      </div>\n    </section>\n  </div>\n\n  <!-- ===================== VPS 表 ===================== -->\n  <section class=\"glass rounded-2xl overflow-hidden mb-5\">\n    <table class=\"w-full text-left border-collapse\">\n      <thead>\n        <tr class=\"bg-white/[0.04] text-slate-400 border-b border-white/10\">\n          <th class=\"py-3 px-4 font-semibold text-xs w-14\">VPS 主机 IP</th>\n          <th class=\"py-3 px-4 font-semibold text-xs\">已就绪特优代理（国家 · 节点 IP · 端口）</th>\n          <th class=\"py-3 px-4 font-semibold text-xs w-36\">节点池</th>\n          <th class=\"py-3 px-4 font-semibold text-xs w-28\">最近心跳</th>\n          <th class=\"py-3 px-4 font-semibold text-xs text-right w-28\">在线状态</th>\n        </tr>\n      </thead>\n      <tbody id=\"nodes-table\" class=\"divide-y divide-white/5\">\n        <tr><td colspan=\"5\" class=\"py-8 text-center text-gray-500\">正在与调度中心数据库通信…</td></tr>\n      </tbody>\n    </table>\n  </section>\n\n  <!-- ===================== 全局黑名单 ===================== -->\n  <section class=\"glass rounded-2xl overflow-hidden mb-5\">\n    <div class=\"px-4 py-3 border-b border-white/10 flex flex-wrap items-center gap-3\">\n      <div>\n        <p class=\"text-[11px] tracking-widest uppercase text-slate-500\">Global Blacklist</p>\n        <h2 class=\"text-lg font-bold text-slate-100 mt-0.5\">全局黑名单</h2>\n      </div>\n      <div class=\"flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 ml-auto\">\n        <span>测速\n          <select id=\"bl-speed-size\" class=\"bg-slate-900/70 border border-white/10 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 focus:outline-none focus:border-cyan-400/50\">\n            <option value=\"1\">1 MB</option>\n            <option value=\"5\">5 MB</option>\n            <option value=\"10\" selected>10 MB</option>\n            <option value=\"25\">25 MB</option>\n            <option value=\"50\">50 MB</option>\n            <option value=\"100\">100 MB</option>\n          </select>\n        </span>\n        <span>并发\n          <input id=\"bl-speed-concurrency\" type=\"number\" min=\"1\" max=\"8\" value=\"1\" class=\"w-14 bg-slate-900/70 border border-white/10 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 text-center focus:outline-none focus:border-cyan-400/50\">\n        </span>\n        <button onclick=\"blacklistBatchSpeedTest()\" class=\"text-xs font-bold px-3 py-2 rounded-lg bg-violet-500/15 text-violet-300 border border-violet-400/25 hover:bg-violet-500/25 transition\">批量测速</button>\n        <button onclick=\"blacklistReleaseAll()\" class=\"text-xs font-bold px-3 py-2 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 hover:bg-emerald-500/25 transition\">全部解除</button>\n      </div>\n    </div>\n    <div class=\"max-h-[320px] overflow-y-auto custom-scrollbar\">\n      <table class=\"w-full text-left border-collapse\">\n        <thead class=\"sticky top-0 bg-[#0b1120] text-slate-400\">\n          <tr class=\"border-b border-white/10\">\n            <th class=\"py-2.5 px-4 font-semibold text-xs\">节点 IP</th>\n            <th class=\"py-2.5 px-3 font-semibold text-xs\">国家</th>\n            <th class=\"py-2.5 px-3 font-semibold text-xs\">测速结果</th>\n            <th class=\"py-2.5 px-3 font-semibold text-xs\">拉黑原因</th>\n            <th class=\"py-2.5 px-3 font-semibold text-xs\">拉黑时间</th>\n            <th class=\"py-2.5 px-3 font-semibold text-xs text-right\">操作</th>\n          </tr>\n        </thead>\n        <tbody id=\"blacklist-table\" class=\"divide-y divide-white/5\">\n          <tr><td colspan=\"6\" class=\"py-8 text-center text-slate-500\">加载中…</td></tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n\n  <!-- ===================== 日志 ===================== -->\n  <section class=\"bg-[#050a12] border border-white/10 rounded-2xl shadow-2xl flex flex-col h-64 overflow-hidden\">\n    <div class=\"bg-white/[0.04] border-b border-white/10 px-4 py-3 flex items-center justify-between\">\n      <div class=\"flex items-center gap-2\">\n        <span class=\"w-3 h-3 rounded-full bg-red-500\"></span>\n        <span class=\"w-3 h-3 rounded-full bg-yellow-500\"></span>\n        <span class=\"w-3 h-3 rounded-full bg-green-500\"></span>\n        <span class=\"text-xs text-slate-400 ml-2 mono\">IP 变更日志 · 最近 15 条（面板关闭即停止采集）</span>\n      </div>\n      <div class=\"text-[10px] text-green-400 mono animate-pulse\">● 实时直播</div>\n    </div>\n    <pre id=\"remote-log\" class=\"p-4 overflow-y-auto flex-grow bg-black/40 text-[11px] leading-relaxed text-green-300 whitespace-pre-wrap custom-scrollbar mono\">等待 VPS 上报 IP 变更日志…</pre>\n  </section>\n</div>\n\n<!-- ===================== 地区节点弹窗 ===================== -->\n<div id=\"modal\" class=\"fixed inset-0 z-50 hidden\">\n  <div class=\"absolute inset-0 bg-black/70 backdrop-blur-sm\" onclick=\"closeModal()\"></div>\n  <div class=\"relative max-w-4xl mx-auto mt-[6vh] px-4\">\n    <div class=\"glass rounded-2xl overflow-hidden\">\n      <div class=\"px-5 py-4 border-b border-white/10 flex items-start justify-between gap-4\">\n        <div>\n          <div class=\"flex items-center gap-2.5\">\n            <span id=\"modal-flag\" class=\"w-10 h-10 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center text-sm font-bold text-cyan-300\">--</span>\n            <h3 id=\"modal-title\" class=\"text-lg font-bold text-slate-100\">--</h3>\n          </div>\n          <p id=\"modal-sub\" class=\"text-xs text-slate-500 mt-1\">--</p>\n        </div>\n        <button onclick=\"closeModal()\" class=\"text-slate-500 hover:text-slate-200 text-2xl leading-none px-1\">&times;</button>\n      </div>\n      <div class=\"px-5 py-3 flex flex-wrap items-center gap-2 border-b border-white/10\">\n        <button id=\"modal-set-slot\" onclick=\"setSlotCountry()\" class=\"text-xs font-bold px-3 py-2 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/25 transition\">设为调度区域</button>\n        <button id=\"modal-reverify\" onclick=\"forceVerify(ui.currentCountry)\" class=\"text-xs font-bold px-3 py-2 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-400/25 hover:bg-amber-500/25 transition\">重新检测该地区</button>\n        <span class=\"flex items-center gap-1.5 text-[11px] text-slate-400 ml-2\">测速\n          <select id=\"speed-size\" class=\"bg-slate-900/70 border border-white/10 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 focus:outline-none focus:border-cyan-400/50\">\n            <option value=\"1\">1 MB</option>\n            <option value=\"5\">5 MB</option>\n            <option value=\"10\" selected>10 MB</option>\n            <option value=\"25\">25 MB</option>\n            <option value=\"50\">50 MB</option>\n            <option value=\"100\">100 MB</option>\n          </select>\n          <span class=\"text-slate-500\">并发</span>\n          <input id=\"speed-concurrency\" type=\"number\" min=\"1\" max=\"8\" value=\"1\" title=\"同时测速的节点数：1=依次顺序，2=两个同时\" class=\"w-14 bg-slate-900/70 border border-white/10 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 text-center focus:outline-none focus:border-cyan-400/50\">\n          <button id=\"speed-batch-btn\" onclick=\"batchSpeedTest()\" class=\"text-xs font-bold px-3 py-2 rounded-lg bg-violet-500/15 text-violet-300 border border-violet-400/25 hover:bg-violet-500/25 transition\">批量测速</button>\n        </span>\n        <span id=\"modal-counts\" class=\"text-[11px] text-slate-500 self-center ml-auto\">--</span>\n      </div>\n      <div class=\"max-h-[58vh] overflow-y-auto custom-scrollbar\">\n        <table class=\"w-full text-left text-xs\">\n          <thead class=\"sticky top-0 bg-[#0b1120] text-slate-400\">\n            <tr>\n              <th class=\"py-2.5 px-4 font-semibold\">节点 IP</th>\n              <th class=\"py-2.5 px-3 font-semibold\">状态</th>\n              <th class=\"py-2.5 px-3 font-semibold\">延迟</th>\n              <th class=\"py-2.5 px-3 font-semibold\">端口 / 协议</th>\n              <th class=\"py-2.5 px-3 font-semibold\">隧道</th>\n              <th class=\"py-2.5 px-3 font-semibold\">测速</th>\n              <th class=\"py-2.5 px-3 font-semibold\">最近检测</th>\n              <th class=\"py-2.5 px-3 font-semibold text-right\">操作</th>\n            </tr>\n          </thead>\n          <tbody id=\"modal-nodes\" class=\"divide-y divide-white/5\">\n            <tr><td colspan=\"8\" class=\"py-8 text-center text-slate-500\">加载中…</td></tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>\n\n<div id=\"toast-box\" class=\"fixed bottom-5 right-5 z-[60] space-y-2\"></div>\n\n<script>\n/* =========================================================================\n   面板逻辑\n   ========================================================================= */\nconst COUNTRY_NAMES = {\n  AE: \"阿联酋\", AR: \"阿根廷\", AT: \"奥地利\", AU: \"澳大利亚\", BD: \"孟加拉\", BE: \"比利时\",\n  BG: \"保加利亚\", BH: \"巴林\", BR: \"巴西\", CA: \"加拿大\", CH: \"瑞士\", CL: \"智利\", CN: \"中国\",\n  CO: \"哥伦比亚\", CR: \"哥斯达黎加\", CY: \"塞浦路斯\", CZ: \"捷克\", DE: \"德国\", DK: \"丹麦\",\n  EE: \"爱沙尼亚\", EG: \"埃及\", ES: \"西班牙\", FI: \"芬兰\", FR: \"法国\", GB: \"英国\", GR: \"希腊\",\n  HK: \"香港\", HR: \"克罗地亚\", HU: \"匈牙利\", ID: \"印尼\", IE: \"爱尔兰\", IL: \"以色列\", IN: \"印度\",\n  IQ: \"伊拉克\", IR: \"伊朗\", IS: \"冰岛\", IT: \"意大利\", JM: \"牙买加\", JO: \"约旦\", JP: \"日本\",\n  KE: \"肯尼亚\", KH: \"柬埔寨\", KR: \"韩国\", KW: \"科威特\", KZ: \"哈萨克斯坦\", LA: \"老挝\",\n  LB: \"黎巴嫩\", LK: \"斯里兰卡\", LT: \"立陶宛\", LU: \"卢森堡\", LV: \"拉脱维亚\", MA: \"摩洛哥\",\n  MD: \"摩尔多瓦\", MM: \"缅甸\", MN: \"蒙古\", MO: \"澳门\", MX: \"墨西哥\", MY: \"马来西亚\", NG: \"尼日利亚\",\n  NL: \"荷兰\", NO: \"挪威\", NP: \"尼泊尔\", NZ: \"新西兰\", OM: \"阿曼\", PA: \"巴拿马\", PE: \"秘鲁\",\n  PH: \"菲律宾\", PK: \"巴基斯坦\", PL: \"波兰\", PT: \"葡萄牙\", QA: \"卡塔尔\", RO: \"罗马尼亚\",\n  RS: \"塞尔维亚\", RU: \"俄罗斯\", SA: \"沙特\", SE: \"瑞典\", SG: \"新加坡\", SI: \"斯洛文尼亚\",\n  SK: \"斯洛伐克\", TH: \"泰国\", TR: \"土耳其\", TW: \"台湾\", UA: \"乌克兰\", US: \"美国\", UY: \"乌拉圭\",\n  UZ: \"乌兹别克斯坦\", VE: \"委内瑞拉\", VN: \"越南\", ZA: \"南非\",\n};\n\nconst ui = {\n  stats: null,\n  servers: [],\n  availableNodes: [],\n  regions: [],\n  selectedCountry: \"\",\n  currentCountry: \"\",\n  pollSeconds: 10,\n  timer: null,\n  config: null,\n  configLoaded: false,\n  etag: \"\",\n  scripts: null,\n  modalNodes: [],\n  speedTests: {},\n  speedTimer: null,\n  blacklist: [],\n  blacklistTimer: null,\n};\n\nconst $ = (id) => document.getElementById(id);\n\nfunction esc(value) {\n  return String(value == null ? \"\" : value)\n    .replaceAll(\"&\", \"&amp;\").replaceAll(\"<\", \"&lt;\").replaceAll(\">\", \"&gt;\")\n    .replaceAll('\"', \"&quot;\").replaceAll(\"'\", \"&#39;\");\n}\n\nfunction countryName(code) {\n  return COUNTRY_NAMES[String(code || \"\").toUpperCase()] || \"\";\n}\n\nfunction countryLabel(code) {\n  const name = countryName(code);\n  return name ? `${code} · ${name}` : code;\n}\n\nfunction relTime(ts) {\n  let value = Number(ts) || 0;\n  if (value > 0 && value < 1e12) value *= 1000; // 兼容旧版秒级时间戳\n  if (!value) return \"--\";\n  const diff = Math.max(0, Date.now() - value);\n  if (diff < 60_000) return `${Math.floor(diff / 1000)} 秒前`;\n  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;\n  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`;\n  return `${Math.floor(diff / 86_400_000)} 天前`;\n}\n\nfunction toast(message, type) {\n  const box = $(\"toast-box\");\n  if (!box) return;\n  const colors = {\n    ok: \"border-emerald-400/30 bg-emerald-500/10 text-emerald-200\",\n    warn: \"border-amber-400/30 bg-amber-500/10 text-amber-200\",\n    err: \"border-rose-400/30 bg-rose-500/10 text-rose-200\",\n    info: \"border-cyan-400/30 bg-cyan-500/10 text-cyan-200\",\n  };\n  const node = document.createElement(\"div\");\n  node.className = `toast glass rounded-xl px-4 py-2.5 text-xs border ${colors[type] || colors.info}`;\n  node.textContent = message;\n  box.appendChild(node);\n  setTimeout(() => node.remove(), 4200);\n}\n\nasync function api(path, options) {\n  const response = await fetch(path, options);\n  if (response.status === 401) throw new Error(\"鉴权失败，请重新输入面板凭证\");\n  if (!response.ok) {\n    let detail = \"\";\n    try { detail = (await response.json()).error || \"\"; } catch (e) { /* ignore */ }\n    throw new Error(detail || `请求失败 HTTP ${response.status}`);\n  }\n  return response.json();\n}\n\n/* ------------------------------------------------------------------ 地区面板 */\nfunction sortedRegions() {\n  const keyword = ($(\"region-filter\")?.value || \"\").trim().toLowerCase();\n  const sort = $(\"region-sort\")?.value || \"available\";\n  let list = [...ui.regions];\n\n  if (keyword) {\n    list = list.filter((region) =>\n      region.country.toLowerCase().includes(keyword) ||\n      countryName(region.country).includes(keyword),\n    );\n  }\n\n  const latency = (region) => (region.avg_ms > 0 ? region.avg_ms : 1e9);\n  if (sort === \"total\") list.sort((a, b) => b.total - a.total || b.available - a.available);\n  else if (sort === \"latency\") list.sort((a, b) => latency(a) - latency(b) || b.available - a.available);\n  else if (sort === \"code\") list.sort((a, b) => a.country.localeCompare(b.country));\n  else list.sort((a, b) => b.available - a.available || b.total - a.total || a.country.localeCompare(b.country));\n\n  return list;\n}\n\nfunction regionRow(region) {\n  const total = Math.max(1, region.total);\n  const okWidth = (region.available / total) * 100;\n  const warnWidth = (region.pending / total) * 100;\n  const badWidth = (region.dead / total) * 100;\n  const tunnelFailed = Number(region.openvpn_failed) || 0;\n  const failedWidth = (tunnelFailed / total) * 100;\n  const active = ui.selectedCountry === region.country ? \"active\" : \"\";\n  const latency = region.avg_ms > 0 ? `${region.avg_ms}ms` : \"--\";\n  const tunnelBadge = region.tunnel > 0\n    ? `<span class=\"text-[10px] text-sky-300/90\">隧道 ${region.tunnel}</span>` : \"\";\n\n  return `\n    <button class=\"region-item ${active} px-3 py-2.5 text-left\" onclick=\"openCountry('${region.country}')\">\n      <span class=\"flex items-start gap-2.5\">\n        <span class=\"mt-0.5 w-9 h-9 shrink-0 rounded-lg bg-slate-800/80 border border-white/10 flex items-center justify-center text-[11px] font-bold tracking-wide text-cyan-300\">${esc(region.country)}</span>\n        <span class=\"flex-1 min-w-0\">\n          <span class=\"flex items-baseline justify-between gap-2\">\n            <span class=\"text-sm font-semibold text-slate-200\">${esc(countryName(region.country) || region.country)}\n              <span class=\"text-[10px] text-slate-500 font-normal ml-1\">${esc(region.country)}</span>\n            </span>\n            <span class=\"mono text-[11px] text-slate-400\"><b class=\"text-emerald-300 text-sm\">${region.available}</b>/${region.total}</span>\n          </span>\n          <span class=\"bar mt-1.5\">\n            <span class=\"ok\" style=\"width:${okWidth}%\"></span>\n            <span class=\"warn\" style=\"width:${warnWidth}%\"></span>\n            <span class=\"bad\" style=\"width:${badWidth}%\"></span>\n            <span class=\"bad\" style=\"width:${failedWidth}%\"></span>\n          </span>\n          <span class=\"mt-1 flex items-center gap-2 text-[10px] text-slate-500\">\n            <span>已验证 <b class=\"text-emerald-300/90 font-semibold\">${region.available}</b></span>\n            <span>待测 ${region.pending}</span>\n            <span>失败 ${region.dead}</span>\n            <span class=\"text-rose-300\">隧道失败 ${region.openvpn_failed}</span>\n            ${tunnelBadge}\n            <span class=\"ml-auto mono\">${latency}</span>\n          </span>\n        </span>\n      </span>\n    </button>`;\n}\n\nfunction renderRegions() {\n  const list = $(\"region-list\");\n  if (!list) return;\n  const regions = sortedRegions();\n\n  if (!regions.length) {\n    list.innerHTML = `<div class=\"text-slate-500 text-xs py-8 text-center\">${ui.regions.length ? \"没有匹配的国家\" : \"暂无节点上报，等待 VPS 心跳…\"}</div>`;\n  } else {\n    list.innerHTML = regions.map(regionRow).join(\"\");\n  }\n\n  const totals = ui.stats?.totals || {};\n  $(\"region-summary\").textContent = `${totals.available || 0} 可用 / ${totals.nodes || 0} 节点 / ${ui.regions.length} 个国家`;\n  $(\"updated-at\").textContent = ui.stats ? `更新 ${relTime(ui.stats.updated_at)}` : \"--\";\n}\n\nfunction renderKpis() {\n  const totals = ui.stats?.totals || {};\n  const verify = ui.stats?.verify || {};\n  const rate = totals.nodes ? Math.round((totals.available / totals.nodes) * 1000) / 10 : 0;\n\n  $(\"kpi-available\").textContent = totals.available ?? \"--\";\n  $(\"kpi-pending\").textContent = totals.pending ?? \"--\";\n  $(\"kpi-dead\").textContent = (Number(totals.dead) || 0) + (Number(totals.openvpn_failed) || 0);\n  $(\"kpi-countries\").textContent = totals.available_countries ?? \"--\";\n  $(\"kpi-countries-sub\").textContent = `/ ${totals.countries || 0} 个上报`;\n  $(\"kpi-rate\").textContent = totals.nodes ? `${rate}%` : \"--\";\n  $(\"kpi-rate-bar\").style.width = `${Math.min(100, rate)}%`;\n\n  const badge = $(\"verify-state\");\n  if (verify.running) {\n    badge.className = \"text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/20\";\n    badge.textContent = \"检测中\";\n    $(\"verify-sub\").textContent = `进度 ${verify.checked || 0}/${verify.total || 0} · 通过 ${verify.pass || 0}`;\n  } else {\n    badge.className = \"text-[10px] px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-300\";\n    badge.textContent = \"待命\";\n    $(\"verify-sub\").textContent = `上次检测：${relTime(verify.last_full_at || verify.last_at)}`;\n  }\n\n  renderQuickCountries();\n\n  const warning = $(\"probe-warning\");\n  if (warning) warning.classList.toggle(\"hidden\", !(ui.stats && ui.stats.probe_warning));\n}\n\nfunction renderQuickCountries() {\n  const box = $(\"quick-countries\");\n  if (!box) return;\n  const list = ui.regions.filter((region) => region.available > 0).slice(0, 16);\n  if (!list.length) {\n    box.innerHTML = '<span class=\"text-[11px] text-slate-600\">暂无可用地区</span>';\n    $(\"quick-count\").textContent = \"\";\n    return;\n  }\n  box.innerHTML = list.map((region) => `\n    <button onclick=\"quickPick('${region.country}')\" class=\"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-white/10 hover:border-cyan-400/40 hover:bg-slate-700/60 transition text-[11px] text-slate-300\">\n      <span class=\"font-bold text-cyan-300\">${esc(region.country)}</span>\n      <span class=\"text-emerald-300\">${region.available}</span>\n      <span class=\"text-slate-500\">/${region.total}</span>\n    </button>`).join(\"\");\n  $(\"quick-count\").textContent = `${list.length} 个地区有可用节点`;\n}\n\nfunction quickPick(code) {\n  const input = $(\"slot-cfg-0\");\n  if (!input) return;\n  input.value = code;\n  toast(`已填入区域 ${countryLabel(code)}，保存后下发`, \"info\");\n}\n\nasync function loadStats() {\n  try {\n    const stats = await api(\"api/stats\");\n    ui.stats = stats;\n    ui.regions = Array.isArray(stats.regions) ? stats.regions : [];\n    renderKpis();\n    renderRegions();\n  } catch (err) {\n    console.warn(\"stats\", err);\n  }\n}\n\n/* ------------------------------------------------------------------ 弹窗 */\nfunction closeModal() {\n  if (ui.speedTimer) { clearInterval(ui.speedTimer); ui.speedTimer = null; }\n  $(\"modal\").classList.add(\"hidden\");\n  ui.currentCountry = \"\";\n  ui.selectedCountry = \"\";\n  renderRegions();\n}\n\nfunction speedCell(node) {\n  // 优先显示节点自带的 onboarding 测速结果（进入地区列表前必测过 1MB）\n  if (node && node.speed_ok && Number(node.speed_mbps) > 0) {\n    const mbps = Number(node.speed_mbps || 0);\n    const secs = Number(node.speed_elapsed_ms || 0) / 1000;\n    return `<span class=\"text-emerald-300 font-bold\">${mbps.toFixed(1)} Mbps</span> <span class=\"text-slate-500\">${secs.toFixed(1)}s</span>`;\n  }\n  const task = ui.speedTests[node.ip];\n  if (!task) return '<span class=\"text-slate-600\">--</span>';\n  if (task.status === \"pending\") return '<span class=\"text-slate-400\">排队中…</span>';\n  if (task.status === \"assigned\" || task.status === \"running\") {\n    return '<span class=\"text-amber-300\">测速中…</span>';\n  }\n  if (task.status === \"done\") {\n    const mbps = Number(task.mbps || 0);\n    const secs = Number(task.elapsed_ms || 0) / 1000;\n    return `<span class=\"text-emerald-300 font-bold\">${mbps.toFixed(1)} Mbps</span> <span class=\"text-slate-500\">${secs.toFixed(1)}s</span>`;\n  }\n  const msg = task.error ? String(task.error).slice(0, 40) : (task.status === \"expired\" ? \"超时\" : \"失败\");\n  return `<span class=\"text-rose-300\">失败</span> <span class=\"text-slate-500\" title=\"${esc(task.error || \"\")}\">${esc(msg)}</span>`;\n}\n\nfunction renderModalNodes() {\n  const tbody = $(\"modal-nodes\");\n  if (!tbody) return;\n  const nodes = ui.modalNodes || [];\n  if (!nodes.length) {\n    tbody.innerHTML = `<tr><td colspan=\"8\" class=\"py-8 text-center text-slate-500\">该地区暂无节点上报</td></tr>`;\n    return;\n  }\n  tbody.innerHTML = nodes.map((node) => {\n    const badge = node.state === \"available\"\n      ? `<span class=\"text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/20\">隧道已验证</span>`\n      : node.state === \"openvpn_failed\"\n        ? `<span class=\"text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/20\" title=\"${esc(node.openvpn_error || \"\")}\">隧道失败/冷却</span>`\n        : node.state === \"dead\"\n          ? `<span class=\"text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/20\">TCP 失败</span>`\n          : node.probe_ok\n            ? `<span class=\"text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/20\">TCP 可达</span>`\n            : `<span class=\"text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/20\">待测</span>`;\n    const latency = node.probe_ok ? node.probe_ms || 0 : 0;\n    const task = ui.speedTests[node.ip];\n    const testing = Boolean(task && (task.status === \"pending\" || task.status === \"assigned\" || task.status === \"running\"));\n    const server = node.server || \"\";\n    return `<tr class=\"hover:bg-white/[0.03]\">\n      <td class=\"py-2.5 px-4 mono text-slate-200\">${esc(node.ip)}</td>\n      <td class=\"py-2.5 px-3\">${badge}</td>\n      <td class=\"py-2.5 px-3 mono ${latency ? \"text-cyan-300\" : \"text-slate-600\"}\">${latency ? latency + \"ms\" : \"--\"}</td>\n      <td class=\"py-2.5 px-3 mono text-slate-400\">${node.port || \"--\"} / ${esc(node.proto || \"--\")}</td>\n      <td class=\"py-2.5 px-3\">${node.tunnel_ok ? '<span class=\"text-sky-300\">已验证</span>' : '<span class=\"text-slate-600\">--</span>'}</td>\n      <td class=\"py-2.5 px-3\">${speedCell(node)}</td>\n      <td class=\"py-2.5 px-3 text-slate-500\">${relTime(node.probe_at)}</td>\n      <td class=\"py-2.5 px-3 text-right\">\n        <div class=\"flex items-center justify-end gap-1.5\">\n          <button onclick=\"speedTestNode('${esc(server)}','${esc(node.ip)}','${esc(node.country || ui.currentCountry)}', this)\" ${testing ? \"disabled\" : \"\"} class=\"text-[11px] font-bold px-2.5 py-1 rounded-lg border ${testing ? \"border-white/10 text-slate-600 cursor-not-allowed\" : \"border-violet-400/25 bg-violet-500/15 text-violet-300 hover:bg-violet-500/25\"} transition\">${testing ? \"测速中\" : \"测速\"}</button>\n          <button onclick=\"blacklistNode('${esc(server)}','${esc(node.ip)}','${esc(node.country || ui.currentCountry)}')\" class=\"text-[11px] font-bold px-2.5 py-1 rounded-lg border border-rose-400/25 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 transition\">拉黑</button>\n        </div>\n      </td>\n    </tr>`;\n  }).join(\"\");\n}\n\nasync function loadSpeedTests(country) {\n  if (!country || country !== ui.currentCountry) return;\n  try {\n    const data = await api(`api/speed-tests?country=${encodeURIComponent(country)}`);\n    const map = {};\n    for (const task of (data.tasks || [])) {\n      if (task && task.node_ip) map[task.node_ip] = task;\n    }\n    ui.speedTests = map;\n    renderModalNodes();\n  } catch (err) {\n    console.warn(\"speed-tests\", err);\n  }\n}\n\nfunction speedTestNode(serverIp, nodeIp, country, button) {\n  const sizeMb = Number($(\"speed-size\")?.value) || 10;\n  if (button) { button.disabled = true; button.textContent = \"提交中\"; }\n  api(\"api/speed-tests\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ server_ip: serverIp, node_ip: nodeIp, country: country || ui.currentCountry, size_mb: sizeMb, concurrency: 1 }),\n  }).then(() => {\n    toast(`已创建测速任务：${nodeIp}（${sizeMb} MB）`, \"ok\");\n    loadSpeedTests(ui.currentCountry);\n  }).catch((err) => {\n    toast(err.message, \"err\");\n    if (button) { button.disabled = false; button.textContent = \"测速\"; }\n  });\n}\n\nasync function batchSpeedTest() {\n  const nodes = ui.modalNodes || [];\n  if (!nodes.length) { toast(\"当前列表没有节点\", \"warn\"); return; }\n  const sizeMb = Number($(\"speed-size\")?.value) || 10;\n  const concurrency = Math.max(1, Math.min(8, Number($(\"speed-concurrency\")?.value) || 1));\n  const totalMb = nodes.length * sizeMb;\n  if (!confirm(`确认对当前 ${nodes.length} 个节点测速？\\n每个 ${sizeMb} MB，预计总流量约 ${totalMb} MB，并发 ${concurrency}`)) return;\n  const btn = $(\"speed-batch-btn\");\n  if (btn) { btn.disabled = true; btn.classList.add(\"opacity-60\"); }\n  try {\n    const res = await api(\"api/speed-tests\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        nodes: nodes.map((n) => ({ server_ip: n.server || \"\", node_ip: n.ip, country: n.country || ui.currentCountry })),\n        size_mb: sizeMb,\n        concurrency,\n      }),\n    });\n    toast(`已创建 ${res.created || 0} 个测速任务${res.skipped ? `，跳过 ${res.skipped} 个` : \"\"}`, \"ok\");\n    loadSpeedTests(ui.currentCountry);\n  } catch (err) {\n    toast(err.message, \"err\");\n  } finally {\n    if (btn) { btn.disabled = false; btn.classList.remove(\"opacity-60\"); }\n  }\n}\n\nasync function openCountry(code) {\n  ui.currentCountry = code;\n  ui.selectedCountry = code;\n  ui.modalNodes = [];\n  ui.speedTests = {};\n  renderRegions();\n\n  const region = ui.regions.find((item) => item.country === code);\n  $(\"modal-flag\").textContent = code;\n  $(\"modal-title\").textContent = countryLabel(code);\n  $(\"modal-sub\").textContent = region\n    ? `共 ${region.total} 个节点 · 可用 ${region.available} · 待测 ${region.pending} · 失败 ${region.dead}${region.avg_ms ? ` · 平均 ${region.avg_ms}ms` : \"\"}`\n    : \"该地区暂无节点数据\";\n  $(\"modal-counts\").textContent = region ? `最佳 ${region.best_ms || \"--\"}ms` : \"\";\n  $(\"modal-nodes\").innerHTML = `<tr><td colspan=\"8\" class=\"py-8 text-center text-slate-500\">加载中…</td></tr>`;\n  $(\"modal\").classList.remove(\"hidden\");\n\n  try {\n    const data = await api(`api/nodes?country=${encodeURIComponent(code)}&limit=300`);\n    const nodes = Array.isArray(data.candidates) ? data.candidates : [];\n    ui.modalNodes = nodes;\n    renderModalNodes();\n    loadSpeedTests(code);\n    if (ui.speedTimer) clearInterval(ui.speedTimer);\n    ui.speedTimer = setInterval(() => loadSpeedTests(code), 5000);\n  } catch (err) {\n    $(\"modal-nodes\").innerHTML = `<tr><td colspan=\"8\" class=\"py-8 text-center text-rose-400\">${esc(err.message)}</td></tr>`;\n  }\n}\n\n/* ------------------------------------------------------------------ 黑名单 */\nfunction blacklistSpeedCell(item) {\n  const task = item.speed;\n  if (!task) return '<span class=\"text-slate-600\">--</span>';\n  if (task.status === \"pending\" || task.status === \"assigned\" || task.status === \"running\") {\n    return '<span class=\"text-amber-300\">测速中…</span>';\n  }\n  if (task.status === \"done\") {\n    const mbps = Number(task.mbps || 0);\n    const secs = Number(task.elapsed_ms || 0) / 1000;\n    return `<span class=\"text-emerald-300 font-bold\">${mbps.toFixed(1)} Mbps</span> <span class=\"text-slate-500\">${secs.toFixed(1)}s</span>`;\n  }\n  const msg = task.error ? String(task.error).slice(0, 36) : \"失败\";\n  return `<span class=\"text-rose-300\">失败</span> <span class=\"text-slate-500\" title=\"${esc(task.error || \"\")}\">${esc(msg)}</span>`;\n}\n\nfunction renderBlacklist() {\n  const tbody = $(\"blacklist-table\");\n  if (!tbody) return;\n  const items = ui.blacklist || [];\n  if (!items.length) {\n    tbody.innerHTML = `<tr><td colspan=\"6\" class=\"py-8 text-center text-slate-500\">黑名单为空</td></tr>`;\n    return;\n  }\n  tbody.innerHTML = items.map((item) => {\n    const ip = esc(item.ip);\n    return `<tr class=\"hover:bg-white/[0.03]\">\n      <td class=\"py-2.5 px-4 mono text-slate-200\">${ip}</td>\n      <td class=\"py-2.5 px-3 text-slate-300\">${esc(countryLabel(item.country) || item.country)}</td>\n      <td class=\"py-2.5 px-3\">${blacklistSpeedCell(item)}</td>\n      <td class=\"py-2.5 px-3 text-slate-400\">${esc(item.reason || \"--\")}</td>\n      <td class=\"py-2.5 px-3 text-slate-500\">${relTime(item.created_at)}</td>\n      <td class=\"py-2.5 px-3 text-right\">\n        <div class=\"flex items-center justify-end gap-1.5\">\n          <button onclick=\"blacklistSpeedTest('${ip}')\" class=\"text-[11px] font-bold px-2.5 py-1 rounded-lg border border-violet-400/25 bg-violet-500/15 text-violet-300 hover:bg-violet-500/25 transition\">测速</button>\n          <button onclick=\"blacklistRelease('${ip}')\" class=\"text-[11px] font-bold px-2.5 py-1 rounded-lg border border-emerald-400/25 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition\">解除</button>\n        </div>\n      </td>\n    </tr>`;\n  }).join(\"\");\n}\n\nasync function loadBlacklist() {\n  try {\n    const data = await api(\"api/blacklist?limit=500\");\n    ui.blacklist = Array.isArray(data.items) ? data.items : [];\n    renderBlacklist();\n  } catch (err) {\n    console.warn(\"blacklist\", err);\n  }\n}\n\nasync function blacklistNode(serverIp, nodeIp, country) {\n  if (!confirm(`确认拉黑节点 ${nodeIp}？\\n该节点将立即从节点池剔除，且不再出现在地区列表。`)) return;\n  try {\n    const res = await api(\"api/blacklist\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ ips: [nodeIp], reason: `手动拉黑 ${country || \"\"}`.trim() }),\n    });\n    toast(`已拉黑 ${nodeIp}（新增 ${res.added || 0} 个）`, \"ok\");\n    await loadBlacklist();\n    loadOverview();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function blacklistRelease(ip) {\n  try {\n    const res = await api(\"api/blacklist/release\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ ips: [ip] }),\n    });\n    toast(res.removed ? `已解除黑名单 ${ip}` : `${ip} 不在黑名单中`, res.removed ? \"ok\" : \"warn\");\n    await loadBlacklist();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function blacklistReleaseAll() {\n  const items = ui.blacklist || [];\n  if (!items.length) { toast(\"黑名单为空\", \"warn\"); return; }\n  if (!confirm(`确认解除全部 ${items.length} 个黑名单节点？\\n它们会重新进入节点池并重新测速。`)) return;\n  try {\n    const res = await api(\"api/blacklist/release\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ ips: items.map((item) => item.ip) }),\n    });\n    toast(`已解除 ${res.removed || 0} 个节点`, \"ok\");\n    await loadBlacklist();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function blacklistSpeedTest(ip) {\n  const item = (ui.blacklist || []).find((row) => row.ip === ip);\n  if (!item) return;\n  const sizeMb = Number($(\"bl-speed-size\")?.value) || 10;\n  try {\n    const res = await api(\"api/speed-tests\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        server_ip: item.server_ip || \"\",\n        node_ip: ip,\n        country: item.country || \"??\",\n        size_mb: sizeMb,\n        concurrency: 1,\n      }),\n    });\n    toast(res.created ? `已创建测速任务：${ip}` : (res.message || \"任务已存在\"), res.created ? \"ok\" : \"warn\");\n    await loadBlacklist();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function blacklistBatchSpeedTest() {\n  const items = ui.blacklist || [];\n  if (!items.length) { toast(\"黑名单为空\", \"warn\"); return; }\n  const sizeMb = Number($(\"bl-speed-size\")?.value) || 10;\n  const concurrency = Math.max(1, Math.min(8, Number($(\"bl-speed-concurrency\")?.value) || 1));\n  const totalMb = items.length * sizeMb;\n  if (!confirm(`确认对黑名单中 ${items.length} 个节点测速？\\n每个 ${sizeMb} MB，预计总流量约 ${totalMb} MB，并发 ${concurrency}`)) return;\n  try {\n    const res = await api(\"api/speed-tests\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        nodes: items.map((item) => ({ server_ip: item.server_ip || \"\", node_ip: item.ip, country: item.country || \"??\" })),\n        size_mb: sizeMb,\n        concurrency,\n      }),\n    });\n    toast(`已创建 ${res.created || 0} 个测速任务${res.skipped ? `，跳过 ${res.skipped} 个` : \"\"}`, \"ok\");\n    await loadBlacklist();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nfunction setSlotCountry() {\n  const input = $(\"slot-cfg-0\");\n  if (!input || !ui.currentCountry) return;\n  input.value = ui.currentCountry;\n  toast(`已把调度区域设为 ${countryLabel(ui.currentCountry)}，记得保存下发`, \"ok\");\n  closeModal();\n}\n\n/* ------------------------------------------------------------------ 策略控制台 */\nfunction renderConfigForm(config) {\n  ui.config = config;\n  const map = config.slot_map || {};\n  const value = String(map[0] || \"JP\").toUpperCase();\n  const mode = config.mode === \"manual\" ? \"manual\" : \"auto\";\n  const port = Number(config.proxy_port) || 10001;\n\n  $(\"config-form\").innerHTML = `\n    <div class=\"flex flex-wrap items-end gap-4 bg-slate-900/60 border border-white/10 rounded-xl p-4 w-full\">\n      <div class=\"flex flex-col gap-2 w-44\">\n        <label class=\"text-[11px] text-slate-400\">连接模式</label>\n        <select id=\"control-mode\" onchange=\"toggleManualMode()\" class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-sm font-bold focus:outline-none focus:border-cyan-400/60\">\n          <option value=\"auto\" ${mode === \"auto\" ? \"selected\" : \"\"}>自动连接</option>\n          <option value=\"manual\" ${mode === \"manual\" ? \"selected\" : \"\"}>手动主节点</option>\n        </select>\n      </div>\n      <div class=\"flex flex-col gap-2 min-w-56 flex-1\">\n        <label class=\"text-[11px] text-slate-400\">手动主节点 IP（备用自动热备）</label>\n        <input type=\"text\" id=\"manual-node\" value=\"${esc(config.manual_node_ip || \"\")}\" placeholder=\"手动输入主节点 IP，例如 1.2.3.4\" maxlength=\"64\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-sm mono focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 w-36\">\n        <label class=\"text-[11px] text-slate-400\">代理监听端口</label>\n        <input type=\"number\" id=\"proxy-port\" value=\"${port}\" min=\"1\" max=\"65535\" step=\"1\" required\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold text-xl focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <label class=\"flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800/70 border border-white/10 cursor-pointer select-none\">\n        <input type=\"checkbox\" id=\"youtube-check\" ${config.youtube_check ? \"checked\" : \"\"} class=\"w-4 h-4 accent-cyan-400\">\n        <span><strong class=\"block text-sm text-slate-200\">YouTube 可用检测</strong><small class=\"text-[11px] text-slate-500\">默认关闭，减少连接耗时</small></span>\n      </label>\n      <label class=\"flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800/70 border border-white/10 cursor-pointer select-none\">\n        <input type=\"checkbox\" id=\"self-update-check\" ${config.self_update === false ? \"\" : \"checked\"} class=\"w-4 h-4 accent-cyan-400\">\n        <span><strong class=\"block text-sm text-slate-200\">Agent 自动更新</strong><small class=\"text-[11px] text-slate-500\">随心跳比对哈希，一致则零请求</small></span>\n      </label>\n      <div class=\"flex flex-col gap-2 w-36\">\n        <label class=\"text-[11px] text-slate-400\" title=\"心跳正常时配置随心跳下发；只有心跳失败才按这个间隔兜底拉取\">配置兜底（秒）</label>\n        <input type=\"number\" id=\"config-fetch-interval\" value=\"${config.config_fetch_interval ?? 15}\" min=\"5\" max=\"3600\" step=\"1\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 w-36\">\n        <label class=\"text-[11px] text-slate-400\">Agent 心跳（秒）</label>\n        <input type=\"number\" id=\"heartbeat-interval\" value=\"${config.heartbeat_interval ?? 30}\" min=\"10\" max=\"3600\" step=\"1\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 w-36\">\n        <label class=\"text-[11px] text-slate-400\" title=\"面板刷新间隔；标签页切到后台时会自动暂停轮询\">面板轮询（秒）</label>\n        <input type=\"number\" id=\"frontend-poll-interval\" value=\"${config.frontend_poll_interval ?? 10}\" min=\"5\" max=\"300\" step=\"1\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 w-36\">\n        <label class=\"text-[11px] text-slate-400\" title=\"agent 每隔多少秒把已探测节点重新检测一遍\">节点复检间隔（秒）</label>\n        <input type=\"number\" id=\"probe-interval\" value=\"${config.probe_interval ?? 300}\" min=\"30\" max=\"3600\" step=\"10\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 w-44 border-l border-white/10 pl-4\">\n        <div class=\"flex items-center justify-between\">\n          <label class=\"text-[11px] text-slate-400\">当前区域策略</label>\n          <button onclick=\"forceSwitchIP(0, ${port})\" title=\"强制切换：立即断开并刷新当前节点\" class=\"text-slate-500 hover:text-rose-400 transition\">\n            <svg class=\"w-4 h-4\" fill=\"currentColor\" viewBox=\"0 0 20 20\"><path fill-rule=\"evenodd\" d=\"M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.214-.722 5.002 5.002 0 009.777 1.665H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.277z\" clip-rule=\"evenodd\"></path></svg>\n          </button>\n        </div>\n        <input type=\"text\" id=\"slot-cfg-0\" value=\"${esc(value)}\" maxlength=\"2\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-center font-bold text-xl uppercase focus:outline-none focus:border-cyan-400/60\">\n      </div>\n      <div class=\"flex flex-col gap-2 min-w-64 flex-1 border-l border-white/10 pl-4\">\n        <label class=\"text-[11px] text-slate-400\" title=\"仅做低并发粗筛用于面板展示，不参与实际调度；留空表示关闭\">观测国家（逗号分隔）</label>\n        <input type=\"text\" id=\"observe-countries\" value=\"${esc((config.observe_countries || []).join(\",\"))}\" placeholder=\"JP,US,SG,HK,TW,GB,DE,TH\" maxlength=\"120\"\n               class=\"bg-slate-800 border border-white/10 rounded-lg p-2 text-white text-xs mono focus:outline-none focus:border-cyan-400/60\">\n      </div>\n    </div>`;\n  toggleManualMode();\n}\n\nfunction toggleManualMode() {\n  const mode = $(\"control-mode\");\n  const node = $(\"manual-node\");\n  if (!mode || !node) return;\n  node.disabled = mode.value !== \"manual\";\n  node.classList.toggle(\"opacity-50\", node.disabled);\n}\n\nasync function loadConfig() {\n  try {\n    const config = await api(\"api/config\");\n    ui.configLoaded = true;\n    renderConfigForm(config);\n    ui.pollSeconds = config.frontend_poll_interval || 10;\n    restartPolling(ui.pollSeconds);\n    loadManualNodes();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function saveConfig() {\n  const port = Number.parseInt($(\"proxy-port\").value, 10);\n  if (!Number.isInteger(port) || port < 1 || port > 65535) {\n    toast(\"代理端口必须是 1 到 65535 之间的整数\", \"warn\");\n    return;\n  }\n  const slot = ($(\"slot-cfg-0\").value || \"\").trim().toUpperCase();\n  if (!/^[A-Z]{2}$/.test(slot)) {\n    toast(\"区域代码必须是两位字母，例如 JP / TH / US\", \"warn\");\n    return;\n  }\n  const mode = $(\"control-mode\").value;\n  const manualNodeIp = ($(\"manual-node\").value || \"\").trim();\n  // 只接受 IP / 主机名允许的字符，防止把带引号、反斜杠的脏值再写回去\n  if (manualNodeIp && !/^[A-Za-z0-9._:-]{1,64}$/.test(manualNodeIp)) {\n    toast(\"手动节点 IP 格式不正确，请输入合法 IP，例如 1.2.3.4\", \"warn\");\n    return;\n  }\n  if (mode === \"manual\" && !manualNodeIp) {\n    toast(\"手动模式必须先填写主节点 IP\", \"warn\");\n    return;\n  }\n  const observeRaw = ($(\"observe-countries\") ? $(\"observe-countries\").value : \"\").trim();\n  const observeCountries = [];\n  if (observeRaw) {\n    for (const token of observeRaw.split(/[,\\s]+/).filter(Boolean)) {\n      const code = token.toUpperCase();\n      if (!/^[A-Z]{2}$/.test(code)) {\n        toast(`观测国家代码不合法：${token}（需要两位字母，例如 JP/US/SG）`, \"warn\");\n        return;\n      }\n      if (!observeCountries.includes(code)) observeCountries.push(code);\n    }\n  }\n\n  const payload = {\n    slot_map: { 0: slot },\n    observe_countries: observeCountries,\n    proxy_port: port,\n    mode,\n    manual_node_ip: manualNodeIp,\n    youtube_check: $(\"youtube-check\").checked,\n    self_update: $(\"self-update-check\") ? $(\"self-update-check\").checked : true,\n    config_fetch_interval: Number.parseInt($(\"config-fetch-interval\").value, 10),\n    heartbeat_interval: Number.parseInt($(\"heartbeat-interval\").value, 10),\n    frontend_poll_interval: Number.parseInt($(\"frontend-poll-interval\").value, 10),\n    probe_interval: Number.parseInt($(\"probe-interval\").value, 10),\n  };\n\n  try {\n    await api(\"api/config\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify(payload),\n    });\n    toast(`配置已下发：端口 ${port}，区域 ${slot}，观测国家 ${observeCountries.length} 个`, \"ok\");\n    loadConfig();\n    loadOverview();\n    loadManualNodes();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function forceSwitchIP(slot, port) {\n  if (!confirm(`确认要强制断开并刷新【端口 ${port}】当前的节点 IP 吗？\\n该 IP 仅会进入 1 分钟临时冷却。`)) return;\n  try {\n    await api(\"api/switch\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ slot }),\n    });\n    toast(`已向代理层发送端口 ${port} 的强制熔断指令`, \"warn\");\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function switchActiveSlot(serverIp, slot) {\n  if (!confirm(`确认将节点 ${serverIp} 的槽位 ${slot} 切换为当前出口？新连接会立即走该线路。`)) return;\n  try {\n    await api(\"api/active-slot\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ server_ip: serverIp, slot }),\n    });\n    toast(`已发送切换指令：${serverIp} -> 槽位 ${slot}`, \"ok\");\n    loadOverview();\n  } catch (err) {\n    toast(err.message, \"err\");\n  }\n}\n\nasync function forceVerify(country) {\n  const scope = country ? countryLabel(country) : \"全部地区\";\n  if (country) {\n    if (!confirm(`确认对 ${scope} 的所有节点重新做一次强制可用性探测吗？`)) return;\n  }\n  const buttons = [$(\"verify-btn\"), $(\"modal-reverify\")].filter(Boolean);\n  buttons.forEach((button) => {\n    button.disabled = true;\n    button.classList.add(\"opacity-60\", \"cursor-wait\");\n  });\n  try {\n    const result = await api(\"api/verify\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({ country: country || \"\" }),\n    });\n    toast(`已下发强制检测指令（${scope}），agent 拉取配置后立即开始探测`, \"ok\");\n    ui.stats = ui.stats || {};\n    ui.stats.verify = { ...(ui.stats.verify || {}), running: true, checked: 0, total: 0, pass: 0 };\n    renderKpis();\n    setTimeout(loadStats, 1500);\n    setTimeout(loadStats, 5000);\n    if (result && result.verify_cmd) console.info(\"verify_cmd\", result.verify_cmd);\n  } catch (err) {\n    toast(err.message, \"err\");\n  } finally {\n    buttons.forEach((button) => {\n      button.disabled = false;\n      button.classList.remove(\"opacity-60\", \"cursor-wait\");\n    });\n  }\n}\n\n/* ------------------------------------------------------------------ VPS 表 / 日志 */\nfunction renderServers(servers) {\n  const tbody = $(\"nodes-table\");\n  if (!servers.length) {\n    tbody.innerHTML = `<tr><td colspan=\"5\" class=\"py-8 text-center text-gray-500\">当前没有被纳管的机器，请在 VPS 运行右上角命令接入</td></tr>`;\n    return;\n  }\n\n  tbody.innerHTML = servers.map((server) => {\n    const details = Array.isArray(server.details)\n      ? [...server.details].sort((a, b) => Number(b.active) - Number(a.active) || a.slot - b.slot)\n      : [];\n    const badges = details.map((detail) => {\n      const roleBadge = detail.active\n        ? '<span class=\"text-[9px] text-emerald-300 border border-emerald-400/25 bg-emerald-500/10 rounded px-1\">主</span>'\n        : '<span class=\"text-[9px] text-slate-400 border border-white/10 bg-slate-600/20 rounded px-1\">备</span>';\n      return `\n      <span class=\"inline-flex items-center gap-2 bg-slate-800/80 border border-white/10 rounded-lg px-2.5 py-1.5 mr-2 mb-2 text-xs\">\n        ${roleBadge}\n        <span class=\"text-blue-400 font-bold\">${esc(detail.country || \"??\")}</span>\n        <span class=\"text-[10px] text-slate-500\">节点</span>\n        <span class=\"mono text-blue-200\" title=\"OpenVPN 节点 IP（实际出口可能不同）\">${esc(detail.node_ip || \"分配中…\")}</span>\n        <span class=\"mono text-slate-500\">:${detail.port}</span>\n        ${detail.exit_ip ? `<span class=\"text-[10px] text-slate-400\" title=\"实际出口 IP（经 NAT 后可能和节点 IP 不同）\">出口 <span class=\"mono text-emerald-300\">${esc(detail.exit_ip)}</span></span>` : \"\"}\n        ${detail.tunnel_ok ? '<span class=\"text-[9px] text-sky-300 border border-sky-400/25 rounded px-1\">隧道</span>' : \"\"}\n        ${!detail.active && detail.tunnel_ok ? `<button onclick=\"switchActiveSlot('${esc(server.ip)}', ${Number(detail.slot) || 0})\" class=\"text-[9px] text-cyan-300 border border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 rounded px-1.5 py-0.5 transition\" title=\"将该节点切换为当前出口\">切为当前</button>` : \"\"}\n      </span>`;\n    }).join(\"\");\n\n    const empty = details.length === 0\n      ? `<span class=\"text-amber-400/90 text-xs\">节点池为空，正在等待可用节点…</span>` : \"\";\n\n    const counts = server.counts || { total: 0, available: 0, pending: 0, dead: 0, openvpn_failed: 0 };\n    const slots = details.length;\n    const script = (server.meta && server.meta.script) || {};\n    const localRev = String(script.manager || \"\");\n    const panelRev = String((ui.scripts && ui.scripts.manager) || \"\").slice(0, 12);\n    const scriptBadge = !localRev\n      ? '<span class=\"text-[10px] text-slate-600\">脚本版本未知</span>'\n      : !panelRev\n        ? `<span class=\"text-[10px] text-slate-400\">脚本 ${esc(localRev)}</span>`\n        : localRev === panelRev\n          ? `<span class=\"text-[10px] text-emerald-300/90\">脚本 ${esc(localRev)} · 最新</span>`\n          : `<span class=\"text-[10px] text-amber-300/90\">脚本 ${esc(localRev)} · 待更新</span>`;\n    const updateBadge = script.self_update === false\n      ? '<span class=\"text-[10px] text-slate-500\">自动更新已关</span>'\n      : \"\";\n\n    return `\n      <tr class=\"hover:bg-white/[0.03] transition-colors\">\n        <td class=\"py-4 px-4 mono text-base text-blue-300 align-top whitespace-nowrap\">${esc(server.ip)}</td>\n        <td class=\"py-4 px-4 align-top\">${badges}${empty}</td>\n        <td class=\"py-4 px-4 align-top\">\n          <div class=\"text-[11px] text-slate-400 whitespace-nowrap\">\n            <span class=\"text-emerald-300 font-bold\">${counts.available}</span> 已验证 /\n            <span class=\"text-sky-300\">${counts.pending}</span> 待验证 /\n            <span class=\"text-rose-300\">${counts.openvpn_failed || 0}</span> 隧道失败 /\n            <span class=\"text-rose-300\">${counts.dead}</span> TCP 失败\n          </div>\n          <div class=\"text-[10px] text-slate-600 mt-1 mono\">共 ${counts.total} 个上报节点</div>\n        </td>\n        <td class=\"py-4 px-4 text-slate-400 align-top whitespace-nowrap\">${relTime(server.last_seen)}</td>\n        <td class=\"py-4 px-4 align-top text-right\">\n          <span class=\"py-1 px-3 rounded-full text-xs font-bold ${server.online ? \"bg-emerald-900/70 text-emerald-300\" : \"bg-rose-900/50 text-rose-300\"}\">${server.online ? \"在线\" : \"离线\"}</span>\n          <div class=\"text-[10px] text-slate-600 mt-1 mono\">${slots} 条隧道</div>\n          <div class=\"mt-1 space-y-0.5\">${scriptBadge} ${updateBadge}</div>\n        </td>\n      </tr>`;\n  }).join(\"\");\n}\n\nconst LOG_TAIL_LINES = 15;   // 实时直播只保留最近 15 行；面板关掉 agent 就不再采集\n\nfunction tailLines(text, lines) {\n  const rows = String(text || \"\").split(\"\\n\").filter((row) => row.trim());\n  return (lines > 0 ? rows.slice(-lines) : rows).join(\"\\n\");\n}\n\nfunction renderLogs(servers) {\n  const pre = $(\"remote-log\");\n  const logs = servers\n    .map((server) => {\n      const text = tailLines(server.log, LOG_TAIL_LINES);\n      return text ? `===== ${server.ip} =====\\n${text}` : \"\";\n    })\n    .filter(Boolean)\n    .join(\"\\n\");\n\n  if (!logs) {\n    pre.textContent = \"面板打开时才采集 IP 变更日志（最多 1 个心跳周期后出现）。\";\n    return;\n  }\n  const nearBottom = pre.scrollHeight - pre.scrollTop - pre.clientHeight < 40;\n  pre.textContent = logs;\n  if (nearBottom) pre.scrollTop = pre.scrollHeight;\n}\n\nfunction updateManualNodeOptions() {\n  // 手动主节点已改为手工输入，不再从节点列表渲染下拉选项。\n  // 保留函数兼容旧调用：确保输入框处于正确的启用/禁用状态即可。\n  toggleManualMode();\n}\n\nasync function loadManualNodes() {\n  // 不再需要拉取可用节点列表（手动输入为主）；保留空实现兼容旧调用点。\n}\n\n\nasync function loadNodes() {\n  try {\n    const data = await api(\"api/nodes\");\n    ui.servers = Array.isArray(data.servers) ? data.servers : [];\n    renderServers(ui.servers);\n    renderLogs(ui.servers);\n  } catch (err) {\n    console.warn(\"nodes\", err);\n  }\n}\n\n/** 一次请求拿齐统计 + VPS 矩阵 + 配置 + 脚本哈希，面板每轮只发 1 个请求。\n *  带 If-None-Match：数据没变化时服务端直接 304，连序列化和传输都省掉。 */\nasync function loadOverview() {\n  try {\n    const response = await fetch(\"api/overview\", {\n      headers: ui.etag ? { \"If-None-Match\": ui.etag } : {},\n    });\n    if (response.status === 401) throw new Error(\"鉴权失败，请重新输入面板凭证\");\n    if (response.status === 304) return; // 数据没变，什么都不用重画\n    if (!response.ok) {\n      let detail = \"\";\n      try { detail = (await response.json()).error || \"\"; } catch (e) { /* ignore */ }\n      throw new Error(detail || `请求失败 HTTP ${response.status}`);\n    }\n\n    ui.etag = response.headers.get(\"ETag\") || \"\";\n    const data = await response.json();\n    ui.stats = data.stats || null;\n    ui.regions = Array.isArray(data.stats && data.stats.regions) ? data.stats.regions : [];\n    ui.servers = Array.isArray(data.servers) ? data.servers : [];\n    ui.scripts = data.scripts || null;\n\n    if (!ui.configLoaded && data.config) {\n      ui.configLoaded = true;\n      renderConfigForm(data.config);\n      ui.pollSeconds = data.config.frontend_poll_interval || 10;\n      restartPolling(ui.pollSeconds);\n      loadManualNodes();\n    }\n\n    renderKpis();\n    renderRegions();\n    renderServers(ui.servers);\n    renderLogs(ui.servers);\n  } catch (err) {\n    console.warn(\"overview\", err);\n    // 兼容旧 Worker：总览接口不存在时退回原来的接口\n    loadStats();\n    loadNodes();\n  }\n}\n\n/* ------------------------------------------------------------------ 轮询 */\nfunction restartPolling(seconds) {\n  ui.pollSeconds = Math.max(5, Number(seconds) || 10);\n  if (ui.timer) clearInterval(ui.timer);\n  ui.timer = setInterval(() => {\n    if (document.hidden) return; // 标签页在后台就完全不发请求\n    loadOverview();\n  }, ui.pollSeconds * 1000);\n  // 黑名单变动很少，单独用较慢的节奏刷新，避免每轮都查一次表\n  if (ui.blacklistTimer) clearInterval(ui.blacklistTimer);\n  ui.blacklistTimer = setInterval(() => {\n    if (document.hidden) return;\n    loadBlacklist();\n  }, 60 * 1000);\n}\n\n/** 页面重新可见时立刻补一次，避免盯着旧数据 */\ndocument.addEventListener(\"visibilitychange\", () => {\n  if (!document.hidden) { loadOverview(); loadBlacklist(); }\n});\n\n/* ------------------------------------------------------------------ 启动 */\nloadOverview();\nloadBlacklist();\n</script>\n</body>\n</html>\n";
// ----- 资源：src/assets/agent.sh -----
const ASSET_AGENT_SH = "#!/usr/bin/env bash\n# 住宅代理节点 · 一键部署 / 升级脚本\nset -euo pipefail\n\nif [[ ${EUID:-$(id -u)} -ne 0 ]]; then echo '请以 root 运行本脚本'; exit 1; fi\n\necho \"==========================================================\"\necho \"   免费住宅IP智能调度系统 · 直连部署（强制探测单端口版）\"\necho \"==========================================================\"\n\n# 清掉旧版 heartbeat 残留（如有）\ncrontab -l 2>/dev/null | grep -v '/opt/proxy_lite/heartbeat.sh' | crontab - 2>/dev/null || true\nrm -f /opt/proxy_lite/heartbeat.sh\n\nexport DEBIAN_FRONTEND=noninteractive\napt-get update -q || apt-get update -q\napt-get install -y openvpn python3 curl iproute2 iptables cron\n\nmkdir -p /opt/proxy_lite/configs\ncd /opt/proxy_lite\n\n# 凭证只写入 600 权限的 curl 配置文件；--config 里的 user= 等价 -u，会主动发 Basic 认证，\n# 但凭证不出现在 ps / shell 历史里（netrc 的 machine default 不会主动发凭证，切勿再用）\nAUTH_CONF=/opt/proxy_lite/.c2_auth\numask 077\ncat > \"$AUTH_CONF\" <<'CURLCFG'\nuser = \"{{WEB_USER}}:{{WEB_PASS}}\"\nCURLCFG\nchmod 600 \"$AUTH_CONF\"\nCURL=\"curl -fsSL --connect-timeout 15 --max-time 120 --retry 3 --config $AUTH_CONF\"\n\n# 期望的脚本 SHA-256（尽力而为：拿不到只警告，不阻断部署；HTTPS 本身已保证传输安全）\nfetch_sha() { $CURL -sSI \"{{ORIGIN}}$1\" | tr -d '\\r' | awk -F= 'tolower($1) ~ /x-script-sha256:/{gsub(/[[:space:]]/,\"\",$2); print $2; exit}'; }\nverify_sha() {\n  local file=\"$1\" expected=\"$2\" actual\n  [[ -n \"$expected\" ]] || { echo \"[!] 未取到脚本哈希，跳过校验（不影响部署）\"; return 0; }\n  actual=$(sha256sum \"$file\" | awk '{print $1}')\n  [[ \"$actual\" == \"$expected\" ]] || { echo \"[!] $file 哈希不一致（$actual != $expected），仍继续部署\"; return 0; }\n  echo \"[✓] $file 哈希校验通过\"\n}\n\necho \"[1/3] 从调度中心拉取主控引擎...\"\n$CURL -o lite_manager.py.new '{{ORIGIN}}/scripts/lite_manager.py'\n$CURL -o proxy_server.py.new '{{ORIGIN}}/scripts/proxy_server.py'\nverify_sha lite_manager.py.new \"$(fetch_sha /scripts/lite_manager.py)\"\nverify_sha proxy_server.py.new \"$(fetch_sha /scripts/proxy_server.py)\"\nmv -f lite_manager.py.new lite_manager.py\nmv -f proxy_server.py.new proxy_server.py\nchmod 600 lite_manager.py proxy_server.py\nhead -n 1 lite_manager.py | grep -q python || { echo \"主控脚本下载异常\"; exit 1; }\nhead -n 1 proxy_server.py | grep -q python || { echo \"代理脚本下载异常\"; exit 1; }\n\necho \"[2/3] 配置系统级守护...\"\ncat > /lib/systemd/system/proxy-lite.service <<'EOF'\n[Unit]\nDescription=Residential Proxy Core Engine\nAfter=network.target\n\n[Service]\nType=simple\nWorkingDirectory=/opt/proxy_lite\nExecStart=/usr/bin/python3 -u lite_manager.py\nRestart=always\nRestartSec=5\n\n[Install]\nWantedBy=multi-user.target\nEOF\n\nsystemctl daemon-reload\nsystemctl enable proxy-lite.service\n\nmkdir -p /etc/systemd/journald.conf.d\ncat > /etc/systemd/journald.conf.d/proxy-lite.conf <<'EOF'\n[Journal]\nSystemMaxUse=50M\nSystemMaxFileSize=10M\nRuntimeMaxUse=20M\nMaxRetentionSec=7day\nEOF\n\nsystemctl restart systemd-journald\njournalctl --vacuum-size=50M --vacuum-time=7d >/dev/null 2>&1 || true\n\necho \"[3/3] 重启调度引擎...\"\nsystemctl restart proxy-lite.service\nfor _ in $(seq 1 20); do systemctl is-active --quiet proxy-lite.service && break; sleep 1; done\nsystemctl --no-pager --lines=12 status proxy-lite.service || true\nsystemctl is-active --quiet proxy-lite.service || { echo \"服务启动失败，请检查日志\"; exit 1; }\n\necho \"[+] 部署成功：节点强制探测 + 地区可用性统计已生效。\"";
// ----- 资源：src/assets/lite_manager.py -----
const ASSET_LITE_MANAGER_PY = "#!/usr/bin/env python3\n\"\"\"住宅代理主控引擎（主备双活 + 强制可用性探测）。\n\n核心机制：\n  1. 双隧道常驻：tun0 = 主线路，tun1 = 备用线路，对外仍只暴露一个代理端口；\n  2. 本地看门狗（以真实流量为准，绝不因探测超时误断用户连接）：综合实际 TCP 探测与\n     代理侧真实连接成功率判断隧道存活；新连接主备对冲竞速，0 等待走可用线路；\n     只有进程退出或持续失联足够久才重拨替换；\n  3. 节点不再\"抓来即用\"：候选节点先做强制 TCP 探测，探测通过（或隧道实测通过）\n     才计入「可用」并优先调度；\n  4. 探测结果（probe_ok / probe_ms / probe_fail / dead / state）随心跳上报，\n     面板据此按地区聚合可用 / 待测 / 失败统计；\n  5. 面板可下发 verify_cmd 强制重测，并可配置 probe_interval 定时复检周期。\n\"\"\"\nfrom __future__ import annotations\n\nimport base64\nimport csv\nimport hashlib\nimport ipaddress\nimport json\nimport os\nimport queue\nimport socket\nimport subprocess\nimport sys\nimport threading\nimport time\nimport urllib.request\nfrom concurrent.futures import ThreadPoolExecutor\nfrom pathlib import Path\n\ntry:  # 与 lite_manager.py 同目录部署；测试环境下也一并渲染\n    import proxy_server\nexcept Exception:  # pragma: no cover\n    proxy_server = None\n\nMAX_CONCURRENT_NODES = 2      # 0 = 主线路，1 = 备用线路（双隧道常驻，单端口对外）\nBASE_PROXY_PORT = {{PROXY_PORT}}\nAPI_URL = \"https://www.vpngate.net/api/iphone/\"\nC2_URL = {{C2_URL}}\n\nWORKSPACE = Path(\"/opt/proxy_lite\")\nCONFIG_DIR = WORKSPACE / \"configs\"\nAUTH_FILE = WORKSPACE / \"auth.txt\"\nLOG_MAX_BYTES = 256 * 1024\nREPORT_LOG_BYTES = 12 * 1024\nMANAGER_LOG_FILE = WORKSPACE / \"manager.log\"\nIP_CHANGE_LOG_FILE = WORKSPACE / \"ip_changes.log\"\nGOLDEN_NODES_FILE = WORKSPACE / \"golden_nodes.json\"\nPORT_FILE = WORKSPACE / \"proxy_port.txt\"\nCOMMAND_STATE_FILE = WORKSPACE / \"command_state.json\"\n\nWEB_USER = {{WEB_USER}}\nWEB_PASS = {{WEB_PASS}}\n\n# ---------------------------------------------------------------------------\n#  强制可用性探测参数\n# ---------------------------------------------------------------------------\nPROBE_TIMEOUT = 3.5           # 单次 TCP 探测超时（秒）\nPROBE_MAX_FAIL = 3            # 连续失败达到该次数判定下线\nPROBE_STALE_SECONDS = 1800    # 兜底有效期（probe_interval 缺省时使用）\nPROBE_RETRY_SECONDS = 90      # 探测失败节点的重试间隔\nPROBE_DEAD_RETRY_SECONDS = 6 * 3600  # 已判死节点的复测间隔\nOPENVPN_COOLDOWNS = (60, 300, 1800, 21600)  # 隧道失败退避：1m/5m/30m/6h\nVERIFY_WORKERS = 6            # 探测并发线程数\nVERIFY_BATCH = 160            # 每轮最多排队的探测数量\nREPORT_CANDIDATES = 400       # 单次心跳上报的候选节点上限\nREPORT_PER_COUNTRY = 24       # 每个国家最多上报的候选数，保证地区覆盖\n\n# ---------------------------------------------------------------------------\n#  主备双活 / 本地看门狗\n# ---------------------------------------------------------------------------\n# 看门狗（以真实流量为准，避免免费慢节点在带载时被误判）：\n#   - 探测只是辅助信号，双目标并行、超时给足 5 秒、间隔 2 秒，避免额外负载；\n#   - 只要代理最近 HEALTH_TRAFFIC_GRACE_SECONDS 内有真实出站连接经该隧道成功建立，\n#     就视为存活（带载时以用户真实流量为准），不会因为探测超时切断用户连接；\n#   - 探测失败绝不主动断开存量连接；只有 OpenVPN 进程退出，或连续失败且持续失联\n#     HEALTH_DOWN_SECONDS_TO_REPLACE 秒、期间也没有任何成功流量，才杀进程重拨；\n#   - 新连接的 0 等待切换由代理侧主备竞速保证，不依赖看门狗探测频率。\nHEALTH_INTERVAL = 2.0         # 看门狗探测间隔（秒）\nHEALTH_TIMEOUT = 5.0          # 单次隧道健康探测超时（并行探测，健康时按 RTT 提前返回）\nHEALTH_TRAFFIC_GRACE_SECONDS = 30.0  # 最近有成功真实连接则视为存活的时间窗口\nHEALTH_FAILS_TO_REPLACE = 3   # 连续失败多少次才进入重拨判定\nHEALTH_DOWN_SECONDS_TO_REPLACE = 60.0  # 且持续失联这么久（且无成功流量）才杀进程重拨\nHEALTH_TARGETS = ((\"1.1.1.1\", 443), (\"8.8.8.8\", 53))\nPROBE_GUARD_TARGET = (\"192.0.2.1\", 443)  # TEST-NET-1，正常永远连不上\n\n# 实时速度监控：定期对 tun0/tun1 做小流量下载测速，发现主隧道明显变慢时\n# 自动切到备用隧道并断开旧连接，避免“TCP 还活着但实际没速度”时不切换。\nLIVE_SPEED_INTERVAL_SECONDS = 30.0   # 实时测速间隔\nLIVE_SPEED_BYTES = 256 * 1024        # 每次最多下载 256KB（控制流量消耗）\nLIVE_SPEED_SECONDS = 3.0             # 单次测速最多 3 秒\nLIVE_SPEED_LOW_MBPS = 3.0            # 主隧道低于该速度视为明显变慢\nLIVE_SPEED_SWITCH_MIN_MBPS = 3.0     # 备用隧道至少达到该速度才值得切换\nLIVE_SPEED_SWITCH_RATIO = 1.5        # 备用至少是主隧道的 1.5 倍才切换\nLIVE_SPEED_MAX_AGE_SECONDS = 300.0   # 实时速度数据的有效期\n\n# 真实出口 IP：OpenVPN 节点 IP 与实际 NAT 出口 IP 可能不同。\n# 面板需要单独展示真实出口，避免把节点 IP 误当成出口 IP。\nEXIT_IP_REFRESH_SECONDS = 60.0\nEXIT_IP_TIMEOUT_SECONDS = 5.0\n\n# ---------------------------------------------------------------------------\n#  脚本自更新\n#\n#  开销模型：每次心跳（默认 30s）只做一次“本地 sha256 比对”，\n#    - 面板把目标哈希塞在心跳响应里 → 0 额外网络请求；\n#    - 哈希一致（正常情况）→ 直接跳过，0 下载、0 重启；\n#    - 只有真的落后了，才带 ?v=<sha> 下载（顺便绕过任何中间缓存），\n#      下载后校验 sha256 + 语法，两项都过才原子替换并重启。\n# ---------------------------------------------------------------------------\nSCRIPT_FILES = {\"manager\": \"lite_manager.py\", \"proxy\": \"proxy_server.py\"}\nSCRIPT_UPDATE_RETRY_SECONDS = 600   # 更新失败后的冷却时间，避免反复下载\nREPORT_LOG_INTERVAL_SECONDS = 20    # 面板在看时，日志最多 20 秒刷新一次（只带最近 15 行）\n_update_failed_at = 0.0\n_last_config_fallback = 0.0\n_last_update_check = 0.0\n_last_update_at = 0.0\n_report_log_at = 0.0\n_report_log_hash = \"\"\n_script_hash_cache: dict[str, tuple[float, int, str]] = {}\nself_update_enabled = True\n\ngolden_nodes: dict[str, dict] = {}\ngolden_lock = threading.Lock()\n\ndynamic_slot_map = {0: \"JP\", 1: \"JP\"}\nDEFAULT_OBSERVE_COUNTRIES = (\"JP\", \"US\", \"SG\", \"HK\", \"TW\", \"GB\", \"DE\", \"TH\")\nobserve_countries: list[str] = list(DEFAULT_OBSERVE_COUNTRIES)\ncontrol_mode = \"auto\"\nmanual_node_ip = \"\"\nyoutube_check_enabled = False\nconfig_fetch_interval = 15\nheartbeat_interval = 30\nprobe_interval = 300\nverify_cmd = {\"at\": 0, \"country\": \"\"}\n\nverify_lock = threading.Lock()\nprobe_lock = threading.Lock()  # 保护节点探测状态字段的读改写\nverify_state = {\n    \"running\": False,\n    \"checked\": 0,\n    \"total\": 0,\n    \"pass\": 0,\n    \"last_full_at\": 0,\n    \"last_at\": 0,\n}\nqueued_ips: set[str] = set()\nprobe_queue: \"queue.Queue[str]\" = queue.Queue()\n\npool = {\n    0: {\"process\": None, \"ip\": \"\", \"country\": \"\", \"connected_at\": 0, \"connecting\": False, \"exit_ip\": \"\", \"exit_ip_at\": 0.0},\n    1: {\"process\": None, \"ip\": \"\", \"country\": \"\", \"connected_at\": 0, \"connecting\": False, \"exit_ip\": \"\", \"exit_ip_at\": 0.0},\n}\npool_lock = threading.Lock()\npublic_ip = \"\"\nactive_slot = 0\nslot_lock = threading.Lock()   # 保护 active_slot 与主备切换的原子性\n\nprobe_guard = {\"intercepted\": False, \"checked_at\": 0}\n\ndead_ips: dict[str, dict] = {}\ndead_lock = threading.Lock()   # 保护 dead_ips 的原子读改写\nlast_switch_timestamps = {0: 0, 1: 0}\nlast_active_slot_cmd_at = 0    # 面板「手动切换当前出口」指令时间戳\n_command_state_lock = threading.Lock()\nglobal_node_reservoir: dict[str, dict] = {}\nreservoir_lock = threading.Lock()\n\n_cached_snapshot: list[dict] = []\n_last_harvest_time = 0.0\n\n# 节点测速：临时隧道（tun10+，与主备 tun0/tun1 隔离）与任务去重\nSPEED_TUN_BASE = 10\nSPEED_TUN_MAX = 30\nspeed_tun_lock = threading.Lock()\nspeed_tun_in_use: set[int] = set()\nspeed_seen: dict[str, float] = {}\nspeed_seen_lock = threading.Lock()\nspeed_semaphore = threading.BoundedSemaphore(10)\n# ---------------------------------------------------------------------------\n#  粗筛 / 细筛 / 黄金池（控制 VPS 并发、时长和流量）\n#\n#  流程：新抓取 IP → 粗筛（1MB，最多 5 秒，速度 >=2Mbps）→ 待选池 coarse_ok\n#        → 细筛（复用/新建临时隧道，2 次独立 4MB/4 秒持续测速：\n#          两次都 HTTP 200、每次 >=3Mbps、最低速/平均速 >=0.45）→ 黄金池 golden_ok\n#  只有黄金池节点会被 tun0/tun1 调度；黄金池暂时为空时才临时回退到待选池。\n# ---------------------------------------------------------------------------\nCOARSE_SPEED_BYTES = 1 * 1024 * 1024       # 粗筛最多下载 1MB\nCOARSE_SPEED_SECONDS = 5                   # 粗筛单次最多 5 秒\nCOARSE_MIN_MBPS = 2.0                      # 粗筛速度门槛\nCOARSE_MIN_BYTES = 128 * 1024              # 粗筛最小有效样本\nFINE_SPEED_BYTES = 4 * 1024 * 1024         # 细筛每个样本最多下载 4MB\nFINE_SPEED_SECONDS = 4                     # 细筛每个样本最多 4 秒\nFINE_SAMPLES = 2                           # 细筛独立采样次数（稳定性判断）\nFINE_MIN_MBPS = 3.0                        # 细筛每个样本的最低速度\nFINE_MIN_BYTES = 512 * 1024                # 细筛每个样本的最小有效样本\nFINE_STABILITY_RATIO = 0.45                # 最低样本/平均样本 至少 0.45（抖动太大不晋级）\nSCREENING_CONCURRENCY = 4                  # 同时最多 4 条临时筛选隧道\nSCREENING_FINE_CONCURRENCY = 2             # 其中细筛最多 2 条\nSCREENING_COARSE_CONCURRENCY = 2           # 其中粗筛最多 2 条\nOBSERVE_COARSE_CONCURRENCY = 1             # 观测国家粗筛最多 1 条（不占用目标国家细筛名额）\nOBSERVE_PER_COUNTRY = 2                    # 每个观测国家最多保留 2 个粗筛通过的节点\nOBSERVE_RETEST_SECONDS = 6 * 3600          # 观测节点每 6 小时重新粗筛一次\nSCREEN_FAIL_COOLDOWN_SECONDS = 2 * 3600    # 粗/细筛失败后 2 小时内不再重复消耗流量\nTARGET_SCREEN_FAIL_COOLDOWN_SECONDS = 15 * 60  # 目标国家失败后更快复测，避免可用 IP 长期被冷却\nGOLDEN_RETEST_SECONDS = 4 * 3600           # 黄金池节点每 4 小时细筛复测\n# 目标国家（当前正在使用的国家）不限制黄金/候选数量，避免黄金池节点失效时无 IP 可换；\n# 观测国家仍按 OBSERVE_PER_COUNTRY=2 保留。\nGOLDEN_TARGET_PER_COUNTRY = None\nCANDIDATE_POOL_TARGET_PER_COUNTRY = None\nONBOARDING_REJECT_SECONDS = SCREEN_FAIL_COOLDOWN_SECONDS\nONBOARDING_RETEST_SECONDS = GOLDEN_RETEST_SECONDS\nscreening_lock = threading.Lock()\nscreening_inflight: dict[str, dict] = {}\n\n# 速度优化：当前节点明显慢于另一个稳定且更快的节点时，自动重建该槽位隧道。\n# 只有零失败、已探测、已测速的节点才会被选为替换目标；且需要显著提升并冷却一段时间，避免频繁换 IP。\nSPEED_ROTATE_INTERVAL_SECONDS = 30.0\nSPEED_ROTATE_MIN_ACTIVE_SECONDS = 30.0\nSPEED_ROTATE_COOLDOWN_SECONDS = 600.0\nSPEED_ROTATE_MIN_RATIO = 1.4\nSPEED_ROTATE_MIN_GAIN_MBPS = 2.0\nSPEED_ROTATE_MIN_CANDIDATE_MBPS = 2.0\nSPEED_ROTATE_MAX_SPEED_AGE_SECONDS = 6 * 3600\n_last_speed_rotate_check = 0.0\n_last_speed_rotate_at = {0: 0.0, 1: 0.0}\n_last_live_speed_check = 0.0\n\n# 心跳快照指纹：内容没变就不重写 D1，省下大量行写\n_last_details_sig = \"\"\n_last_candidates_sig = \"\"\n\n# 全局黑名单（面板手动拉黑）：节点从池中剔除，但保留配置以便测速与解除后回池\nBLACKLIST_FILE = WORKSPACE / \"blacklist.json\"\nblacklist_nodes: dict[str, dict] = {}\nblacklist_lock = threading.Lock()\nblacklisted_ips: set[str] = set()\n\n# 测速不合格的节点：直接剔除，不进池；到期后可重新参与测速\nSPEED_REJECT_FILE = WORKSPACE / \"speed_rejected.json\"\nspeed_rejected: dict[str, float] = {}\nspeed_reject_lock = threading.Lock()\n\nwaiting_since: dict[str, float] = {}\n\n# 面板「实时直播」：只有面板开着才采集/上传，且只留最近 15 行\nLOG_PREVIEW_LINES = 15\nwatch_state = {\"panel\": False, \"lines\": LOG_PREVIEW_LINES}\n\n\n# ---------------------------------------------------------------------------\n#  日志\n# ---------------------------------------------------------------------------\ndef append_bounded_log(log_file: Path, stream) -> None:\n    try:\n        with open(log_file, \"a\", buffering=1) as output:\n            for line in iter(stream.readline, b\"\"):\n                output.write(line.decode(\"utf-8\", errors=\"replace\"))\n                output.flush()\n                if log_file.stat().st_size > LOG_MAX_BYTES:\n                    content = log_file.read_bytes()[-LOG_MAX_BYTES // 2 :]\n                    log_file.write_bytes(b\"[log truncated]\\n\" + content)\n    except Exception:\n        pass\n\n\ndef read_recent_log(log_file: Path) -> str:\n    try:\n        return log_file.read_text(errors=\"replace\")[-REPORT_LOG_BYTES:]\n    except Exception:\n        return \"\"\n\n\ndef tail_lines(text: str, lines: int) -> str:\n    \"\"\"只留最后 N 行非空日志（面板实时直播区域就这么大）。\"\"\"\n    rows = [row for row in (text or \"\").splitlines() if row.strip()]\n    if lines > 0:\n        rows = rows[-lines:]\n    return \"\\n\".join(rows)\n\n\ndef read_recent_logs(lines: int = LOG_PREVIEW_LINES) -> str:\n    \"\"\"取最近 lines 条 IP 变更日志（面板「IP 变更日志」展示的就是这个）。\"\"\"\n    lines = max(1, min(200, int(lines or LOG_PREVIEW_LINES)))\n    text = read_recent_log(IP_CHANGE_LOG_FILE)\n    if text.strip():\n        return tail_lines(text, lines)\n    return \"暂无 IP 变更记录\"\n\n\nclass BoundedTee:\n    def __init__(self, console, log_file: Path):\n        self.console = console\n        self.log_file = log_file\n\n    def write(self, value: str) -> None:\n        try:\n            self.console.write(value)\n        except UnicodeEncodeError:\n            try:\n                if hasattr(self.console, \"buffer\"):\n                    self.console.buffer.write(value.encode(\"utf-8\", errors=\"replace\"))\n                else:\n                    self.console.write(value.encode(\"ascii\", errors=\"replace\").decode(\"ascii\"))\n            except Exception:\n                pass\n        try:\n            self.console.flush()\n        except Exception:\n            pass\n        try:\n            with open(self.log_file, \"a\", buffering=1) as output:\n                output.write(value)\n            if self.log_file.stat().st_size > LOG_MAX_BYTES:\n                content = self.log_file.read_bytes()[-LOG_MAX_BYTES // 2 :]\n                self.log_file.write_bytes(b\"[log truncated]\\n\" + content)\n        except Exception:\n            pass\n\n    def flush(self) -> None:\n        try:\n            self.console.flush()\n        except Exception:\n            pass\n\n\ndef log(message: str) -> None:\n    try:\n        print(message, flush=True)\n    except UnicodeEncodeError:\n        # 控制台编码不支持 emoji 时降级输出，避免日志把主流程带崩\n        try:\n            print(message.encode(\"ascii\", \"replace\").decode(\"ascii\"), flush=True)\n        except Exception:\n            pass\n\n\ndef record_ip_change(action: str, detail: str) -> None:\n    \"\"\"记录一条 IP 变更日志（面板「IP 变更日志」展示的就是这个）。\"\"\"\n    try:\n        ts = time.strftime(\"%Y-%m-%d %H:%M:%S\")\n        line = f\"{ts} [{action}] {detail}\"\n        with open(IP_CHANGE_LOG_FILE, \"a\", encoding=\"utf-8\") as fh:\n            fh.write(line + chr(10))\n        if IP_CHANGE_LOG_FILE.stat().st_size > LOG_MAX_BYTES:\n            content = IP_CHANGE_LOG_FILE.read_bytes()[-LOG_MAX_BYTES // 2 :]\n            IP_CHANGE_LOG_FILE.write_bytes(content)\n    except Exception:\n        pass\n\n\n# ---------------------------------------------------------------------------\n#  基础工具\n# ---------------------------------------------------------------------------\ndef get_public_ip() -> None:\n    global public_ip\n    try:\n        req = urllib.request.Request(\"https://api.ipify.org\", headers={\"User-Agent\": \"curl/7.68.0\"})\n        with urllib.request.urlopen(req, timeout=5) as res:\n            public_ip = res.read().decode(\"utf-8\").strip()\n    except Exception:\n        public_ip = \"Unknown_IP\"\n\n\ndef get_tunnel_exit_ip(slot: int) -> str:\n    \"\"\"从指定 tun 设备请求外部 IP 服务，返回该隧道的真实出口 IP。\"\"\"\n    dev = f\"tun{slot}\"\n    for url in (\"https://api.ipify.org\", \"https://ifconfig.me/ip\"):\n        try:\n            result = subprocess.run(\n                [\n                    \"curl\",\n                    \"-4\",\n                    \"-sS\",\n                    \"-m\",\n                    str(int(EXIT_IP_TIMEOUT_SECONDS)),\n                    \"--interface\",\n                    dev,\n                    url,\n                ],\n                capture_output=True,\n                text=True,\n                timeout=EXIT_IP_TIMEOUT_SECONDS + 3,\n            )\n            ip = (result.stdout or \"\").strip()\n            if result.returncode == 0 and ip:\n                ipaddress.ip_address(ip)\n                return ip\n        except Exception:\n            continue\n    return \"\"\n\n\ndef refresh_tunnel_exit_ips() -> None:\n    \"\"\"定期刷新主/备隧道的真实出口 IP，供面板展示。\"\"\"\n    now = time.time()\n    with pool_lock:\n        slots = [\n            slot\n            for slot, info in pool.items()\n            if info.get(\"process\")\n            and info[\"process\"].poll() is None\n            and now - float(info.get(\"exit_ip_at\") or 0) >= EXIT_IP_REFRESH_SECONDS\n        ]\n    if not slots:\n        return\n    with ThreadPoolExecutor(max_workers=len(slots)) as executor:\n        futures = {slot: executor.submit(get_tunnel_exit_ip, slot) for slot in slots}\n        for slot, future in futures.items():\n            try:\n                exit_ip = future.result(timeout=EXIT_IP_TIMEOUT_SECONDS + 4)\n            except Exception:\n                exit_ip = \"\"\n            with pool_lock:\n                info = pool.get(slot)\n                if info and info.get(\"process\") and info[\"process\"].poll() is None:\n                    info[\"exit_ip\"] = exit_ip\n                    info[\"exit_ip_at\"] = now\n\n\ndef get_c2_headers() -> dict[str, str]:\n    auth_ptr = base64.b64encode(f\"{WEB_USER}:{WEB_PASS}\".encode()).decode()\n    return {\n        \"User-Agent\": \"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\",\n        \"Authorization\": f\"Basic {auth_ptr}\",\n    }\n\n\ndef is_ip_blacklisted(ip: str) -> bool:\n    with dead_lock:\n        if ip in dead_ips:\n            if time.time() < dead_ips[ip][\"expire_at\"]:\n                return True\n            dead_ips.pop(ip, None)\n    return False\n\n\ndef add_to_blacklist(ip: str, country: str, reason: str = \"fault\", duration: int = 60) -> None:\n    with dead_lock:\n        dead_ips[ip] = {\"country\": country, \"expire_at\": time.time() + duration, \"reason\": reason}\n\n\ndef openvpn_cooling(node: dict, now: float | None = None) -> bool:\n    now = time.time() if now is None else now\n    return float(node.get(\"cooldown_until\", 0) or 0) > now\n\n\ndef mark_connect_failure(node: dict, reason: str, cooldown: bool = True, cooldown_override: int | None = None) -> int:\n    now = time.time()\n    with probe_lock:\n        count = int(node.get(\"openvpn_fail_count\", 0) or 0) + 1\n        node[\"tunnel_ok\"] = False\n        node[\"openvpn_fail_count\"] = count\n        node[\"openvpn_fail_at\"] = now\n        node[\"openvpn_error\"] = str(reason or \"OpenVPN 连接失败\")[:180]\n        delay = cooldown_override if cooldown_override is not None else (OPENVPN_COOLDOWNS[min(count - 1, len(OPENVPN_COOLDOWNS) - 1)] if cooldown else 0)\n        node[\"cooldown_until\"] = now + delay\n        country = str(node.get(\"country\") or \"??\")\n        ip = str(node.get(\"ip\") or \"\")\n    if ip and delay > 0:\n        add_to_blacklist(ip, country, reason=\"openvpn\", duration=delay)\n    with golden_lock:\n        golden = golden_nodes.get(ip)\n        if golden is not None and golden is not node:\n            golden[\"tunnel_ok\"] = False\n            golden[\"openvpn_fail_count\"] = count\n            golden[\"openvpn_fail_at\"] = now\n            golden[\"openvpn_error\"] = node.get(\"openvpn_error\", \"OpenVPN 连接失败\")\n            golden[\"cooldown_until\"] = now + delay\n    if golden is not None and golden is not node:\n        save_golden_nodes()\n    return count\n\n\ndef mark_connect_success(node: dict) -> None:\n    now = time.time()\n    with probe_lock:\n        node[\"tunnel_ok\"] = True\n        node[\"tunnel_at\"] = now\n        node[\"probe_ok\"] = True\n        node[\"probe_at\"] = now\n        node[\"probe_fail\"] = 0\n        node[\"dead\"] = False\n        node[\"openvpn_fail_count\"] = 0\n        node[\"openvpn_fail_at\"] = 0\n        node[\"openvpn_error\"] = \"\"\n        node[\"cooldown_until\"] = 0\n\n\ndef node_rank(node: dict) -> int:\n    \"\"\"0 = 隧道已验证；1 = TCP 可达；2 = 未探测；3 = 失败冷却。\"\"\"\n    if openvpn_cooling(node):\n        return 3\n    if node.get(\"tunnel_ok\") or node.get(\"speed_ok\"):\n        return 0\n    if node.get(\"probe_ok\"):\n        return 1\n    return 2\n\n\ndef node_failure_count(node: dict) -> int:\n    try:\n        return max(\n            0,\n            int(node.get(\"openvpn_fail_count\", 0) or 0) + int(node.get(\"probe_fail\", 0) or 0),\n        )\n    except (TypeError, ValueError):\n        return 0\n\n\ndef node_failure_tier(node: dict) -> int:\n    \"\"\"稳定性分层：0=无失败，1=失败一次，2=失败 2~3 次，3=失败更多。\"\"\"\n    failures = node_failure_count(node)\n    if failures <= 0:\n        return 0\n    if failures == 1:\n        return 1\n    if failures <= 3:\n        return 2\n    return 3\n\n\ndef node_speed_score(node: dict) -> float:\n    \"\"\"速度分：持续测速 Mbps，复测周期内不打折，之后缓慢衰减（下限 50%）。\"\"\"\n    try:\n        speed = max(0.0, float(node.get(\"speed_mbps\", 0) or 0))\n    except (TypeError, ValueError):\n        speed = 0.0\n    age = max(0.0, time.time() - float(node.get(\"speed_checked_at\", 0) or 0))\n    freshness = max(\n        0.5,\n        1.0 - max(0.0, age - ONBOARDING_RETEST_SECONDS) / (24 * 3600),\n    )\n    return min(200.0, speed) * freshness\n\n\ndef node_score(node: dict) -> float:\n    \"\"\"稳定性优先、速度其次：失败次数作为稳定性惩罚，速度线性计分，延迟只做轻微修正。\"\"\"\n    try:\n        latency = max(1, int(node.get(\"probe_ms\") or node.get(\"ping\") or 9999))\n    except (TypeError, ValueError):\n        latency = 9999\n    failures = node_failure_count(node)\n    try:\n        ratio = float(node.get(\"fine_ratio\", 1.0) or 1.0)\n    except (TypeError, ValueError):\n        ratio = 1.0\n    ratio = max(0.0, min(1.0, ratio))\n    stability = max(0.1, 1.0 - min(0.9, failures * 0.3)) * (0.5 + 0.5 * ratio)\n    speed_part = node_speed_score(node) * stability\n    latency_part = min(10.0, 1000.0 / latency)\n    return speed_part + latency_part\n\n\ndef auto_sort_key(node: dict) -> tuple:\n    \"\"\"自动调度：资格/稳定性分层优先，再按综合评分（速度为主）、延迟和 IP 排序。\"\"\"\n    try:\n        latency = int(node.get(\"probe_ms\") or node.get(\"ping\") or 9999)\n    except (TypeError, ValueError):\n        latency = 9999\n    return (\n        node_rank(node),\n        node_failure_tier(node),\n        -node_score(node),\n        latency,\n        str(node.get(\"ip\", \"\")),\n    )\n\n\ndef node_state(node: dict) -> str:\n    if node.get(\"dead\"):\n        return \"dead\"\n    if openvpn_cooling(node):\n        return \"openvpn_failed\"\n    if node.get(\"tunnel_ok\") or node.get(\"speed_ok\"):\n        return \"available\"\n    if int(node.get(\"probe_at\", 0) or 0) == 0:\n        return \"pending\"\n    return \"pending\"\n\n\ndef parse_remote(config_text: str) -> tuple[str, int, str]:\n    host, port, proto = \"\", 443, \"tcp\"\n    for raw_line in (config_text or \"\").splitlines():\n        line = raw_line.strip()\n        if not line or line.startswith((\"#\", \";\")):\n            continue\n        low = line.lower()\n        if low.startswith(\"remote \"):\n            parts = line.split()\n            if len(parts) >= 2:\n                host = parts[1]\n            if len(parts) >= 3 and parts[2].isdigit() and 1 <= int(parts[2]) <= 65535:\n                port = int(parts[2])\n            if len(parts) >= 4:\n                proto = parts[3].lower()\n        elif low.startswith(\"proto \"):\n            parts = line.split()\n            if len(parts) >= 2:\n                proto = parts[1].lower()\n    return host, port, proto\n\n\ndef tcp_probe(host: str, port: int, timeout: float = PROBE_TIMEOUT) -> int | None:\n    \"\"\"TCP 握手探测，成功返回毫秒延迟，失败返回 None。\"\"\"\n    started = time.time()\n    sock = None\n    try:\n        sock = socket.create_connection((host, port), timeout=timeout)\n        return max(1, int((time.time() - started) * 1000))\n    except OSError:\n        return None\n    finally:\n        if sock is not None:\n            try:\n                sock.close()\n            except OSError:\n                pass\n\n\ndef find_node(ip: str) -> dict | None:\n    with reservoir_lock:\n        node = global_node_reservoir.get(ip)\n    if node is not None:\n        return node\n    with golden_lock:\n        node = golden_nodes.get(ip)\n    if node is not None:\n        return node\n    # 黑名单节点仍保留配置，便于测速与解除后回池\n    with blacklist_lock:\n        return blacklist_nodes.get(ip)\n\n\ndef all_nodes() -> list[dict]:\n    with reservoir_lock:\n        primary = list(global_node_reservoir.values())\n    with golden_lock:\n        extra = list(golden_nodes.values())\n    merged: dict[str, dict] = {}\n    for node in primary + extra:\n        ip = node.get(\"ip\")\n        if ip and ip not in merged:\n            merged[ip] = node\n    return list(merged.values())\n\n\n# ---------------------------------------------------------------------------\n#  黄金备用池\n# ---------------------------------------------------------------------------\nSCREEN_STATE_DEFAULTS: dict[str, object] = {\n    \"screen_stage\": \"new\",      # new / coarse_ok / golden\n    \"golden_ok\": False,\n    \"coarse_ok\": False,\n    \"coarse_mbps\": 0.0,\n    \"coarse_at\": 0.0,\n    \"fine_mbps\": 0.0,\n    \"fine_min_mbps\": 0.0,\n    \"fine_samples\": 0,\n    \"fine_ratio\": 0.0,\n    \"fine_at\": 0.0,\n    \"legacy_coarse\": False,\n    \"observe_only\": False,\n    \"live_speed_mbps\": 0.0,\n    \"live_speed_at\": 0.0,\n}\n\nGOLDEN_SYNC_FIELDS = list(SCREEN_STATE_DEFAULTS.keys()) + [\n    \"probe_ok\",\n    \"probe_ms\",\n    \"probe_at\",\n    \"probe_fail\",\n    \"tunnel_ok\",\n    \"tunnel_at\",\n    \"openvpn_fail_count\",\n    \"openvpn_fail_at\",\n    \"openvpn_error\",\n    \"cooldown_until\",\n    \"speed_status\",\n    \"speed_ok\",\n    \"speed_mbps\",\n    \"speed_bytes\",\n    \"speed_elapsed_ms\",\n    \"speed_checked_at\",\n    \"speed_error\",\n    \"dead\",\n]\n\n\ndef load_golden_nodes() -> None:\n    global golden_nodes\n    try:\n        if GOLDEN_NODES_FILE.exists():\n            with open(GOLDEN_NODES_FILE, \"r\") as fh:\n                raw = json.load(fh)\n            if not isinstance(raw, dict):\n                raw = {}\n            normalized: dict[str, dict] = {}\n            migrated = False\n            for ip, item in raw.items():\n                if not isinstance(item, dict):\n                    continue\n                node = dict(item)\n                legacy = \"golden_ok\" not in node\n                for key, value in SCREEN_STATE_DEFAULTS.items():\n                    node.setdefault(key, value)\n                if legacy:\n                    # 旧版黄金池没有走“粗筛→待选→细筛”流程，不能直接信任；\n                    # 有历史测速记录的降级为待选粗筛候选，等待细筛重新认证。\n                    had_speed = bool(node.get(\"speed_ok\")) and bool(node.get(\"probe_ok\"))\n                    old_speed = float(node.get(\"speed_mbps\", 0) or 0)\n                    old_at = float(node.get(\"speed_checked_at\", 0) or 0)\n                    node.update(\n                        {\n                            \"screen_stage\": \"coarse_ok\" if had_speed else \"new\",\n                            \"golden_ok\": False,\n                            \"coarse_ok\": had_speed,\n                            \"coarse_mbps\": old_speed if had_speed else 0.0,\n                            \"coarse_at\": old_at if had_speed else 0.0,\n                            \"legacy_coarse\": had_speed,\n                            \"speed_ok\": False,\n                            \"tunnel_ok\": False,\n                            \"speed_status\": \"coarse_ok\" if had_speed else \"new\",\n                            \"fine_mbps\": 0.0,\n                            \"fine_min_mbps\": 0.0,\n                            \"fine_samples\": 0,\n                            \"fine_ratio\": 0.0,\n                            \"fine_at\": 0.0,\n                        }\n                    )\n                    migrated = True\n                normalized[str(ip)] = node\n            golden_nodes = normalized\n            if migrated:\n                save_golden_nodes()\n            golden_count = sum(1 for node in golden_nodes.values() if node.get(\"golden_ok\"))\n            log(\n                f\"[*] 📥 成功加载【黄金备用池】，当前认证黄金节点 {golden_count} 个，\"\n                f\"历史待复核/候选 {len(golden_nodes) - golden_count} 个\"\n            )\n    except Exception:\n        pass\n\n\ndef save_golden_nodes() -> None:\n    try:\n        with open(GOLDEN_NODES_FILE, \"w\") as fh:\n            json.dump(golden_nodes, fh)\n    except Exception:\n        pass\n\n\ndef add_golden_node(node: dict) -> None:\n    with golden_lock:\n        existing = golden_nodes.get(node[\"ip\"], {})\n        record = {\n            \"ip\": node[\"ip\"],\n            \"country\": node[\"country\"],\n            \"config\": node[\"config\"],\n            \"ping\": node.get(\"ping\", 9999),\n            \"port\": node.get(\"port\", existing.get(\"port\", 0)),\n            \"proto\": node.get(\"proto\", existing.get(\"proto\", \"tcp\")),\n            \"probe_ok\": node.get(\"probe_ok\", existing.get(\"probe_ok\", True)),\n            \"probe_ms\": node.get(\"probe_ms\", existing.get(\"probe_ms\", 0)),\n            \"probe_at\": node.get(\"probe_at\", existing.get(\"probe_at\", 0)),\n            \"probe_fail\": node.get(\"probe_fail\", existing.get(\"probe_fail\", 0)),\n            \"tunnel_ok\": node.get(\"tunnel_ok\", existing.get(\"tunnel_ok\", True)),\n            \"openvpn_fail_count\": node.get(\"openvpn_fail_count\", existing.get(\"openvpn_fail_count\", 0)),\n            \"openvpn_fail_at\": node.get(\"openvpn_fail_at\", existing.get(\"openvpn_fail_at\", 0)),\n            \"openvpn_error\": node.get(\"openvpn_error\", existing.get(\"openvpn_error\", \"\")),\n            \"cooldown_until\": node.get(\"cooldown_until\", existing.get(\"cooldown_until\", 0)),\n            \"speed_status\": node.get(\"speed_status\", existing.get(\"speed_status\", \"new\")),\n            \"speed_ok\": node.get(\"speed_ok\", existing.get(\"speed_ok\", False)),\n            \"speed_mbps\": node.get(\"speed_mbps\", existing.get(\"speed_mbps\", 0.0)),\n            \"speed_bytes\": node.get(\"speed_bytes\", existing.get(\"speed_bytes\", 0)),\n            \"speed_elapsed_ms\": node.get(\"speed_elapsed_ms\", existing.get(\"speed_elapsed_ms\", 0)),\n            \"speed_checked_at\": node.get(\"speed_checked_at\", existing.get(\"speed_checked_at\", 0)),\n            \"speed_error\": node.get(\"speed_error\", existing.get(\"speed_error\", \"\")),\n            \"dead\": False,\n            \"added_at\": time.time(),\n        }\n        for key, default in SCREEN_STATE_DEFAULTS.items():\n            record[key] = node.get(key, existing.get(key, default))\n        golden_nodes[node[\"ip\"]] = record\n    save_golden_nodes()\n\n\ndef save_blacklist_nodes() -> None:\n    try:\n        with open(BLACKLIST_FILE, \"w\") as fh:\n            json.dump({ip: {\"config\": node.get(\"config\", \"\"), \"country\": node.get(\"country\", \"??\"), \"ping\": node.get(\"ping\", 9999)} for ip, node in blacklist_nodes.items()}, fh)\n    except Exception:\n        pass\n\n\ndef load_blacklist_nodes() -> None:\n    try:\n        if not BLACKLIST_FILE.exists():\n            return\n        with open(BLACKLIST_FILE, \"r\") as fh:\n            data = json.load(fh)\n        if not isinstance(data, dict):\n            return\n        with blacklist_lock:\n            for ip, item in data.items():\n                if not isinstance(item, dict) or not item.get(\"config\"):\n                    continue\n                blacklist_nodes[str(ip)] = {\n                    \"ip\": str(ip),\n                    \"country\": str(item.get(\"country\") or \"??\"),\n                    \"config\": str(item.get(\"config\") or \"\"),\n                    \"ping\": int(item.get(\"ping\", 9999) or 9999),\n                    \"speed_ok\": False,\n                    \"speed_status\": \"failed\",\n                }\n                blacklisted_ips.add(str(ip))\n        log(f\"[*] 📋 已加载本地黑名单 {len(blacklist_nodes)} 个节点\")\n    except Exception:\n        pass\n\n\ndef save_speed_rejected() -> None:\n    try:\n        with speed_reject_lock:\n            payload = dict(speed_rejected)\n        with open(SPEED_REJECT_FILE, \"w\") as fh:\n            json.dump(payload, fh)\n    except Exception:\n        pass\n\n\ndef load_speed_rejected() -> None:\n    try:\n        if not SPEED_REJECT_FILE.exists():\n            return\n        with open(SPEED_REJECT_FILE, \"r\") as fh:\n            data = json.load(fh)\n        if not isinstance(data, dict):\n            return\n        now = time.time()\n        with speed_reject_lock:\n            for ip, expire in data.items():\n                try:\n                    if float(expire) > now:\n                        speed_rejected[str(ip)] = float(expire)\n                except (TypeError, ValueError):\n                    continue\n        log(f\"[*] 🗑️ 已加载测速不合格名单 {len(speed_rejected)} 个节点\")\n    except Exception:\n        pass\n\n\ndef is_speed_rejected(ip: str) -> bool:\n    now = time.time()\n    with speed_reject_lock:\n        expire = speed_rejected.get(ip, 0)\n        if expire and expire <= now:\n            speed_rejected.pop(ip, None)\n            return False\n        return ip in speed_rejected\n\n\ndef reject_speed_failed(\n    ip: str,\n    error: str,\n    country: str = \"??\",\n    cooldown: float | None = None,\n) -> None:\n    \"\"\"粗筛/细筛不合格：短暂冷却，保留来源配置，过期后重新走粗筛→细筛。\"\"\"\n    if not ip:\n        return\n    cooldown_seconds = ONBOARDING_REJECT_SECONDS if cooldown is None else max(0.0, float(cooldown))\n    expire = time.time() + cooldown_seconds\n    with speed_reject_lock:\n        speed_rejected[ip] = expire\n    save_speed_rejected()\n    fields = {\n        \"screen_stage\": \"new\",\n        \"golden_ok\": False,\n        \"coarse_ok\": False,\n        \"observe_only\": False,\n        \"speed_ok\": False,\n        \"speed_status\": \"failed\",\n        \"speed_error\": str(error or \"测速失败\")[:180],\n        \"cooldown_until\": expire,\n        \"tunnel_ok\": False,\n    }\n    with reservoir_lock:\n        node = global_node_reservoir.get(ip)\n        if node is not None:\n            node.update(fields)\n    with golden_lock:\n        gold = golden_nodes.get(ip)\n        if gold is not None:\n            gold.update(fields)\n            changed = True\n        else:\n            changed = False\n    if changed:\n        save_golden_nodes()\n    # 不再写入全局黑名单；测速失败只代表当前时刻质量差，不代表节点永久不可用。\n\n\ndef remove_golden_node(ip: str) -> None:\n    with golden_lock:\n        golden_nodes.pop(ip, None)\n    save_golden_nodes()\n\n\n# ---------------------------------------------------------------------------\n#  配置\n# ---------------------------------------------------------------------------\ndef fetch_config() -> dict:\n    req = urllib.request.Request(f\"{C2_URL}/api/config\", headers=get_c2_headers())\n    with urllib.request.urlopen(req, timeout=10) as res:\n        return json.loads(res.read().decode(\"utf-8\"))\n\n\ndef reset_probe_scope(country: str) -> int:\n    \"\"\"强制重测：把命中范围的节点探测状态清空，交给 verify_loop 重新排队。\"\"\"\n    count = 0\n    with reservoir_lock:\n        nodes = list(global_node_reservoir.values())\n    with golden_lock:\n        nodes += list(golden_nodes.values())\n    with probe_lock:\n        for node in nodes:\n            if country and node.get(\"country\") != country:\n                continue\n            node[\"probe_at\"] = 0\n            node[\"probe_fail\"] = 0\n            node[\"probe_ok\"] = False\n            node[\"dead\"] = False\n            node[\"tunnel_ok\"] = False\n            node[\"openvpn_fail_count\"] = 0\n            node[\"openvpn_fail_at\"] = 0\n            node[\"openvpn_error\"] = \"\"\n            node[\"cooldown_until\"] = 0\n            count += 1\n    return count\n\n\ndef load_persisted_port() -> None:\n    \"\"\"端口变更后需要重启服务，重启时必须记住上一次生效的端口，否则会无限重启。\"\"\"\n    global BASE_PROXY_PORT\n    try:\n        if PORT_FILE.exists():\n            value = int(PORT_FILE.read_text().strip())\n            if 1 <= value <= 65535:\n                BASE_PROXY_PORT = value\n    except Exception:\n        pass\n\n\ndef load_command_state() -> None:\n    \"\"\"载入已处理的面板指令时间戳，避免每次重启把历史「强制刷新」重放一遍。\"\"\"\n    global verify_cmd, last_active_slot_cmd_at, last_switch_timestamps\n    state = None\n    try:\n        if COMMAND_STATE_FILE.exists():\n            parsed = json.loads(COMMAND_STATE_FILE.read_text())\n            if isinstance(parsed, dict):\n                state = parsed\n    except Exception:\n        state = None\n    if state is None:\n        # 首次落盘：以当前时间为基线，跳过升级前遗留在 D1 的旧指令\n        now_ms = int(time.time() * 1000)\n        state = {\n            \"verify_at\": now_ms,\n            \"active_slot_at\": now_ms,\n            \"force_switch\": {str(slot): now_ms for slot in range(MAX_CONCURRENT_NODES)},\n        }\n    verify_cmd[\"at\"] = int(state.get(\"verify_at\") or 0)\n    last_active_slot_cmd_at = int(state.get(\"active_slot_at\") or 0)\n    force_switch = state.get(\"force_switch\") or {}\n    if isinstance(force_switch, dict):\n        for key, value in force_switch.items():\n            try:\n                last_switch_timestamps[int(key)] = int(value)\n            except (TypeError, ValueError):\n                pass\n    _write_command_state()\n\n\ndef _write_command_state() -> None:\n    state = {\n        \"verify_at\": int(verify_cmd.get(\"at\", 0)),\n        \"active_slot_at\": int(last_active_slot_cmd_at),\n        \"force_switch\": {str(key): int(value) for key, value in last_switch_timestamps.items()},\n    }\n    try:\n        tmp = COMMAND_STATE_FILE.with_name(COMMAND_STATE_FILE.name + \".new\")\n        tmp.write_text(json.dumps(state))\n        os.replace(tmp, COMMAND_STATE_FILE)\n    except Exception:\n        pass\n\n\ndef save_command_state() -> None:\n    with _command_state_lock:\n        _write_command_state()\n\n\ndef apply_config(data: dict) -> None:\n    global dynamic_slot_map, control_mode, manual_node_ip, youtube_check_enabled\n    global config_fetch_interval, heartbeat_interval, BASE_PROXY_PORT, verify_cmd, probe_interval\n    global self_update_enabled, last_active_slot_cmd_at\n    global observe_countries\n\n    if \"proxy_port\" in data:\n        new_port = int(data[\"proxy_port\"])\n        if 1 <= new_port <= 65535 and new_port != BASE_PROXY_PORT:\n            log(f\"[*] 检测到监听端口变更 {BASE_PROXY_PORT} -> {new_port}，准备重启服务...\")\n            try:\n                PORT_FILE.write_text(str(new_port))\n            except Exception:\n                pass\n            BASE_PROXY_PORT = new_port\n            os._exit(0)\n\n    new_mode = \"manual\" if data.get(\"mode\") == \"manual\" else \"auto\"\n    new_manual_node_ip = str(data.get(\"manual_node_ip\", \"\")).strip()\n    mode_changed = new_mode != control_mode or (\n        new_mode == \"manual\" and new_manual_node_ip != manual_node_ip\n    )\n    control_mode = new_mode\n    manual_node_ip = new_manual_node_ip\n    if \"observe_countries\" in data:\n        raw_observe = data.get(\"observe_countries\")\n        if isinstance(raw_observe, str):\n            raw_observe = raw_observe.replace(\",\", \" \").split()\n        if isinstance(raw_observe, list):\n            parsed_observe: list[str] = []\n            for item in raw_observe:\n                code = str(item or \"\").strip().upper()\n                if len(code) == 2 and code.isalpha() and code not in parsed_observe:\n                    parsed_observe.append(code)\n            observe_countries = parsed_observe\n    youtube_check_enabled = data.get(\"youtube_check\", False) is True\n    config_fetch_interval = max(5, min(3600, int(data.get(\"config_fetch_interval\", 15))))\n    heartbeat_interval = max(10, min(3600, int(data.get(\"heartbeat_interval\", 30))))\n    probe_interval = max(30, min(3600, int(data.get(\"probe_interval\", 300))))\n    self_update_enabled = data.get(\"self_update\", True) is not False\n\n    cmd = data.get(\"verify_cmd\") or {}\n    cmd_at = int(cmd.get(\"at\") or 0)\n    cmd_country = str(cmd.get(\"country\") or \"\").upper()\n    if cmd_at > int(verify_cmd.get(\"at\", 0)):\n        verify_cmd = {\"at\": cmd_at, \"country\": cmd_country}\n        reset_count = reset_probe_scope(cmd_country)\n        scope = cmd_country or \"全部地区\"\n        log(f\"[*] ⚡ 收到面板【强制可用性检测】指令（{scope}），已重置 {reset_count} 个节点的探测状态\")\n        save_command_state()\n\n    slot_cmd = data.get(\"active_slot_cmd\") or {}\n    slot_cmd_at = int(slot_cmd.get(\"at\") or 0)\n    slot_cmd_slot = int(slot_cmd.get(\"slot\") or 0)\n    slot_cmd_server = str(slot_cmd.get(\"server_ip\") or \"\")\n    if slot_cmd_at > last_active_slot_cmd_at and (not slot_cmd_server or slot_cmd_server == public_ip):\n        last_active_slot_cmd_at = slot_cmd_at\n        save_command_state()\n        with pool_lock:\n            target_info = pool.get(slot_cmd_slot)\n            target_ready = bool(target_info and target_info.get(\"process\") and target_info[\"process\"].poll() is None)\n        if target_ready:\n            set_active_slot(slot_cmd_slot)\n            log(f\"[*] ⚡ 收到面板【手动切换当前出口】指令：切换到 tun{slot_cmd_slot}\")\n            record_ip_change(\"手动切换\", f\"面板指令切换到 tun{slot_cmd_slot}\")\n        else:\n            log(f\"[-] 面板请求切换到 tun{slot_cmd_slot}，但该槽位尚无有效隧道\")\n\n    if \"slot_map\" in data:\n        raw_map = {int(k): str(v).upper() for k, v in data.get(\"slot_map\", {}).items() if str(k).isdigit()}\n        new_map = dict(raw_map)\n        # 面板只维护主线路国家时，备用线路自动跟随同一地区，保证故障切换后地区不变\n        if MAX_CONCURRENT_NODES > 1 and 0 in raw_map and 1 not in raw_map:\n            new_map[1] = raw_map[0]\n        force_switch = {int(k): int(v) for k, v in data.get(\"force_switch\", {}).items() if str(k).isdigit()}\n    else:\n        new_map = {int(k): str(v).upper() for k, v in data.items() if str(k).isdigit()}\n        force_switch = {}\n\n    to_terminate: list = []\n    with pool_lock:\n        for slot, desired_country in new_map.items():\n            if slot >= MAX_CONCURRENT_NODES:\n                continue\n            dynamic_slot_map[slot] = desired_country\n            info = pool[slot]\n            cmd_ts = force_switch.get(slot, 0)\n            should_switch = False\n            if cmd_ts > last_switch_timestamps[slot]:\n                last_switch_timestamps[slot] = cmd_ts\n                should_switch = True\n                save_command_state()\n                log(\"[*] ⚡ 接收到面板手动干预指令：强制刷新单端口网络层 IP！\")\n                record_ip_change(\"强制刷新\", f\"tun{slot} 断开旧节点 {info.get('ip') or '--'}，准备重新分配\")\n            if info[\"process\"] and info[\"process\"].poll() is None:\n                current_country = info.get(\"country\", \"\")\n                # 手动模式下手动节点由 IP 指定，不与「当前区域策略」的国家做比较\n                country_changed = bool(current_country and current_country != desired_country) and control_mode != \"manual\"\n                if country_changed or should_switch or mode_changed:\n                    if not should_switch:\n                        log(f\"[*] 策略变更触发：需要从 {current_country} 切换到 {desired_country}，正在掐断旧连接...\")\n                    if info[\"ip\"]:\n                        add_to_blacklist(info[\"ip\"], info[\"country\"], reason=\"manual\", duration=60)\n                    to_terminate.append(info[\"process\"])\n    # 阻塞的 terminate/wait 放到锁外，避免卡住看门狗（它也要拿 pool_lock）\n    for process in to_terminate:\n        try:\n            process.terminate()\n            process.wait(timeout=2)\n        except Exception:\n            process.kill()\n\n\ndef local_script_hashes() -> dict[str, str]:\n    \"\"\"本地脚本 sha256（按 mtime+size 缓存，正常周期几乎 0 开销）。\"\"\"\n    hashes: dict[str, str] = {}\n    for key, name in SCRIPT_FILES.items():\n        path = WORKSPACE / name\n        try:\n            stat = path.stat()\n        except OSError:\n            hashes[key] = \"\"\n            continue\n        cached = _script_hash_cache.get(name)\n        if cached and cached[0] == stat.st_mtime and cached[1] == stat.st_size:\n            hashes[key] = cached[2]\n            continue\n        try:\n            digest = hashlib.sha256(path.read_bytes()).hexdigest()\n        except OSError:\n            hashes[key] = \"\"\n            continue\n        _script_hash_cache[name] = (stat.st_mtime, stat.st_size, digest)\n        hashes[key] = digest\n    return hashes\n\n\ndef pending_script_updates(scripts: dict) -> list[str]:\n    local = local_script_hashes()\n    pending: list[str] = []\n    for key in SCRIPT_FILES:\n        remote = str(scripts.get(key) or \"\").lower()\n        if remote and remote != local.get(key):\n            pending.append(key)\n    return pending\n\n\ndef download_script(name: str, expected: str = \"\") -> bytes:\n    \"\"\"带版本号下载：?v=<sha> 保证绕过任何中间缓存，拿到的一定是目标版本。\"\"\"\n    suffix = f\"?v={expected}\" if expected else \"\"\n    req = urllib.request.Request(f\"{C2_URL}/scripts/{name}{suffix}\", headers=get_c2_headers())\n    with urllib.request.urlopen(req, timeout=20) as res:\n        data = res.read()\n    if not data.startswith(b\"#!/usr/bin/env python3\"):\n        raise ValueError(f\"{name} 内容异常\")\n    # 先做语法检查，坏脚本绝不落盘\n    compile(data.decode(\"utf-8\"), name, \"exec\")\n    if expected:\n        actual = hashlib.sha256(data).hexdigest()\n        if actual != expected:\n            raise ValueError(f\"{name} 哈希校验失败（{actual[:12]} != {expected[:12]}）\")\n    return data\n\n\ndef restart_service() -> None:\n    os._exit(0)\n\n\ndef apply_script_update(scripts: dict) -> bool:\n    \"\"\"哈希不一致才下载；下载后校验哈希 + 语法，失败自动回滚。\"\"\"\n    global _update_failed_at, _last_update_check, _last_update_at\n    _last_update_check = time.time()\n    if not self_update_enabled:\n        return False\n    if not isinstance(scripts, dict) or not scripts:\n        return False\n\n    pending = pending_script_updates(scripts)\n    if not pending:\n        return False\n\n    now = time.time()\n    if now - _update_failed_at < SCRIPT_UPDATE_RETRY_SECONDS:\n        return False\n\n    log(f\"[*] 检测到脚本更新：{', '.join(pending)}，开始下载...\")\n    downloaded: dict[str, bytes] = {}\n    try:\n        for key in pending:\n            expected = str(scripts.get(key) or \"\").lower()\n            downloaded[SCRIPT_FILES[key]] = download_script(SCRIPT_FILES[key], expected)\n    except Exception as exc:\n        _update_failed_at = time.time()\n        log(f\"[!] 脚本下载/校验失败，保持旧版本：{exc}\")\n        return False\n\n    backups: dict[str, bytes] = {}\n    try:\n        for name, data in downloaded.items():\n            path = WORKSPACE / name\n            if path.exists():\n                backups[name] = path.read_bytes()\n            tmp = path.with_name(path.name + \".new\")\n            tmp.write_bytes(data)\n            os.replace(tmp, path)\n        # 落盘后再校验一遍，避免只替换了一半\n        for name in downloaded:\n            compile((WORKSPACE / name).read_text(encoding=\"utf-8\"), name, \"exec\")\n    except Exception as exc:\n        for name, data in backups.items():\n            try:\n                (WORKSPACE / name).write_bytes(data)\n            except OSError:\n                pass\n        _script_hash_cache.clear()\n        _update_failed_at = time.time()\n        log(f\"[!] 脚本更新失败，已回滚：{exc}\")\n        return False\n\n    _script_hash_cache.clear()\n    _last_update_at = time.time()\n    log(\"[+] 脚本已更新，重启服务生效（下次启动不会再重复下载）\")\n    time.sleep(0.3)\n    restart_service()\n    return True\n\n\ndef script_snapshot() -> dict:\n    \"\"\"随心跳上报，面板据此显示 agent 脚本版本是否与面板一致。\"\"\"\n    local = local_script_hashes()\n    return {\n        \"manager\": local.get(\"manager\", \"\")[:12],\n        \"proxy\": local.get(\"proxy\", \"\")[:12],\n        \"self_update\": bool(self_update_enabled),\n        \"checked_at\": int(_last_update_check * 1000),\n        \"updated_at\": int(_last_update_at * 1000),\n    }\n\n\n# ---------------------------------------------------------------------------\n#  强制可用性探测\n# ---------------------------------------------------------------------------\ndef probe_node(node: dict) -> None:\n    host, port, proto = parse_remote(node.get(\"config\", \"\"))\n    target = host or node.get(\"ip\", \"\")\n    ports: list[int] = []\n    for candidate_port in (port, 443, 1194):\n        if candidate_port and candidate_port not in ports:\n            ports.append(candidate_port)\n\n    latency: int | None = None\n    used_port = port\n    for candidate_port in ports:\n        ms = tcp_probe(target, candidate_port)\n        if ms is not None:\n            latency = ms\n            used_port = candidate_port\n            break\n\n    now = time.time()\n    if latency is not None:\n        with probe_lock:\n            node[\"probe_at\"] = now\n            node[\"port\"] = used_port\n            node[\"proto\"] = proto\n            node[\"probe_ok\"] = True\n            node[\"probe_ms\"] = latency\n            node[\"probe_fail\"] = 0\n            node[\"dead\"] = False\n        return\n\n    # 隧道实测通过的节点不因 TCP 探测失败被判死（可能是纯 UDP 节点）\n    with probe_lock:\n        node[\"probe_at\"] = now\n        node[\"port\"] = used_port\n        node[\"proto\"] = proto\n        if node.get(\"tunnel_ok\") and not node.get(\"dead\"):\n            # 隧道已验证：TCP 抖动不代表不可用，保留 probe_ok 以免被踢出调度池\n            node[\"probe_ok\"] = True\n            node[\"probe_fail\"] = 0\n            node[\"dead\"] = False\n            return\n        node[\"probe_ok\"] = False\n        node[\"probe_ms\"] = 0\n        node[\"probe_fail\"] = int(node.get(\"probe_fail\", 0)) + 1\n        node[\"dead\"] = node[\"probe_fail\"] >= PROBE_MAX_FAIL\n\n\ndef needs_probe(node: dict, now: float) -> bool:\n    last = float(node.get(\"probe_at\", 0) or 0)\n    if last <= 0:\n        return True\n    if node.get(\"dead\"):\n        return now - last > PROBE_DEAD_RETRY_SECONDS\n    if node.get(\"probe_ok\"):\n        # 面板可配置的复检周期：让池子里的节点保持\"新鲜\"\n        return now - last > max(30, probe_interval)\n    return now - last > PROBE_RETRY_SECONDS\n\n\ndef verify_worker() -> None:\n    while True:\n        try:\n            ip = probe_queue.get(timeout=1)\n        except queue.Empty:\n            continue\n        try:\n            node = find_node(ip)\n            if node is None:\n                continue\n            probe_node(node)\n            with verify_lock:\n                verify_state[\"checked\"] += 1\n                if node.get(\"probe_ok\"):\n                    verify_state[\"pass\"] += 1\n                verify_state[\"last_at\"] = time.time()\n        finally:\n            with verify_lock:\n                queued_ips.discard(ip)\n            probe_queue.task_done()\n\n\ndef verify_loop() -> None:\n    while True:\n        now = time.time()\n\n        # 本地代理拦截自检：连 TEST-NET-1 都能通，说明本机 TCP 探测不可信\n        if now - float(probe_guard.get(\"checked_at\", 0) or 0) > 300:\n            probe_guard[\"checked_at\"] = now\n            intercepted = tcp_probe(PROBE_GUARD_TARGET[0], PROBE_GUARD_TARGET[1], 0.8) is not None\n            if intercepted and not probe_guard.get(\"intercepted\"):\n                log(\"[!] 警告：本机 TCP 探测疑似被本地代理/透明转发拦截，可用性数据仅供参考！\")\n            probe_guard[\"intercepted\"] = intercepted\n\n        nodes = all_nodes()\n        pending = [node for node in nodes if node.get(\"ip\") and needs_probe(node, now)]\n\n        targets = set(dynamic_slot_map.values())\n        pending.sort(\n            key=lambda node: (\n                0 if node.get(\"country\") in targets else 1,\n                int(node.get(\"probe_fail\", 0) or 0),\n                int(node.get(\"ping\", 9999) or 9999),\n            )\n        )\n\n        with verify_lock:\n            verify_state[\"running\"] = bool(pending)\n            verify_state[\"total\"] = len(pending)\n            verify_state[\"last_at\"] = now\n            if not pending:\n                if verify_state[\"checked\"]:\n                    verify_state[\"last_full_at\"] = now\n                verify_state[\"checked\"] = 0\n                verify_state[\"pass\"] = 0\n\n        queued_now = 0\n        for node in pending:\n            if queued_now >= VERIFY_BATCH:\n                break\n            ip = node.get(\"ip\", \"\")\n            with verify_lock:\n                if ip in queued_ips:\n                    continue\n                queued_ips.add(ip)\n            probe_queue.put(ip)\n            queued_now += 1\n\n        time.sleep(3)\n\n\n# ---------------------------------------------------------------------------\n#  抓取 / 路由 / 连接\n# ---------------------------------------------------------------------------\ndef setup_env() -> None:\n    CONFIG_DIR.mkdir(parents=True, exist_ok=True)\n    sys.stdout = BoundedTee(sys.__stdout__, MANAGER_LOG_FILE)\n    sys.stderr = BoundedTee(sys.__stderr__, MANAGER_LOG_FILE)\n    if not AUTH_FILE.exists():\n        AUTH_FILE.write_text(\"vpn\\nvpn\\n\")\n        AUTH_FILE.chmod(0o600)\n    load_golden_nodes()\n    load_blacklist_nodes()\n    load_speed_rejected()\n\n\ndef harvest_snapshot_nodes() -> list[dict]:\n    global _cached_snapshot, _last_harvest_time\n    if time.time() - _last_harvest_time < 300 and _cached_snapshot:\n        return _cached_snapshot\n\n    try:\n        req = urllib.request.Request(API_URL, headers={\"User-Agent\": \"Mozilla/5.0\"})\n        with urllib.request.urlopen(req, timeout=15) as res:\n            text = res.read().decode(\"utf-8\", errors=\"replace\")\n        lines = [line for line in text.splitlines() if line and not line.startswith(\"*\")]\n        if lines and lines[0].startswith(\"#\"):\n            lines[0] = lines[0][1:]\n        nodes: list[dict] = []\n        for row in csv.DictReader(lines):\n            ip = row.get(\"IP\")\n            if not ip or not row.get(\"OpenVPN_ConfigData_Base64\"):\n                continue\n            raw_ping = row.get(\"Ping\", \"\")\n            config = base64.b64decode(row[\"OpenVPN_ConfigData_Base64\"]).decode(\"utf-8\", errors=\"replace\")\n            host, port, proto = parse_remote(config)\n            nodes.append(\n                {\n                    \"ip\": ip,\n                    \"ping\": int(raw_ping) if str(raw_ping).isdigit() else 9999,\n                    \"country\": row.get(\"CountryShort\", \"\").upper(),\n                    \"config\": config,\n                    \"host\": host,\n                    \"port\": port,\n                    \"proto\": proto,\n                    \"harvested_at\": time.time(),\n                }\n            )\n        if nodes:\n            # 保留上一次抓取中尚未过期的节点，防止公共源瞬时缩容时整个池子被替换掉。\n            # 新快照覆盖同 IP 的旧配置；旧节点交给 maintain_pool 的 3 小时清理策略淘汰。\n            merged = {str(item.get(\"ip\")): item for item in _cached_snapshot if item.get(\"ip\")}\n            for item in nodes:\n                merged[str(item[\"ip\"])] = item\n            _cached_snapshot = list(merged.values())[:5000]\n            _last_harvest_time = time.time()\n        return _cached_snapshot\n    except Exception:\n        return _cached_snapshot\n\n\ndef setup_routing(slot: int) -> None:\n    dev, table = f\"tun{slot}\", str(100 + slot)\n    subprocess.run([\"ip\", \"rule\", \"del\", \"table\", table], capture_output=True)\n    subprocess.run([\"ip\", \"route\", \"flush\", \"table\", table], capture_output=True)\n    subprocess.run([\"ip\", \"route\", \"add\", \"default\", \"dev\", dev, \"table\", table], capture_output=True)\n    subprocess.run([\"ip\", \"rule\", \"add\", \"oif\", dev, \"table\", table], capture_output=True)\n\n\ndef sanitize_ovpn_config(text: str) -> str:\n    # 公开来源的配置可能夹带 script-security/up/plugin 等指令，以 root 运行等同任意命令执行\n    safe = {\n        'client', 'dev', 'dev-type', 'proto', 'remote', 'remote-random', 'remote-resolv',\n        'resolv-retry', 'nobind', 'persist-key', 'persist-tun', 'persist-remote-ip',\n        'comp-lzo', 'compress', 'verb', 'mute', 'auth', 'cipher', 'tls-client',\n        'remote-cert-tls', 'key-direction', 'tls-auth', 'tls-crypt', 'reneg-sec',\n        'float', 'sndbuf', 'rcvbuf', 'redirect-gateway', 'route', 'route-gateway',\n        'http-proxy', 'http-proxy-option', 'socks-proxy', 'auth-retry', 'auth-nocache',\n        'connect-retry', 'connect-retry-max', 'connect-timeout', 'server-poll-timeout',\n        'explicit-exit-notify', 'disable-occ', 'pull-filter', 'data-ciphers',\n        'data-ciphers-fallback', 'ncp-ciphers', 'block-outside-dns', 'allow-pull-fqdn',\n        'tcp-nodelay', 'passtos', 'multihome', 'ignore-unknown-option',\n    }\n    inline_tags = {'ca', 'cert', 'key', 'tls-auth', 'tls-crypt'}\n    out: list[str] = []\n    in_inline = False\n    inline_tag = ''\n    for raw in text.splitlines():\n        line = raw.strip()\n        if in_inline:\n            out.append(raw)\n            if line == '</' + inline_tag + '>':\n                in_inline = False\n            continue\n        if line.startswith('<') and line.endswith('>') and not line.startswith('</'):\n            tag = line[1:-1].strip().lower()\n            if tag in inline_tags:\n                in_inline = True\n                inline_tag = tag\n                out.append(raw)\n            continue\n        if not line or line.startswith('#') or line.startswith(';'):\n            continue\n        if line.split()[0].lower() in safe:\n            out.append(raw)\n    return chr(10).join(out) + chr(10)\n\n\ndef connect_slot(slot: int, node: dict) -> None:\n    process = None\n    try:\n        dev, cfg_path, log_file = f\"tun{slot}\", CONFIG_DIR / f\"tun{slot}.ovpn\", WORKSPACE / f\"ovpn_err_{slot}.log\"\n        cfg_path.write_text(sanitize_ovpn_config(node[\"config\"]))\n        ovpn_version = subprocess.run([\"openvpn\", \"--version\"], capture_output=True, text=True).stdout\n        cipher_args = (\n            [\"--ncp-ciphers\", \"AES-128-CBC:AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305\"]\n            if \"2.4\" in ovpn_version\n            else [\n                \"--data-ciphers\",\n                \"AES-128-CBC:AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305\",\n                \"--data-ciphers-fallback\",\n                \"AES-128-CBC\",\n            ]\n        )\n        cmd = [\n            \"openvpn\", \"--config\", str(cfg_path), \"--dev\", dev, \"--dev-type\", \"tun\",\n            \"--script-security\", \"0\",  # 禁用任何外部脚本/插件执行\n            \"--pull-filter\", \"ignore\", \"route-ipv6\",\n            \"--pull-filter\", \"ignore\", \"ifconfig-ipv6\",\n            \"--route-nopull\",\n            \"--auth-user-pass\", str(AUTH_FILE), \"--auth-nocache\",\n            \"--connect-timeout\", \"8\", \"--server-poll-timeout\", \"15\", \"--connect-retry\", \"2\", \"5\", \"--connect-retry-max\", \"2\", \"--verb\", \"3\",\n        ] + cipher_args\n        log_file.write_text(\"\")\n        process = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)\n        threading.Thread(target=append_bounded_log, args=(log_file, process.stdout), daemon=True).start()\n\n        success = False\n        for _ in range(125):\n            time.sleep(0.2)\n            if process.poll() is not None:\n                break\n            try:\n                if \"Initialization Sequence Completed\" in log_file.read_text():\n                    success = True\n                    break\n            except Exception:\n                pass\n\n        if not success or process.poll() is not None:\n            try:\n                process.terminate()\n                process.wait(timeout=2)\n            except Exception:\n                process.kill()\n            mark_connect_failure(node, \"OpenVPN 初始化失败：未完成 Initialization Sequence\")\n            return\n\n        is_residential = True\n        try:\n            log(f\"[*] 单端口 ({node['country']}) 隧道初步打通，鉴定是否为纯正住宅 IP...\")\n            req_url = f\"https://ip.net.coffee/ip/{node['ip']}\"\n            check_req = urllib.request.Request(req_url, headers={\"User-Agent\": \"Mozilla/5.0\"})\n            with urllib.request.urlopen(check_req, timeout=10) as check_res:\n                api_resp = check_res.read().decode(\"utf-8\").lower()\n                if \"residential\" in api_resp or \"isp\" in api_resp or \"住宅\" in api_resp:\n                    is_residential = True\n                else:\n                    clean_resp = api_resp.replace(\" \", \"\").replace(\"\\n\", \"\").replace(\"\\r\", \"\")\n                    if \"hosting\" in api_resp or \"datacenter\" in api_resp or \"机房\" in api_resp or \"data center\" in api_resp:\n                        if \"hosting\\\":false\" not in clean_resp and \"datacenter\\\":false\" not in clean_resp:\n                            is_residential = False\n        except Exception:\n            pass\n\n        if not is_residential:\n            log(f\"[-] 单端口 ({node['country']}) 检测为机房 IP，冷却 2 小时 {node['ip']}\")\n            try:\n                process.terminate()\n                process.wait(timeout=2)\n            except Exception:\n                try:\n                    process.kill()\n                except Exception:\n                    pass\n            mark_connect_failure(node, \"检测为机房/非住宅 IP\", cooldown_override=7200)\n            with pool_lock:\n                pool[slot][\"connecting\"] = False\n            return\n\n        setup_routing(slot)\n\n        services_passed = True\n        if youtube_check_enabled:\n            log(f\"[*] 单端口 ({node['country']}) 核查通过，执行 YouTube 业务连通性测试...\")\n            for test_url in [\"https://www.youtube.com\"]:\n                res = subprocess.run(\n                    [\n                        \"curl\", \"-s\", \"-I\", \"-m\", \"15\",\n                        \"-H\", \"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\",\n                        \"--interface\", f\"tun{slot}\", test_url,\n                    ],\n                    capture_output=True,\n                )\n                if res.returncode != 0:\n                    log(f\"[-] 单端口 ({node['country']}) 访问 {test_url} 阻断超时，临时冷却 {node['ip']}\")\n                    services_passed = False\n                    break\n\n        if not services_passed:\n            try:\n                process.terminate()\n                process.wait(timeout=2)\n            except Exception:\n                process.kill()\n            mark_connect_failure(node, \"业务连通性检查失败\")\n            with pool_lock:\n                pool[slot][\"connecting\"] = False\n            return\n\n        # 连接过程中节点可能刚被拉黑：立即放弃，不要把它塞进主/备槽位\n        if node.get(\"ip\") in blacklisted_ips:\n            try:\n                process.terminate()\n                process.wait(timeout=2)\n            except Exception:\n                try:\n                    process.kill()\n                except Exception:\n                    pass\n            log(f\"[!] 节点 {node.get('ip', '')} 已被拉黑，放弃入池\")\n            return\n\n        mark_connect_success(node)\n        if node.get(\"golden_ok\"):\n            # 只刷新已认证黄金节点；粗筛待选池节点不能绕过细筛直接写入黄金池\n            add_golden_node(node)\n        with pool_lock:\n            pool[slot][\"process\"] = process\n            pool[slot][\"ip\"] = node[\"ip\"]\n            pool[slot][\"country\"] = node[\"country\"]\n            pool[slot][\"connected_at\"] = time.time()\n            pool[slot][\"exit_ip\"] = \"\"\n            pool[slot][\"exit_ip_at\"] = 0.0\n            active_process = pool[active_slot][\"process\"]\n            active_running = active_process is not None and active_process.poll() is None\n        role = \"主线路\" if slot == active_slot else \"备用线路\"\n        log(f\"[+] {role} ({node['country']}) 优质 IP 完全就绪入池 {node['ip']}\")\n        record_ip_change(\"入池\", f\"{role} tun{slot} ({node['country']}) {node['ip']}\")\n        if not active_running:\n            # 主线路还没起来时，先连上的备用线路立刻接管，避免端口空转\n            set_active_slot(slot)\n    except Exception as exc:\n        mark_connect_failure(node, f\"OpenVPN 连接异常：{exc}\")\n        if process is not None:\n            try:\n                process.terminate()\n                process.wait(timeout=2)\n            except Exception:\n                try:\n                    process.kill()\n                except Exception:\n                    pass\n        log(f\"[!] 节点 {node.get('ip', '')} OpenVPN 连接异常：{exc}\")\n    finally:\n        with pool_lock:\n            pool[slot][\"connecting\"] = False\n\n\n# ---------------------------------------------------------------------------\n#  心跳 / 主备看门狗 / 调度\n# ---------------------------------------------------------------------------\ndef build_candidates() -> list[dict]:\n    nodes = [\n        node\n        for node in all_nodes()\n        if node.get(\"ip\")\n        and (node.get(\"speed_ok\") or node.get(\"coarse_ok\"))\n        and not node.get(\"dead\")\n        and node.get(\"ip\") not in blacklisted_ips\n        and not is_speed_rejected(node[\"ip\"])\n        and str(node.get(\"speed_status\") or \"\") != \"failed\"\n    ]\n    # 面板候选顺序与实际调度保持一致，避免展示的\"最佳节点\"和自动选择不一致。\n    nodes.sort(key=auto_sort_key)\n    targets = {str(code) for code in dynamic_slot_map.values() if code}\n    observe = {str(code).strip().upper() for code in observe_countries if str(code).strip()} - targets\n    per_country: dict[str, int] = {}\n    picked: list[dict] = []\n    for node in nodes:\n        country = node.get(\"country\") or \"??\"\n        if country in targets:\n            limit = None\n        elif country in observe:\n            limit = OBSERVE_PER_COUNTRY\n        else:\n            limit = REPORT_PER_COUNTRY\n        if limit is not None and per_country.get(country, 0) >= limit:\n            continue\n        per_country[country] = per_country.get(country, 0) + 1\n        picked.append(\n            {\n                \"ip\": node[\"ip\"],\n                \"country\": country,\n                \"ping\": int(node.get(\"ping\", 9999) or 9999),\n                \"port\": int(node.get(\"port\", 0) or 0),\n                \"proto\": node.get(\"proto\", \"tcp\"),\n                \"state\": node_state(node),\n                \"probe_ok\": bool(node.get(\"probe_ok\")),\n                \"probe_ms\": int(node.get(\"probe_ms\", 0) or 0),\n                # 统一用毫秒，避免面板把秒当毫秒显示成 \"20780 天前\"\n                \"probe_at\": int(float(node.get(\"probe_at\", 0) or 0) * 1000),\n                \"probe_fail\": int(node.get(\"probe_fail\", 0) or 0),\n                \"dead\": bool(node.get(\"dead\")),\n                \"tunnel_ok\": bool(node.get(\"tunnel_ok\")),\n                \"speed_status\": str(node.get(\"speed_status\", \"new\") or \"new\"),\n                \"speed_ok\": bool(node.get(\"speed_ok\")),\n                \"speed_mbps\": round(float(node.get(\"speed_mbps\", 0) or 0), 2),\n                \"speed_bytes\": int(node.get(\"speed_bytes\", 0) or 0),\n                \"speed_elapsed_ms\": int(node.get(\"speed_elapsed_ms\", 0) or 0),\n                \"speed_checked_at\": int(float(node.get(\"speed_checked_at\", 0) or 0) * 1000),\n                \"speed_error\": str(node.get(\"speed_error\", \"\") or \"\")[:180],\n                \"screen_stage\": str(node.get(\"screen_stage\", \"new\") or \"new\"),\n                \"golden_ok\": bool(node.get(\"golden_ok\")),\n                \"coarse_ok\": bool(node.get(\"coarse_ok\")),\n                \"coarse_mbps\": round(float(node.get(\"coarse_mbps\", 0) or 0), 2),\n                \"fine_min_mbps\": round(float(node.get(\"fine_min_mbps\", 0) or 0), 2),\n                \"fine_samples\": int(node.get(\"fine_samples\", 0) or 0),\n                \"fine_ratio\": round(float(node.get(\"fine_ratio\", 0) or 0), 3),\n                \"legacy_coarse\": bool(node.get(\"legacy_coarse\")),\n                \"observe_only\": bool(node.get(\"observe_only\")),\n                \"live_speed_mbps\": round(float(node.get(\"live_speed_mbps\", 0) or 0), 2),\n                \"live_speed_at\": int(float(node.get(\"live_speed_at\", 0) or 0) * 1000),\n                \"openvpn_fail_count\": int(node.get(\"openvpn_fail_count\", 0) or 0),\n                \"openvpn_fail_at\": int(float(node.get(\"openvpn_fail_at\", 0) or 0) * 1000),\n                \"openvpn_error\": str(node.get(\"openvpn_error\", \"\") or \"\")[:180],\n                \"cooldown_until\": int(float(node.get(\"cooldown_until\", 0) or 0) * 1000),\n            }\n        )\n        if len(picked) >= REPORT_CANDIDATES:\n            break\n    return picked\n\n\ndef build_meta() -> dict:\n    with verify_lock:\n        verify_snapshot = {\n            \"running\": verify_state[\"running\"],\n            \"checked\": verify_state[\"checked\"],\n            \"total\": verify_state[\"total\"],\n            \"pass\": verify_state[\"pass\"],\n            \"last_full_at\": int(float(verify_state[\"last_full_at\"] or 0) * 1000),\n            \"last_at\": int(float(verify_state[\"last_at\"] or 0) * 1000),\n        }\n    return {\n        \"reservoir\": len(global_node_reservoir),\n        \"version\": \"2.2.0\",\n        \"active_slot\": active_slot,\n        \"probe_interval\": probe_interval,\n        \"verify\": verify_snapshot,\n        \"probe_guard\": {\n            \"intercepted\": bool(probe_guard.get(\"intercepted\")),\n            \"checked_at\": int(float(probe_guard.get(\"checked_at\", 0) or 0) * 1000),\n        },\n        \"script\": script_snapshot(),\n    }\n\n\ndef report_log_payload() -> \"str | None\":\n    \"\"\"只有面板开着才采集/上传日志，而且只传最近 15 条 IP 变更记录。\n\n    面板关掉（/api/overview 停 90 秒以上）后 watch.panel=false：\n    这里直接返回 None —— 12KB/轮的日志字段也不再上传。\n    \"\"\"\n    global _report_log_at, _report_log_hash\n    if not watch_state.get(\"panel\"):\n        return None\n    now = time.time()\n    if _report_log_hash and now - _report_log_at < REPORT_LOG_INTERVAL_SECONDS:\n        return None\n    text = read_recent_logs(int(watch_state.get(\"lines\") or LOG_PREVIEW_LINES))\n    _report_log_hash = hashlib.sha256((text or \"\").encode(\"utf-8\", \"replace\")).hexdigest()\n    _report_log_at = now\n    return text\n\n\ndef post_report(payload: dict) -> \"tuple[dict, dict]\":\n    body = json.dumps(payload).encode(\"utf-8\")\n    req = urllib.request.Request(f\"{C2_URL}/api/report\", data=body, headers=get_c2_headers(), method=\"POST\")\n    with urllib.request.urlopen(req, timeout=15) as res:\n        raw = res.read()\n        headers = {str(key).lower(): str(value) for key, value in res.headers.items()}\n    try:\n        reply = json.loads(raw.decode(\"utf-8\"))\n    except Exception:\n        reply = {}\n    return (reply if isinstance(reply, dict) else {}), headers\n\n\ndef parse_script_headers(headers: dict) -> dict:\n    \"\"\"从响应头取脚本哈希：X-Script-SHA256: manager=<64hex>,proxy=<64hex>\"\"\"\n    raw = str(headers.get(\"x-script-sha256\") or \"\")\n    found: dict[str, str] = {}\n    for item in raw.split(\",\"):\n        name, _, value = item.partition(\"=\")\n        name = name.strip().lower()\n        value = value.strip().lower()\n        if name in SCRIPT_FILES and len(value) == 64:\n            found[name] = value\n    return found\n\n\ndef apply_blacklist_sync(entries) -> None:\n    \"\"\"同步面板下发的全局黑名单：拉黑的节点移出池（保留配置），解除的放回池。\"\"\"\n    remote: set[str] = set()\n    if isinstance(entries, list):\n        for item in entries:\n            ip = str((item or {}).get(\"ip\") or \"\").strip()\n            if ip:\n                remote.add(ip)\n    with blacklist_lock:\n        # 新拉黑：从池中摘出，保留配置供测速\n        new_blacklisted = list(remote - blacklisted_ips)\n        for ip in new_blacklisted:\n            node = None\n            with reservoir_lock:\n                node = global_node_reservoir.pop(ip, None)\n            with golden_lock:\n                node = golden_nodes.pop(ip, None) or node\n            if node is not None:\n                blacklist_nodes[ip] = node\n            blacklisted_ips.add(ip)\n        # 已解除：放回池，重新走一次测速资格流程\n        for ip in list(blacklisted_ips - remote):\n            blacklisted_ips.discard(ip)\n            node = blacklist_nodes.pop(ip, None)\n            if node is None:\n                continue\n            node[\"speed_status\"] = \"new\"\n            node[\"speed_ok\"] = False\n            node[\"speed_checked_at\"] = 0\n            node[\"speed_bytes\"] = 0\n            node[\"speed_mbps\"] = 0.0\n            node[\"speed_error\"] = \"\"\n            node[\"cooldown_until\"] = 0\n            for key, default in SCREEN_STATE_DEFAULTS.items():\n                node[key] = default\n            with reservoir_lock:\n                global_node_reservoir[ip] = node\n            log(f\"[*] 节点 {ip} 已解除黑名单，重新进入节点池\")\n    # 新拉黑的 IP 若正占用主/备槽位，立即断开并清空槽位，交给自动调度补位\n    evict_procs = []\n    with pool_lock:\n        for slot, info in pool.items():\n            if info.get(\"ip\") in new_blacklisted:\n                victim_ip = info.get(\"ip\")\n                proc = info.get(\"process\")\n                if proc is not None:\n                    evict_procs.append(proc)\n                info[\"process\"] = None\n                info[\"ip\"] = \"\"\n                info[\"country\"] = \"\"\n                info[\"connected_at\"] = 0\n                info[\"exit_ip\"] = \"\"\n                info[\"exit_ip_at\"] = 0.0\n                log(f\"[*] 黑名单生效：断开槽位 tun{slot} 上已连接的节点 {victim_ip}\")\n                record_ip_change(\"拉黑剔除\", f\"tun{slot} 断开 {victim_ip}\")\n    for proc in evict_procs:\n        try:\n            proc.terminate()\n            proc.wait(timeout=2)\n        except Exception:\n            try:\n                proc.kill()\n            except Exception:\n                pass\n    save_blacklist_nodes()\n\n\ndef apply_heartbeat_reply(reply: dict, headers: \"dict | None\" = None) -> None:\n    \"\"\"心跳响应顺带下发配置、脚本哈希和「面板是否在看」。\"\"\"\n    config = reply.get(\"config\")\n    if isinstance(config, dict) and config:\n        try:\n            apply_config(config)\n        except Exception:\n            pass\n\n    watch = reply.get(\"watch\")\n    if isinstance(watch, dict):\n        watch_state[\"panel\"] = watch.get(\"panel\") is True\n        try:\n            watch_state[\"lines\"] = max(5, min(200, int(watch.get(\"log_lines\") or LOG_PREVIEW_LINES)))\n        except (TypeError, ValueError):\n            watch_state[\"lines\"] = LOG_PREVIEW_LINES\n\n    scripts = reply.get(\"scripts\")\n    if not isinstance(scripts, dict):\n        scripts = parse_script_headers(headers or {})\n    if isinstance(scripts, dict) and scripts:\n        try:\n            apply_script_update(scripts)\n        except Exception:\n            pass\n\n    speed_tasks = reply.get(\"speed_tasks\")\n    if isinstance(speed_tasks, list) and speed_tasks:\n        try:\n            handle_speed_tasks(speed_tasks)\n        except Exception:\n            pass\n\n    failed_speed_nodes = reply.get(\"failed_speed_nodes\")\n    if isinstance(failed_speed_nodes, list) and failed_speed_nodes:\n        for item in failed_speed_nodes:\n            if not isinstance(item, dict):\n                continue\n            ip = str(item.get(\"ip\") or \"\").strip()\n            if not ip or ip in blacklisted_ips or is_speed_rejected(ip):\n                continue\n            node = find_node(ip)\n            if node is None:\n                continue\n            error = str(item.get(\"error\") or \"测速失败\")\n            _screen_failed(node, f\"测速失败：{error}\", prefix=\"测速未通过\")\n\n    blacklist = reply.get(\"blacklist\")\n    if isinstance(blacklist, list):\n        try:\n            apply_blacklist_sync(blacklist)\n        except Exception:\n            pass\n\n\ndef _speed_cipher_args() -> list[str]:\n    ovpn_version = subprocess.run([\"openvpn\", \"--version\"], capture_output=True, text=True).stdout\n    if \"2.4\" in ovpn_version:\n        return [\"--ncp-ciphers\", \"AES-128-CBC:AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305\"]\n    return [\n        \"--data-ciphers\",\n        \"AES-128-CBC:AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305\",\n        \"--data-ciphers-fallback\",\n        \"AES-128-CBC\",\n    ]\n\n\ndef _alloc_speed_slot() -> \"int | None\":\n    with speed_tun_lock:\n        for slot in range(SPEED_TUN_BASE, SPEED_TUN_MAX):\n            if slot not in speed_tun_in_use:\n                speed_tun_in_use.add(slot)\n                return slot\n    return None\n\n\ndef _release_speed_slot(slot: int) -> None:\n    with speed_tun_lock:\n        speed_tun_in_use.discard(slot)\n\n\ndef _apply_screen_update(node: dict, fields: dict) -> None:\n    \"\"\"同步更新节点在蓄水池、黄金池和传入对象里的状态，有黄金池记录则落盘。\"\"\"\n    ip = str(node.get(\"ip\") or fields.get(\"ip\") or \"\")\n    node.update(fields)\n    if not ip:\n        return\n    with reservoir_lock:\n        peer = global_node_reservoir.get(ip)\n        if peer is not None and peer is not node:\n            peer.update(fields)\n    gold_changed = False\n    with golden_lock:\n        gold = golden_nodes.get(ip)\n        if gold is not None:\n            if gold is not node:\n                gold.update(fields)\n            gold_changed = True\n    if gold_changed:\n        save_golden_nodes()\n\n\ndef _screen_failed(node: dict, error: str, prefix: str = \"筛选未通过\") -> None:\n    \"\"\"粗筛/细筛/人工测速失败：进入冷却，保留配置，冷却后重新从粗筛开始。\"\"\"\n    ip = str(node.get(\"ip\") or \"\")\n    if not ip:\n        return\n    country = str(node.get(\"country\") or \"??\")\n    log(f\"[-] {prefix} {ip} ({country})：{str(error or '筛选失败')[:120]}\")\n    targets = {str(code).strip().upper() for code in dynamic_slot_map.values() if str(code).strip()}\n    cooldown = TARGET_SCREEN_FAIL_COOLDOWN_SECONDS if country.upper() in targets else SCREEN_FAIL_COOLDOWN_SECONDS\n    reject_speed_failed(ip, str(error or \"筛选失败\")[:180], country, cooldown=cooldown)\n    now = time.time()\n    fields = {\n        \"screen_stage\": \"new\",\n        \"golden_ok\": False,\n        \"coarse_ok\": False,\n        \"speed_ok\": False,\n        \"speed_status\": \"failed\",\n        \"speed_error\": str(error or \"筛选失败\")[:180],\n        \"cooldown_until\": now + cooldown,\n        \"tunnel_ok\": False,\n    }\n    _apply_screen_update(node, fields)\n\n\ndef _screen_coarse_passed(\n    node: dict,\n    mbps: float,\n    downloaded: int,\n    elapsed_ms: int,\n    observe: bool = False,\n) -> None:\n    \"\"\"粗筛通过：目标国家进入待选池等待细筛；观测国家只做粗筛并标记可用，不参与调度。\"\"\"\n    now = time.time()\n    fields = {\n        \"screen_stage\": \"observed\" if observe else \"coarse_ok\",\n        \"coarse_ok\": True,\n        \"golden_ok\": False,\n        \"legacy_coarse\": False,\n        \"observe_only\": bool(observe),\n        \"speed_ok\": bool(observe),\n        \"speed_status\": \"observed\" if observe else \"coarse_ok\",\n        \"coarse_mbps\": round(float(mbps or 0), 2),\n        \"coarse_at\": now,\n        \"speed_mbps\": round(float(mbps or 0), 2),\n        \"speed_checked_at\": now,\n        \"speed_bytes\": int(downloaded or 0),\n        \"speed_elapsed_ms\": int(elapsed_ms or 0),\n        \"speed_error\": \"\",\n        \"cooldown_until\": 0,\n        \"probe_ok\": True,\n        \"probe_at\": now,\n        \"probe_fail\": 0,\n        \"dead\": False,\n        \"openvpn_fail_count\": 0,\n        \"openvpn_fail_at\": 0,\n        \"openvpn_error\": \"\",\n        \"tunnel_ok\": bool(observe),\n        \"tunnel_at\": now if observe else 0,\n    }\n    _apply_screen_update(node, fields)\n    if observe:\n        log(\n            f\"[*] 观测粗筛通过 {node.get('ip')} ({node.get('country')}) \"\n            f\"{mbps:.1f}Mbps，标记为观测可用\"\n        )\n    else:\n        log(f\"[*] 粗筛通过 {node.get('ip')} ({node.get('country')}) {mbps:.1f}Mbps，进入待选池\")\n\n\ndef _screen_fine_passed(node: dict, samples: list[float], downloaded: int, elapsed_ms: int) -> None:\n    \"\"\"细筛通过：认证进入黄金池并持久化。\"\"\"\n    now = time.time()\n    avg = sum(samples) / len(samples)\n    low = min(samples)\n    ratio = low / avg if avg > 0 else 0.0\n    fields = {\n        \"screen_stage\": \"golden\",\n        \"golden_ok\": True,\n        \"coarse_ok\": True,\n        \"legacy_coarse\": False,\n        \"observe_only\": False,\n        \"speed_ok\": True,\n        \"speed_status\": \"passed\",\n        \"tunnel_ok\": True,\n        \"tunnel_at\": now,\n        \"speed_mbps\": round(avg, 2),\n        \"speed_bytes\": int(downloaded or 0),\n        \"speed_elapsed_ms\": int(elapsed_ms or 0),\n        \"speed_checked_at\": now,\n        \"fine_mbps\": round(avg, 2),\n        \"fine_min_mbps\": round(low, 2),\n        \"fine_samples\": len(samples),\n        \"fine_ratio\": round(ratio, 3),\n        \"fine_at\": now,\n        \"speed_error\": \"\",\n        \"cooldown_until\": 0,\n        \"probe_ok\": True,\n        \"probe_at\": now,\n        \"probe_fail\": 0,\n        \"dead\": False,\n        \"openvpn_fail_count\": 0,\n        \"openvpn_fail_at\": 0,\n        \"openvpn_error\": \"\",\n    }\n    if not node.get(\"coarse_mbps\"):\n        fields[\"coarse_mbps\"] = round(avg, 2)\n    _apply_screen_update(node, fields)\n    add_golden_node(node)\n    log(\n        f\"[+] 细筛通过 {node.get('ip')} ({node.get('country')}) \"\n        f\"平均 {avg:.1f}Mbps / 最低 {low:.1f}Mbps，晋级黄金池\"\n    )\n\n\ndef _measure_download(dev: str, max_bytes: int, max_seconds: float) -> dict:\n    \"\"\"通过指定临时隧道下载测速；返回实际下载量、耗时和 Mbps。\"\"\"\n    url = f\"https://speed.cloudflare.com/__down?bytes={int(max_bytes)}\"\n    try:\n        result = subprocess.run(\n            [\n                \"curl\", \"-sS\", \"--interface\", dev,\n                \"--connect-timeout\", \"8\",\n                \"--max-time\", str(max_seconds),\n                \"-o\", \"/dev/null\",\n                \"-w\", \"%{time_total} %{size_download} %{http_code}\",\n                url,\n            ],\n            capture_output=True,\n            text=True,\n            timeout=float(max_seconds) + 20,\n        )\n    except Exception as exc:\n        return {\"ok\": False, \"mbps\": 0.0, \"bytes\": 0, \"elapsed_ms\": 0, \"http_code\": 0, \"error\": str(exc)[:180]}\n    parts = (result.stdout or \"\").strip().split()\n    if len(parts) < 3:\n        return {\n            \"ok\": False,\n            \"mbps\": 0.0,\n            \"bytes\": 0,\n            \"elapsed_ms\": 0,\n            \"http_code\": 0,\n            \"error\": (result.stderr or result.stdout or \"curl 测速失败\").strip()[:180],\n        }\n    try:\n        elapsed = float(parts[0])\n        downloaded = int(float(parts[1]))\n        http_code = int(float(parts[2]))\n    except (TypeError, ValueError):\n        return {\"ok\": False, \"mbps\": 0.0, \"bytes\": 0, \"elapsed_ms\": 0, \"http_code\": 0, \"error\": \"测速输出解析失败\"}\n    elapsed_ms = int(elapsed * 1000)\n    mbps = downloaded * 8 / elapsed / 1_000_000 if elapsed > 0 else 0.0\n    ok = http_code == 200 and downloaded > 0 and elapsed > 0\n    error = \"\" if ok else f\"HTTP {http_code} / {downloaded} bytes / {mbps:.2f} Mbps\"\n    return {\"ok\": ok, \"mbps\": mbps, \"bytes\": downloaded, \"elapsed_ms\": elapsed_ms, \"http_code\": http_code, \"error\": error}\n\n\ndef _open_screen_tunnel(node: dict, slot: int) -> tuple[str | None, object, object]:\n    \"\"\"打开测速用临时 OpenVPN 隧道，返回 (dev, process, log_path)。\"\"\"\n    dev = f\"tun{slot}\"\n    cfg_path = CONFIG_DIR / f\"tun{slot}.ovpn\"\n    log_path = WORKSPACE / f\"ovpn_screen_{slot}.log\"\n    cfg_path.write_text(sanitize_ovpn_config(node.get(\"config\") or \"\"))\n    cmd = [\n        \"openvpn\", \"--config\", str(cfg_path), \"--dev\", dev, \"--dev-type\", \"tun\",\n        \"--script-security\", \"0\", \"--pull-filter\", \"ignore\", \"route-ipv6\",\n        \"--pull-filter\", \"ignore\", \"ifconfig-ipv6\", \"--route-nopull\",\n        \"--auth-user-pass\", str(AUTH_FILE), \"--auth-nocache\",\n        \"--connect-timeout\", \"8\", \"--server-poll-timeout\", \"15\", \"--connect-retry\", \"2\", \"5\", \"--connect-retry-max\", \"2\", \"--verb\", \"3\",\n    ] + _speed_cipher_args()\n    log_path.write_text(\"\")\n    process = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)\n    threading.Thread(target=append_bounded_log, args=(log_path, process.stdout), daemon=True).start()\n    connected = False\n    for _ in range(40):\n        time.sleep(0.5)\n        if process.poll() is not None:\n            break\n        try:\n            if \"Initialization Sequence Completed\" in log_path.read_text(errors=\"ignore\"):\n                connected = True\n                break\n        except Exception:\n            pass\n    if not connected:\n        return None, process, log_path\n    setup_routing(slot)\n    return dev, process, log_path\n\n\ndef run_screen_task(node: dict, stage: str, observe: bool = False) -> None:\n    \"\"\"执行一次粗筛或细筛任务；单个临时隧道内完成该阶段全部测速。\"\"\"\n    ip = str(node.get(\"ip\") or \"\")\n    slot = None\n    process = None\n    try:\n        slot = _alloc_speed_slot()\n        if slot is None:\n            return\n        dev, process, _log_path = _open_screen_tunnel(node, slot)\n        if dev is None:\n            _screen_failed(node, \"OpenVPN 连接失败\")\n            return\n        if stage == \"coarse\":\n            result = _measure_download(dev, COARSE_SPEED_BYTES, COARSE_SPEED_SECONDS)\n            if not result[\"ok\"] or result[\"bytes\"] < COARSE_MIN_BYTES or result[\"mbps\"] < COARSE_MIN_MBPS:\n                error_text = result.get(\"error\") or (\"%.1fMbps\" % result[\"mbps\"])\n                _screen_failed(node, f\"粗筛未通过：{error_text}（{result['bytes']}B）\")\n                return\n            _screen_coarse_passed(node, result[\"mbps\"], result[\"bytes\"], result[\"elapsed_ms\"], observe)\n            return\n\n        samples: list[float] = []\n        total_bytes = 0\n        total_ms = 0\n        for idx in range(FINE_SAMPLES):\n            result = _measure_download(dev, FINE_SPEED_BYTES, FINE_SPEED_SECONDS)\n            if not result[\"ok\"] or result[\"bytes\"] < FINE_MIN_BYTES or result[\"mbps\"] < FINE_MIN_MBPS:\n                error_text = result.get(\"error\") or (\"%.1fMbps\" % result[\"mbps\"])\n                _screen_failed(node, f\"细筛第 {idx + 1} 次未通过：{error_text}（{result['bytes']}B）\")\n                return\n            samples.append(float(result[\"mbps\"]))\n            total_bytes += int(result[\"bytes\"])\n            total_ms += int(result[\"elapsed_ms\"])\n        avg = sum(samples) / len(samples)\n        low = min(samples)\n        ratio = low / avg if avg > 0 else 0.0\n        if ratio < FINE_STABILITY_RATIO:\n            _screen_failed(\n                node,\n                f\"细筛速度不稳定：样本 {', '.join(f'{value:.1f}' for value in samples)} Mbps，\"\n                f\"最低/平均={ratio:.2f}\",\n            )\n            return\n        _screen_fine_passed(node, samples, total_bytes, total_ms)\n    except Exception as exc:\n        _screen_failed(node, f\"筛选异常：{exc}\")\n    finally:\n        if slot is not None:\n            _cleanup_speed_slot(slot, process)\n        if ip:\n            with screening_lock:\n                screening_inflight.pop(ip, None)\n\n\ndef schedule_screening() -> None:\n    \"\"\"按粗筛/细筛/黄金池流水线排队；目标国家走完整流程，观测国家只做低并发粗筛。\"\"\"\n    now = time.time()\n    targets = {str(code) for code in dynamic_slot_map.values() if code}\n    if not targets:\n        return\n    observe = {str(code).strip().upper() for code in observe_countries if str(code).strip()}\n    observe -= targets\n    with screening_lock:\n        inflight = dict(screening_inflight)\n    active_total = len(inflight)\n    if active_total >= SCREENING_CONCURRENCY:\n        return\n    active_fine = sum(1 for item in inflight.values() if item.get(\"stage\") == \"fine\")\n    active_coarse = sum(\n        1 for item in inflight.values() if item.get(\"stage\") == \"coarse\" and not item.get(\"observe\")\n    )\n    fine_capacity = min(SCREENING_FINE_CONCURRENCY - active_fine, SCREENING_CONCURRENCY - active_total)\n    coarse_capacity = min(\n        SCREENING_COARSE_CONCURRENCY - active_coarse,\n        SCREENING_CONCURRENCY - active_total - max(0, fine_capacity),\n    )\n\n    inflight_candidate_fine: dict[str, int] = {}\n    inflight_coarse: dict[str, int] = {}\n    for item in inflight.values():\n        country = str(item.get(\"country\") or \"??\")\n        if item.get(\"observe\"):\n            continue\n        if item.get(\"stage\") == \"fine\" and not item.get(\"retest\"):\n            inflight_candidate_fine[country] = inflight_candidate_fine.get(country, 0) + 1\n        elif item.get(\"stage\") == \"coarse\":\n            inflight_coarse[country] = inflight_coarse.get(country, 0) + 1\n\n    golden_counts: dict[str, int] = {}\n    fresh_coarse_counts: dict[str, int] = {}\n    observed_counts: dict[str, int] = {}\n    fine_candidates: list[dict] = []\n    golden_retests: list[dict] = []\n    coarse_candidates: list[dict] = []\n    observe_candidates: list[dict] = []\n    for node in all_nodes():\n        ip = str(node.get(\"ip\") or \"\")\n        country = str(node.get(\"country\") or \"??\")\n        if not ip or ip in inflight:\n            continue\n        if ip in blacklisted_ips or is_ip_blacklisted(ip) or is_speed_rejected(ip):\n            continue\n        if node.get(\"dead\") or openvpn_cooling(node, now) or not node.get(\"config\"):\n            continue\n        if country in targets:\n            if bool(node.get(\"golden_ok\")):\n                if node.get(\"speed_ok\") and node.get(\"probe_ok\"):\n                    golden_counts[country] = golden_counts.get(country, 0) + 1\n                last = float(node.get(\"fine_at\") or node.get(\"speed_checked_at\") or 0)\n                if not node.get(\"speed_ok\") or last <= 0 or now - last >= GOLDEN_RETEST_SECONDS:\n                    golden_retests.append(node)\n            elif node.get(\"coarse_ok\"):\n                fresh_coarse_counts[country] = fresh_coarse_counts.get(country, 0) + 1\n                fine_candidates.append(node)\n            else:\n                coarse_candidates.append(node)\n        elif country in observe:\n            if node.get(\"observe_only\") and node.get(\"coarse_ok\"):\n                observed_counts[country] = observed_counts.get(country, 0) + 1\n                last = float(node.get(\"speed_checked_at\") or node.get(\"coarse_at\") or 0)\n                if (\n                    not node.get(\"speed_ok\")\n                    or not node.get(\"probe_ok\")\n                    or last <= 0\n                    or now - last >= OBSERVE_RETEST_SECONDS\n                ):\n                    observe_candidates.append(node)\n            elif node.get(\"coarse_ok\"):\n                # 以前作为目标国家粗筛过、现在改为观测国家：重新粗筛一次，标记为观测可用\n                observe_candidates.append(node)\n            else:\n                observe_candidates.append(node)\n\n    fine_candidates.sort(\n        key=lambda node: (\n            -float(node.get(\"coarse_mbps\", 0) or 0),\n            int(node.get(\"ping\", 9999) or 9999),\n            str(node.get(\"ip\", \"\")),\n        )\n    )\n    golden_retests.sort(\n        key=lambda node: (\n            float(node.get(\"fine_at\") or node.get(\"speed_checked_at\") or 0),\n            str(node.get(\"ip\", \"\")),\n        )\n    )\n    coarse_candidates.sort(\n        key=lambda node: (\n            -float(node.get(\"speed_mbps\", 0) or 0),\n            int(node.get(\"ping\", 9999) or 9999),\n            str(node.get(\"ip\", \"\")),\n        )\n    )\n    observe_candidates.sort(\n        key=lambda node: (\n            int(node.get(\"ping\", 9999) or 9999),\n            str(node.get(\"ip\", \"\")),\n        )\n    )\n\n    def start(node: dict, stage: str, retest: bool, observe_task: bool = False) -> bool:\n        ip = str(node.get(\"ip\") or \"\")\n        if not ip:\n            return False\n        with screening_lock:\n            if ip in screening_inflight:\n                return False\n            screening_inflight[ip] = {\n                \"stage\": stage,\n                \"retest\": bool(retest),\n                \"observe\": bool(observe_task),\n                \"country\": str(node.get(\"country\") or \"??\"),\n            }\n        try:\n            threading.Thread(\n                target=run_screen_task,\n                args=(node, stage, observe_task),\n                daemon=True,\n            ).start()\n        except Exception:\n            with screening_lock:\n                screening_inflight.pop(ip, None)\n            return False\n        return True\n\n    for node in fine_candidates:\n        if fine_capacity <= 0:\n            break\n        country = str(node.get(\"country\") or \"??\")\n        if (\n            GOLDEN_TARGET_PER_COUNTRY is not None\n            and golden_counts.get(country, 0) + inflight_candidate_fine.get(country, 0) >= GOLDEN_TARGET_PER_COUNTRY\n        ):\n            continue\n        if start(node, \"fine\", False):\n            inflight_candidate_fine[country] = inflight_candidate_fine.get(country, 0) + 1\n            fine_capacity -= 1\n\n    for node in golden_retests:\n        if fine_capacity <= 0:\n            break\n        if start(node, \"fine\", True):\n            fine_capacity -= 1\n\n    for node in coarse_candidates:\n        if coarse_capacity <= 0:\n            break\n        country = str(node.get(\"country\") or \"??\")\n        total = (\n            golden_counts.get(country, 0)\n            + fresh_coarse_counts.get(country, 0)\n            + inflight_coarse.get(country, 0)\n        )\n        if (\n            CANDIDATE_POOL_TARGET_PER_COUNTRY is not None\n            and total >= CANDIDATE_POOL_TARGET_PER_COUNTRY\n        ):\n            continue\n        if start(node, \"coarse\", False):\n            inflight_coarse[country] = inflight_coarse.get(country, 0) + 1\n            coarse_capacity -= 1\n\n    if not observe or not observe_candidates:\n        return\n    with screening_lock:\n        inflight_now = dict(screening_inflight)\n    current_total = len(inflight_now)\n    current_observe = sum(1 for item in inflight_now.values() if item.get(\"observe\"))\n    observe_capacity = min(\n        OBSERVE_COARSE_CONCURRENCY - current_observe,\n        SCREENING_CONCURRENCY - current_total,\n    )\n    if observe_capacity <= 0:\n        return\n    observe_inflight_counts: dict[str, int] = {}\n    for item in inflight_now.values():\n        if item.get(\"observe\"):\n            country = str(item.get(\"country\") or \"??\")\n            observe_inflight_counts[country] = observe_inflight_counts.get(country, 0) + 1\n    observe_by_country: dict[str, list[dict]] = {}\n    for node in observe_candidates:\n        country = str(node.get(\"country\") or \"??\")\n        observe_by_country.setdefault(country, []).append(node)\n    country_order = sorted(\n        observe_by_country,\n        key=lambda code: (\n            observed_counts.get(code, 0) + observe_inflight_counts.get(code, 0),\n            code,\n        ),\n    )\n    for country in country_order:\n        if observe_capacity <= 0:\n            break\n        need = (\n            OBSERVE_PER_COUNTRY\n            - observed_counts.get(country, 0)\n            - observe_inflight_counts.get(country, 0)\n        )\n        if need <= 0:\n            continue\n        for node in observe_by_country[country]:\n            if observe_capacity <= 0 or need <= 0:\n                break\n            if start(node, \"coarse\", False, observe_task=True):\n                observe_inflight_counts[country] = observe_inflight_counts.get(country, 0) + 1\n                observe_capacity -= 1\n                need -= 1\n\n\ndef post_speed_result(result: dict) -> None:\n    try:\n        body = json.dumps(result).encode(\"utf-8\")\n        req = urllib.request.Request(\n            f\"{C2_URL}/api/speed-test-result\",\n            data=body,\n            headers=get_c2_headers(),\n            method=\"POST\",\n        )\n        with urllib.request.urlopen(req, timeout=15) as res:\n            res.read()\n    except Exception:\n        pass\n    if result.get(\"status\") == \"done\":\n        return\n    error = str(result.get(\"error\") or \"测速失败\")\n    # 并发/槽位等基础设施原因不代表节点本身不可用，不能因此把节点剔除。\n    if error in {\"测速并发已满\", \"测速隧道已满\", \"节点不在本机节点池\"}:\n        return\n    node_ip = str(result.get(\"node_ip\") or \"\")\n    node = find_node(node_ip) if node_ip else None\n    if node is None:\n        return\n    _screen_failed(node, f\"测速失败：{error}\", prefix=\"测速未通过\")\n\n\ndef _cleanup_speed_slot(slot: int, process) -> None:\n    if process is not None:\n        try:\n            process.terminate()\n            process.wait(timeout=2)\n        except Exception:\n            try:\n                process.kill()\n            except Exception:\n                pass\n    table = str(100 + slot)\n    try:\n        subprocess.run([\"ip\", \"rule\", \"del\", \"table\", table], capture_output=True)\n        subprocess.run([\"ip\", \"route\", \"flush\", \"table\", table], capture_output=True)\n    except Exception:\n        pass\n    try:\n        (CONFIG_DIR / f\"tun{slot}.ovpn\").unlink()\n    except OSError:\n        pass\n    _release_speed_slot(slot)\n\n\ndef run_speed_test(task: dict) -> None:\n    task_id = str(task.get(\"id\") or \"\")\n    node_ip = str(task.get(\"node_ip\") or \"\")\n    token = str(task.get(\"token\") or \"\")\n    server_ip = str(task.get(\"server_ip\") or public_ip or \"\")\n    size_bytes = int(task.get(\"size_bytes\") or 0)\n    target_url = str(task.get(\"target_url\") or f\"https://speed.cloudflare.com/__down?bytes={size_bytes}\")\n    result = {\n        \"task_id\": task_id,\n        \"token\": token,\n        \"server_ip\": server_ip,\n        \"node_ip\": node_ip,\n        \"status\": \"failed\",\n        \"bytes\": 0,\n        \"elapsed_ms\": 0,\n        \"mbps\": 0.0,\n        \"http_status\": 0,\n        \"error\": \"\",\n    }\n    slot = None\n    process = None\n    acquired = speed_semaphore.acquire(timeout=120)\n    if not acquired:\n        result[\"error\"] = \"测速并发已满\"\n        post_speed_result(result)\n        return\n    try:\n        node = find_node(node_ip)\n        if node is None:\n            result[\"error\"] = \"节点不在本机节点池\"\n            post_speed_result(result)\n            return\n        slot = _alloc_speed_slot()\n        if slot is None:\n            result[\"error\"] = \"测速隧道已满\"\n            post_speed_result(result)\n            return\n        dev = f\"tun{slot}\"\n        cfg_path = CONFIG_DIR / f\"tun{slot}.ovpn\"\n        log_path = WORKSPACE / f\"ovpn_speed_{slot}.log\"\n        cfg_path.write_text(sanitize_ovpn_config(node.get(\"config\", \"\")))\n        cmd = [\n            \"openvpn\", \"--config\", str(cfg_path), \"--dev\", dev, \"--dev-type\", \"tun\",\n            \"--script-security\", \"0\",\n            \"--pull-filter\", \"ignore\", \"route-ipv6\",\n            \"--pull-filter\", \"ignore\", \"ifconfig-ipv6\",\n            \"--route-nopull\",\n            \"--auth-user-pass\", str(AUTH_FILE), \"--auth-nocache\",\n            \"--connect-timeout\", \"8\", \"--server-poll-timeout\", \"15\", \"--connect-retry\", \"2\", \"5\", \"--connect-retry-max\", \"2\", \"--verb\", \"3\",\n        ] + _speed_cipher_args()\n        log_path.write_text(\"\")\n        process = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)\n        threading.Thread(target=append_bounded_log, args=(log_path, process.stdout), daemon=True).start()\n        connected = False\n        for _ in range(40):\n            time.sleep(0.5)\n            if process.poll() is not None:\n                break\n            try:\n                if \"Initialization Sequence Completed\" in log_path.read_text(errors=\"ignore\"):\n                    connected = True\n                    break\n            except Exception:\n                pass\n        if not connected or process.poll() is not None:\n            result[\"error\"] = \"临时隧道连接失败\"\n            post_speed_result(result)\n            return\n        setup_routing(slot)\n        curl_cmd = [\n            \"curl\", \"-sS\", \"--interface\", dev,\n            \"--connect-timeout\", \"8\", \"--speed-time\", \"15\", \"--speed-limit\", \"1024\", \"--max-time\", \"45\",\n            \"-o\", \"/dev/null\",\n            \"-w\", \"%{speed_download} %{time_total} %{size_download} %{http_code}\",\n            target_url,\n        ]\n        try:\n            proc = subprocess.run(curl_cmd, capture_output=True, text=True, timeout=70)\n        except subprocess.TimeoutExpired:\n            result[\"error\"] = \"测速超时\"\n            post_speed_result(result)\n            return\n        out = (proc.stdout or \"\").strip().split()\n        if len(out) < 4:\n            err_text = (proc.stderr or \"\").strip()[:180]\n            result[\"error\"] = err_text or f\"curl 退出码 {proc.returncode}\"\n            post_speed_result(result)\n            return\n        try:\n            time_total = float(out[1])\n            size_download = float(out[2])\n            http_code = int(float(out[3]))\n        except (TypeError, ValueError):\n            result[\"error\"] = \"测速结果解析失败\"\n            post_speed_result(result)\n            return\n        elapsed_ms = int(time_total * 1000)\n        downloaded = int(size_download)\n        result[\"bytes\"] = downloaded\n        result[\"elapsed_ms\"] = elapsed_ms\n        result[\"http_status\"] = http_code\n        if proc.returncode == 0 and http_code == 200 and downloaded > 0 and elapsed_ms > 0:\n            result[\"mbps\"] = round(downloaded * 8 / elapsed_ms / 1000, 2)\n            result[\"status\"] = \"done\"\n        else:\n            err_text = (proc.stderr or \"\").strip()[:180]\n            result[\"error\"] = err_text or f\"HTTP {http_code} / {downloaded} 字节\"\n        post_speed_result(result)\n    except Exception as exc:\n        result[\"error\"] = str(exc)[:180]\n        try:\n            post_speed_result(result)\n        except Exception:\n            pass\n    finally:\n        if slot is not None:\n            _cleanup_speed_slot(slot, process)\n        speed_semaphore.release()\n\n\ndef handle_speed_tasks(tasks: list) -> None:\n    if not isinstance(tasks, list):\n        return\n    now = time.time()\n    with speed_seen_lock:\n        for key in list(speed_seen.keys()):\n            if now - speed_seen[key] > 600:\n                speed_seen.pop(key, None)\n    for task in tasks:\n        if not isinstance(task, dict):\n            continue\n        task_id = str(task.get(\"id\") or \"\")\n        if not task_id:\n            continue\n        with speed_seen_lock:\n            if task_id in speed_seen:\n                continue\n            speed_seen[task_id] = now\n        threading.Thread(target=run_speed_test, args=(task,), daemon=True).start()\n\n\ndef fallback_config_pull() -> None:\n    \"\"\"只有心跳失败时才兜底拉配置，避免额外请求。\"\"\"\n    global _last_config_fallback\n    now = time.time()\n    if now - _last_config_fallback < max(5, config_fetch_interval):\n        return\n    _last_config_fallback = now\n    try:\n        apply_config(fetch_config())\n    except Exception:\n        pass\n\n\ndef c2_heartbeat_loop() -> None:\n    global public_ip, _last_details_sig, _last_candidates_sig\n    if not public_ip or public_ip == \"Unknown_IP\":\n        get_public_ip()\n\n    try:\n        reply, headers = post_report(\n            {\n                \"ip\": public_ip,\n                \"details\": [],\n                \"log\": report_log_payload(),\n                \"candidates\": build_candidates(),\n                \"meta\": build_meta(),\n            }\n        )\n        apply_heartbeat_reply(reply, headers)\n    except Exception:\n        fallback_config_pull()\n\n    while True:\n        time.sleep(heartbeat_interval)\n        if not public_ip or public_ip == \"Unknown_IP\":\n            get_public_ip()\n        refresh_tunnel_exit_ips()\n        details = []\n        with pool_lock:\n            for slot, info in pool.items():\n                if info[\"process\"] and info[\"process\"].poll() is None:\n                    uptime = time.time() - info[\"connected_at\"]\n                    if uptime > 10:\n                        actual_country = info.get(\"country\", dynamic_slot_map.get(slot, \"UN\"))\n                        details.append(\n                            {\n                                \"slot\": slot,\n                                \"country\": actual_country,\n                                \"port\": BASE_PROXY_PORT,\n                                \"connected_time\": int(uptime),\n                                \"node_ip\": info[\"ip\"],\n                                \"exit_ip\": info.get(\"exit_ip\", \"\"),\n                                \"tunnel_ok\": True,\n                                \"role\": \"primary\" if slot == active_slot else \"standby\",\n                                \"active\": slot == active_slot,\n                            }\n                        )\n        candidates = build_candidates()\n        # 只有内容变化时才上报快照，避免每 30 秒重写整份 candidates/details JSON\n        details_changed = json.dumps(details, sort_keys=True) != _last_details_sig\n        candidates_changed = json.dumps(candidates, sort_keys=True) != _last_candidates_sig\n        if details_changed:\n            _last_details_sig = json.dumps(details, sort_keys=True)\n        if candidates_changed:\n            _last_candidates_sig = json.dumps(candidates, sort_keys=True)\n        try:\n            reply, headers = post_report(\n                {\n                    \"ip\": public_ip,\n                    \"details\": details if details_changed else None,\n                    \"log\": report_log_payload(),\n                    \"candidates\": candidates if candidates_changed else None,\n                    \"meta\": build_meta(),\n                }\n            )\n            apply_heartbeat_reply(reply, headers)\n            available = sum(1 for node in candidates if node[\"state\"] == \"available\")\n            log(\n                f\"[*] 成功向心跳控制塔汇报。可用节点 {available} / 上报 {len(candidates)} / \"\n                f\"在线隧道 {len(details)}（主 tun{active_slot}）\"\n            )\n        except Exception:\n            fallback_config_pull()\n\n\ndef tunnel_alive(slot: int, timeout: float = HEALTH_TIMEOUT) -> bool:\n    \"\"\"从指定 tun 设备发起 TCP 握手；多目标并行探测，任一成功即判定存活。\"\"\"\n    dev = f\"tun{slot}\"\n\n    def probe(target: tuple[str, int]) -> None:\n        host, port = target\n        sock = None\n        try:\n            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n            sock.settimeout(timeout)\n            sock.setsockopt(socket.SOL_SOCKET, 25, dev.encode(\"utf-8\"))\n            sock.connect((host, port))\n            alive.set()\n        except OSError:\n            pass\n        finally:\n            if sock is not None:\n                try:\n                    sock.close()\n                except OSError:\n                    pass\n\n    alive = threading.Event()\n    for target in HEALTH_TARGETS:\n        threading.Thread(target=probe, args=(target,), daemon=True).start()\n    # 只要有一个目标探测成功就立刻返回；失败时最多再等一个探测超时\n    alive.wait(timeout + 0.1)\n    return alive.is_set()\n\n\ndef set_active_slot(slot: int, drop_previous: bool = True) -> None:\n    global active_slot\n    with slot_lock:\n        if slot == active_slot or slot not in pool:\n            return\n        previous = active_slot\n        active_slot = slot\n    if proxy_server is not None:\n        proxy_server.set_active_bind(f\"tun{slot}\")\n        if drop_previous:\n            # 手动切换 / 进程已退出接管：旧隧道上的存量连接已经废了，立即断开让客户端重连\n            drop = getattr(proxy_server, \"drop_interface\", None)\n            if callable(drop):\n                drop(f\"tun{previous}\")\n    with pool_lock:\n        old_ip = pool[previous].get(\"ip\", \"\") or \"--\"\n        new_ip = pool[slot].get(\"ip\", \"\") or \"--\"\n    log(f\"[*] ⚡ 主备切换：tun{previous} -> tun{slot}，新连接立即走新线路\")\n    record_ip_change(\"主备切换\", f\"tun{previous}({old_ip}) -> tun{slot}({new_ip})\")\n\n\ndef tunnel_traffic_recent(slot: int) -> bool:\n    \"\"\"最近是否有真实用户连接经该隧道成功建立（带载时以真实流量为准）。\"\"\"\n    if proxy_server is None:\n        return False\n    getter = getattr(proxy_server, \"tunnel_last_success\", None)\n    if not callable(getter):\n        return False\n    try:\n        last = float(getter(f\"tun{slot}\") or 0.0)\n    except Exception:\n        return False\n    return last > 0 and time.time() - last <= HEALTH_TRAFFIC_GRACE_SECONDS\n\n\ndef health_watchdog() -> None:\n    \"\"\"本地看门狗：主隧道失效切备用；以真实流量为准确认，绝不因探测失败断用户连接。\"\"\"\n    fails = {slot: 0 for slot in pool}\n    down_since = {slot: 0.0 for slot in pool}\n    while True:\n        time.sleep(HEALTH_INTERVAL)\n        with pool_lock:\n            running = {\n                slot: info[\"process\"]\n                for slot, info in pool.items()\n                if info[\"process\"] and info[\"process\"].poll() is None\n            }\n        # 进程已退出/正在重拨的槽位清空失败计数，新进程从干净状态开始\n        for slot in list(fails):\n            if slot not in running:\n                fails[slot] = 0\n                down_since[slot] = 0.0\n        if not running:\n            continue\n\n        # 并行探测两条隧道（单轮最坏约 5 秒，健康时按 RTT 提前返回）\n        with ThreadPoolExecutor(max_workers=max(1, len(running))) as pool_executor:\n            futures = {slot: pool_executor.submit(tunnel_alive, slot) for slot in running}\n            probe_alive = {slot: future.result() for slot, future in futures.items()}\n\n        now = time.time()\n        alive = {}\n        for slot in running:\n            # 两条判定：探测成功，或最近有真实用户连接经该隧道成功建立。\n            # 带载时探测目标可能变慢，但只要真实流量能过就绝不能判死。\n            healthy = bool(probe_alive.get(slot)) or tunnel_traffic_recent(slot)\n            alive[slot] = healthy\n            if healthy:\n                fails[slot] = 0\n                down_since[slot] = 0.0\n            else:\n                fails[slot] = fails.get(slot, 0) + 1\n                if not down_since.get(slot):\n                    down_since[slot] = now\n                if fails[slot] == 1:\n                    log(f\"[!] tun{slot} 探测失败且最近无成功流量，暂时视为失联（不切断存量连接）\")\n\n        # 主隧道失联：切到健康备用；只有主隧道进程已退出才立刻断其存量连接\n        if not alive.get(active_slot, False):\n            active_running = active_slot in running\n            if not active_running and proxy_server is not None:\n                drop = getattr(proxy_server, \"drop_interface\", None)\n                if callable(drop):\n                    drop(f\"tun{active_slot}\")\n            for slot in sorted(running):\n                if alive.get(slot):\n                    set_active_slot(slot, drop_previous=False)\n                    break\n\n        for slot in running:\n            if alive[slot]:\n                continue\n            # 连续失败达到阈值且持续失联足够久、期间也没有成功流量，才杀进程重拨\n            if fails.get(slot, 0) < HEALTH_FAILS_TO_REPLACE:\n                continue\n            since = down_since.get(slot) or now\n            if now - since < HEALTH_DOWN_SECONDS_TO_REPLACE:\n                continue\n            process = running[slot]\n            with pool_lock:\n                ip = pool[slot][\"ip\"]\n                country = pool[slot][\"country\"]\n            log(\n                f\"[!] tun{slot} 连续 {fails[slot]} 次探测失败且持续 {int(now - since)} 秒无成功流量，\"\n                f\"判定隧道失效，重拨 {ip}\"\n            )\n            record_ip_change(\n                \"隧道失效\",\n                f\"tun{slot} ({country}) {ip} 连续 {fails[slot]} 次探测失败且持续 {int(now - since)} 秒无流量，重拨\",\n            )\n            node = find_node(ip)\n            if node is not None:\n                mark_connect_failure(node, \"隧道健康检查连续失败\")\n            if proxy_server is not None:\n                drop = getattr(proxy_server, \"drop_interface\", None)\n                if callable(drop):\n                    drop(f\"tun{slot}\")\n            try:\n                process.terminate()\n                process.wait(timeout=1)\n            except Exception:\n                process.kill()\n            fails[slot] = 0\n            down_since[slot] = 0.0\n\n\ndef measure_live_speed(slot: int) -> float:\n    result = _measure_download(f\"tun{slot}\", LIVE_SPEED_BYTES, LIVE_SPEED_SECONDS)\n    if not result.get(\"ok\"):\n        return 0.0\n    try:\n        return max(0.0, float(result.get(\"mbps\") or 0.0))\n    except (TypeError, ValueError):\n        return 0.0\n\n\ndef live_speed_prefers_backup(active_mbps: float, standby_mbps: float) -> bool:\n    return (\n        standby_mbps >= LIVE_SPEED_SWITCH_MIN_MBPS\n        and active_mbps < LIVE_SPEED_LOW_MBPS\n        and standby_mbps >= max(active_mbps * LIVE_SPEED_SWITCH_RATIO, active_mbps + 1.0)\n    )\n\n\ndef live_speed_watchdog() -> None:\n    \"\"\"实时速度监控：主隧道明显慢于备用时自动切换，并更新节点实时速度。\"\"\"\n    global _last_live_speed_check\n    while True:\n        time.sleep(5)\n        now = time.time()\n        if now - _last_live_speed_check < LIVE_SPEED_INTERVAL_SECONDS:\n            continue\n        with pool_lock:\n            snapshot = {slot: dict(info) for slot, info in pool.items()}\n        running = {\n            slot: info\n            for slot, info in snapshot.items()\n            if info.get(\"process\") and info[\"process\"].poll() is None and info.get(\"ip\")\n        }\n        if not running:\n            continue\n        _last_live_speed_check = now\n        speeds: dict[int, float] = {}\n        with ThreadPoolExecutor(max_workers=max(1, len(running))) as pool_executor:\n            futures = {slot: pool_executor.submit(measure_live_speed, slot) for slot in running}\n            for slot, future in futures.items():\n                try:\n                    speeds[slot] = float(future.result())\n                except Exception:\n                    speeds[slot] = 0.0\n        for slot, mbps in speeds.items():\n            node = find_node(str(snapshot[slot].get(\"ip\") or \"\"))\n            if node is not None:\n                node[\"live_speed_mbps\"] = round(mbps, 2)\n                node[\"live_speed_at\"] = now\n        active = active_slot\n        other = 1 - active if active in (0, 1) else None\n        if other is None or active not in speeds or other not in speeds:\n            continue\n        a_speed = speeds[active]\n        b_speed = speeds[other]\n        should_switch = live_speed_prefers_backup(a_speed, b_speed)\n        if should_switch:\n            log(\n                f\"[!] ⚡ 实时测速：主 tun{active} {a_speed:.1f}Mbps 明显慢于备用 \"\n                f\"tun{other} {b_speed:.1f}Mbps，自动切换\"\n            )\n            record_ip_change(\n                \"速度切换\",\n                f\"tun{active}({a_speed:.1f}Mbps) -> tun{other}({b_speed:.1f}Mbps)\",\n            )\n            set_active_slot(other, drop_previous=True)\n\n\ndef maybe_rotate_active_slot() -> None:\n    \"\"\"稳定性优先：当前隧道明显慢于另一个零失败的稳定节点时，重建该槽位切换到更快的节点。\"\"\"\n    global _last_speed_rotate_check, _last_speed_rotate_at\n    now = time.time()\n    if now - _last_speed_rotate_check < SPEED_ROTATE_INTERVAL_SECONDS:\n        return\n    _last_speed_rotate_check = now\n    if control_mode != \"auto\":\n        return\n\n    with pool_lock:\n        snapshot = {slot: dict(info) for slot, info in pool.items()}\n        used_ips = {str(info.get(\"ip\")) for info in pool.values() if info.get(\"ip\")}\n\n    all_candidates_nodes = all_nodes()\n    by_ip = {str(node.get(\"ip\")): node for node in all_candidates_nodes if node.get(\"ip\")}\n\n    for slot, info in sorted(snapshot.items()):\n        process = info.get(\"process\")\n        current_ip = str(info.get(\"ip\") or \"\")\n        if not process or process.poll() is not None or not current_ip or info.get(\"connecting\"):\n            continue\n        connected_at = float(info.get(\"connected_at\") or 0)\n        if now - connected_at < SPEED_ROTATE_MIN_ACTIVE_SECONDS:\n            continue\n        if now - float(_last_speed_rotate_at.get(slot, 0.0)) < SPEED_ROTATE_COOLDOWN_SECONDS:\n            continue\n\n        current = by_ip.get(current_ip)\n        current_speed = float((current or {}).get(\"speed_mbps\", 0) or 0)\n        current_checked = float((current or {}).get(\"speed_checked_at\", 0) or 0)\n        live_speed = float((current or {}).get(\"live_speed_mbps\", 0) or 0)\n        live_at = float((current or {}).get(\"live_speed_at\", 0) or 0)\n        live_recent = live_at > 0 and now - live_at <= LIVE_SPEED_MAX_AGE_SECONDS\n        if live_recent:\n            current_speed = live_speed\n        current_bad = (\n            current is None\n            or not current.get(\"golden_ok\")\n            or not current.get(\"speed_ok\")\n            or not current.get(\"probe_ok\")\n            or bool(current.get(\"dead\"))\n            or openvpn_cooling(current)\n            or current_speed <= 0\n            or now - current_checked > SPEED_ROTATE_MAX_SPEED_AGE_SECONDS\n            or (live_recent and live_speed < LIVE_SPEED_LOW_MBPS)\n        )\n\n        target_country = dynamic_slot_map.get(slot, \"JP\")\n        eligible = []\n        for node in all_candidates_nodes:\n            ip = str(node.get(\"ip\") or \"\")\n            if (\n                not ip\n                or ip == current_ip\n                or ip in used_ips\n                or ip in blacklisted_ips\n                or is_ip_blacklisted(ip)\n                or is_speed_rejected(ip)\n                or str(node.get(\"country\") or \"??\") != target_country\n                or node.get(\"dead\")\n                or openvpn_cooling(node)\n                or not node.get(\"golden_ok\")\n                or not node.get(\"speed_ok\")\n                or not node.get(\"probe_ok\")\n                or node_rank(node) != 0\n                or node_failure_tier(node) != 0\n            ):\n                continue\n            speed = float(node.get(\"speed_mbps\", 0) or 0)\n            checked = float(node.get(\"speed_checked_at\", 0) or 0)\n            if speed < SPEED_ROTATE_MIN_CANDIDATE_MBPS:\n                continue\n            if checked <= 0 or now - checked > SPEED_ROTATE_MAX_SPEED_AGE_SECONDS:\n                continue\n            eligible.append(node)\n        if not eligible:\n            continue\n\n        eligible.sort(key=auto_sort_key)\n        best = eligible[0]\n        best_ip = str(best.get(\"ip\") or \"\")\n        best_speed = float(best.get(\"speed_mbps\", 0) or 0)\n\n        if not current_bad:\n            if best_speed < current_speed * SPEED_ROTATE_MIN_RATIO:\n                continue\n            if best_speed - current_speed < SPEED_ROTATE_MIN_GAIN_MBPS:\n                continue\n\n        log(\n            f\"[!] ⚡ 速度优化：tun{slot} 当前节点 {current_ip} \"\n            f\"{current_speed:.1f}Mbps 偏慢，切换到稳定节点 {best_ip} {best_speed:.1f}Mbps\"\n        )\n        record_ip_change(\n            \"速度优化\",\n            f\"tun{slot} {current_ip}({current_speed:.1f}Mbps) -> {best_ip}({best_speed:.1f}Mbps)\",\n        )\n        if proxy_server is not None:\n            drop = getattr(proxy_server, \"drop_interface\", None)\n            if callable(drop):\n                drop(f\"tun{slot}\")\n        try:\n            process.terminate()\n            process.wait(timeout=2)\n        except Exception:\n            try:\n                process.kill()\n            except Exception:\n                pass\n        with pool_lock:\n            info = pool.get(slot)\n            if info and info.get(\"process\") is process:\n                info[\"process\"] = None\n                info[\"ip\"] = \"\"\n                info[\"country\"] = \"\"\n                info[\"connected_at\"] = 0\n                info[\"exit_ip\"] = \"\"\n                info[\"exit_ip_at\"] = 0.0\n                info[\"connecting\"] = False\n        _last_speed_rotate_at[slot] = now\n        return\n\n\ndef maintain_pool() -> None:\n    global dead_ips, global_node_reservoir, golden_nodes\n    while True:\n        snapshot = harvest_snapshot_nodes()\n        with reservoir_lock:\n            for node in snapshot:\n                if node[\"ip\"] in blacklisted_ips:\n                    # 已被面板拉黑：不进池（配置保留在 blacklist_nodes）\n                    continue\n                if is_speed_rejected(node[\"ip\"]):\n                    # 测速不合格：直接剔除，不进池\n                    continue\n                existing = global_node_reservoir.get(node[\"ip\"])\n                if existing is None:\n                    existing = dict(node)\n                    # 已认证黄金池节点走新流程：把黄金池的认证/测速状态同步到蓄水池副本，\n                    # 避免重启后被误判成未筛选的新节点。旧版历史候选不复制（需要重新筛选）。\n                    with golden_lock:\n                        gold = golden_nodes.get(node[\"ip\"])\n                        if gold is not None and gold.get(\"golden_ok\"):\n                            for key in GOLDEN_SYNC_FIELDS:\n                                if key in gold:\n                                    existing[key] = gold.get(key)\n                    global_node_reservoir[node[\"ip\"]] = existing\n                else:\n                    # 原地合并：onboarding 后台线程持有的 node 引用不能被替换掉\n                    existing.update(node)\n                merged = existing\n                merged.setdefault(\"probe_at\", 0)\n                merged.setdefault(\"probe_fail\", 0)\n                merged.setdefault(\"probe_ok\", False)\n                merged.setdefault(\"dead\", False)\n                merged.setdefault(\"tunnel_ok\", False)\n                merged.setdefault(\"openvpn_fail_count\", 0)\n                merged.setdefault(\"openvpn_fail_at\", 0)\n                merged.setdefault(\"openvpn_error\", \"\")\n                merged.setdefault(\"cooldown_until\", 0)\n                merged.setdefault(\"speed_status\", \"new\")\n                merged.setdefault(\"speed_ok\", False)\n                merged.setdefault(\"speed_mbps\", 0.0)\n                merged.setdefault(\"speed_bytes\", 0)\n                merged.setdefault(\"speed_elapsed_ms\", 0)\n                merged.setdefault(\"speed_checked_at\", 0)\n                merged.setdefault(\"speed_error\", \"\")\n                for key, default in SCREEN_STATE_DEFAULTS.items():\n                    merged.setdefault(key, default)\n                global_node_reservoir[node[\"ip\"]] = merged\n\n            now = time.time()\n            stale_ips = [ip for ip, node in global_node_reservoir.items() if now - node[\"harvested_at\"] > 10800]\n            for ip in stale_ips:\n                global_node_reservoir.pop(ip, None)\n            log(\n                f\"[*] ⚡ 蓄水池循环，当前大池常驻 {len(global_node_reservoir)} 个 \"\n                f\"(极品保留库 {len(golden_nodes)} 个)\"\n            )\n\n        schedule_screening()\n\n        maybe_rotate_active_slot()\n\n        empty_slots = []\n        with pool_lock:\n            for slot, info in pool.items():\n                if not info[\"connecting\"] and (info[\"process\"] is None or info[\"process\"].poll() is not None):\n                    empty_slots.append(slot)\n                    info[\"process\"] = None\n                    info[\"ip\"] = \"\"\n                    info[\"country\"] = \"\"\n                    info[\"exit_ip\"] = \"\"\n                    info[\"exit_ip_at\"] = 0.0\n\n        # 槽位进程已退出：其上的存量连接本来就已经断了，立刻清理让客户端重连\n        if empty_slots and proxy_server is not None:\n            drop = getattr(proxy_server, \"drop_interface\", None)\n            if callable(drop):\n                for slot in empty_slots:\n                    drop(f\"tun{slot}\")\n\n        if empty_slots:\n            all_nodes_list = all_nodes()\n            with golden_lock:\n                all_golden_nodes = sorted(list(golden_nodes.values()), key=auto_sort_key)\n            used_ips = [info[\"ip\"] for info in pool.values() if info[\"ip\"]]\n\n            def slot_node_ok(node: dict, country: str) -> bool:\n                ip = str(node.get(\"ip\") or \"\")\n                return (\n                    bool(ip)\n                    and str(node.get(\"country\") or \"??\") == country\n                    and ip not in used_ips\n                    and ip not in blacklisted_ips\n                    and not is_ip_blacklisted(ip)\n                    and not is_speed_rejected(ip)\n                    and not node.get(\"dead\")\n                    and not openvpn_cooling(node)\n                    and bool(node.get(\"config\"))\n                )\n\n            for slot in empty_slots:\n                target_country = str(dynamic_slot_map.get(slot, \"JP\") or \"JP\")\n                selected = None\n                if control_mode == \"manual\" and manual_node_ip:\n                    manual_node = next((n for n in all_nodes_list if str(n.get(\"ip\")) == manual_node_ip), None)\n                    manual_ok = (\n                        manual_node is not None\n                        and slot_node_ok(manual_node, str(manual_node.get(\"country\") or \"??\"))\n                        and manual_node.get(\"golden_ok\")\n                        and manual_node.get(\"speed_ok\")\n                        and manual_node.get(\"probe_ok\")\n                        and node_rank(manual_node) < 3\n                    )\n                    if manual_ok:\n                        selected = manual_node\n                    elif not (manual_node is not None and manual_node.get(\"ip\") in used_ips):\n                        log(f\"[-] 手动主节点 {manual_node_ip} 暂不可用，自动调度接管槽位 {slot}\")\n\n                if selected is None:\n                    golden_candidates = [\n                        n\n                        for n in all_golden_nodes\n                        if slot_node_ok(n, target_country)\n                        and n.get(\"golden_ok\")\n                        and n.get(\"speed_ok\")\n                        and n.get(\"probe_ok\")\n                        and node_rank(n) < 3\n                    ]\n                    if golden_candidates:\n                        golden_candidates.sort(key=auto_sort_key)\n                        selected = golden_candidates[0]\n                    else:\n                        # 黄金池暂时为空：回退到粗筛待选池保证端口可用；细筛完成并晋升后会切回黄金池\n                        coarse_candidates = [\n                            n\n                            for n in all_nodes_list\n                            if slot_node_ok(n, target_country)\n                            and n.get(\"coarse_ok\")\n                            and not n.get(\"golden_ok\")\n                            and n.get(\"probe_ok\")\n                            and node_rank(n) < 3\n                        ]\n                        if coarse_candidates:\n                            coarse_candidates.sort(\n                                key=lambda n: (\n                                    1 if n.get(\"legacy_coarse\") else 0,\n                                    node_failure_tier(n),\n                                    -float(n.get(\"coarse_mbps\", 0) or n.get(\"speed_mbps\", 0) or 0),\n                                    int(n.get(\"ping\", 9999) or 9999),\n                                    str(n.get(\"ip\", \"\")),\n                                )\n                            )\n                            selected = coarse_candidates[0]\n                            log(\n                                f\"[!] [{target_country}] 黄金池暂无可用节点，\"\n                                f\"临时回退粗筛待选 {selected['ip']}（tun{slot}）\"\n                            )\n\n                if selected is not None:\n                    node = selected\n                    waiting_since.pop(target_country, None)\n                    used_ips.append(str(node.get(\"ip\") or \"\"))\n                    with pool_lock:\n                        pool[slot][\"connecting\"] = True\n                    threading.Thread(target=connect_slot, args=(slot, node), daemon=True).start()\n                    time.sleep(0.5)\n                else:\n                    started = waiting_since.setdefault(target_country, time.time())\n                    log(\n                        f\"[-] [{target_country}] 黄金池尚无已验证节点，持续等待\"\n                        f\"（已等待 {int(time.time() - started)} 秒）...\"\n                    )\n        # 池维护节奏：2 秒一轮，兼顾补位速度与 VPS 低配时的 CPU 占用\n        time.sleep(2)\n\n\n# ---------------------------------------------------------------------------\n#  启动\n# ---------------------------------------------------------------------------\ndef main() -> None:\n    if os.geteuid() != 0:\n        return\n    get_public_ip()\n    setup_env()\n    load_persisted_port()\n    load_command_state()\n    subprocess.run([\"pkill\", \"-f\", \"openvpn.*tun[0-9]\"], capture_output=True)\n\n    log(\"========================================\")\n    log(\"  免费住宅 IP 智能调度系统 [强制探测单端口版] 启动！\")\n    log(\"========================================\")\n\n    for _ in range(VERIFY_WORKERS):\n        threading.Thread(target=verify_worker, daemon=True).start()\n    threading.Thread(target=verify_loop, daemon=True).start()\n\n    try:\n        apply_config(fetch_config())\n    except Exception:\n        pass\n\n    if proxy_server is not None:\n        proxy_server.set_active_bind(\"tun0\")\n        threading.Thread(\n            target=proxy_server.start_proxy_server,\n            args=(\"0.0.0.0\", BASE_PROXY_PORT),\n            daemon=True,\n        ).start()\n\n    threading.Thread(target=health_watchdog, daemon=True).start()\n    threading.Thread(target=live_speed_watchdog, daemon=True).start()\n    threading.Thread(target=c2_heartbeat_loop, daemon=True).start()\n    maintain_pool()\n\n\nif __name__ == \"__main__\":\n    main()\n";
// ----- 资源：src/assets/proxy_server.py -----
const ASSET_PROXY_SERVER_PY = "#!/usr/bin/env python3\n\"\"\"SOCKS5 / HTTP 双协议代理，所有出站连接强制绑定 tun 设备（默认 tun0）。\"\"\"\nfrom __future__ import annotations\n\nimport base64\nimport hmac\nimport queue\nimport select\nimport socket\nimport threading\nimport time\nimport urllib.parse\nfrom typing import Any\n\nPROXY_USER = {{PROXY_USER}}.encode(\"utf-8\")\nPROXY_PASS = {{PROXY_PASS}}.encode(\"utf-8\")\n\n# 当前生效的出口隧道。主控的看门狗会在主/备隧道之间原子切换，\n# 代理进程每个新连接都按这里的值绑定，做到新请求 0 等待走新线路。\nACTIVE_BIND = \"tun0\"\n\n# 并发/空闲保护：限制同时在处理的连接数，避免慢连接耗尽线程与内存；\n# relay 用更短的 select 超时 + 空闲截止时间主动回收半开/静默连接。\nMAX_CONNECTIONS = 512\nRELAY_SELECT_TIMEOUT = 10\nRELAY_IDLE_TIMEOUT = 90\n_conn_semaphore = threading.BoundedSemaphore(MAX_CONNECTIONS)\n\n# 主备隧道连接竞速：\n#   - 先尝试当前主隧道；FAILOVER_HEDGE_SECONDS 内没连上就同时尝试另一条隧道；\n#   - 谁先完成 TCP 握手就用谁，主隧道失效时新连接不再把 8 秒超时耗在死线路上。\nCONNECT_TIMEOUT = 8.0\nCONNECT_PER_ADDRESS_TIMEOUT = 5.0  # 单个地址握手超时，避免一个不通的地址吃满整个 8 秒\nFAILOVER_HEDGE_SECONDS = 0.05\nTUNNEL_ORDER = (\"tun0\", \"tun1\")\n\n# 每个隧道上的存量出站连接。隧道被判失效时由主控调用 drop_interface()\n# 立即断开，客户端收到 EOF 后马上重连到新的主/备出口，不用等 TCP 超时。\n_conn_lock = threading.Lock()\n_conn_by_dev: dict[str, set[socket.socket]] = {}\n_conn_dev: dict[int, str] = {}\n\n# 真实用户连接的成功/失败统计：主控看门狗据此判断隧道是否仍能承载流量。\n# 只要最近还有真实连接经某条隧道成功建立，就不会因为探测目标偶发超时而误杀它。\n_tunnel_stats_lock = threading.Lock()\n_tunnel_stats: dict[str, dict[str, float]] = {\n    name: {\"last_success\": 0.0, \"last_failure\": 0.0, \"success\": 0, \"failure\": 0}\n    for name in TUNNEL_ORDER\n}\n\n\ndef set_active_bind(name: str) -> None:\n    global ACTIVE_BIND\n    if name:\n        ACTIVE_BIND = name\n\n\ndef _note_tunnel_result(dev: str, ok: bool) -> None:\n    if not dev:\n        return\n    now = time.time()\n    with _tunnel_stats_lock:\n        stats = _tunnel_stats.get(dev)\n        if stats is None:\n            stats = {\"last_success\": 0.0, \"last_failure\": 0.0, \"success\": 0, \"failure\": 0}\n            _tunnel_stats[dev] = stats\n        if ok:\n            stats[\"last_success\"] = now\n            stats[\"success\"] = float(stats.get(\"success\", 0)) + 1\n        else:\n            stats[\"last_failure\"] = now\n            stats[\"failure\"] = float(stats.get(\"failure\", 0)) + 1\n\n\ndef tunnel_last_success(dev: str) -> float:\n    \"\"\"最近一次经该隧道成功建立真实出站连接的时间戳（0 表示从未成功）。\"\"\"\n    with _tunnel_stats_lock:\n        stats = _tunnel_stats.get(dev)\n        return float(stats.get(\"last_success\", 0.0)) if stats else 0.0\n\n\ndef tunnel_stats(dev: str) -> dict[str, float]:\n    with _tunnel_stats_lock:\n        stats = _tunnel_stats.get(dev)\n        return dict(stats) if stats else {\"last_success\": 0.0, \"last_failure\": 0.0, \"success\": 0, \"failure\": 0}\n\n\ndef _register_conn(dev: str, sock: socket.socket) -> None:\n    if not dev:\n        return\n    with _conn_lock:\n        _conn_by_dev.setdefault(dev, set()).add(sock)\n        _conn_dev[id(sock)] = dev\n\n\ndef _unregister_conn(sock: socket.socket) -> None:\n    with _conn_lock:\n        dev = _conn_dev.pop(id(sock), None)\n        if dev is None:\n            return\n        conns = _conn_by_dev.get(dev)\n        if conns is not None:\n            conns.discard(sock)\n            if not conns:\n                _conn_by_dev.pop(dev, None)\n\n\ndef drop_interface(dev: str) -> int:\n    \"\"\"关闭指定隧道上的所有存量出站连接，返回被断开的连接数。\"\"\"\n    if not dev:\n        return 0\n    with _conn_lock:\n        conns = list(_conn_by_dev.pop(dev, set()))\n        for sock in conns:\n            _conn_dev.pop(id(sock), None)\n    for sock in conns:\n        try:\n            sock.shutdown(socket.SHUT_RDWR)\n        except OSError:\n            pass\n        try:\n            sock.close()\n        except OSError:\n            pass\n    return len(conns)\n\n\ndef parse_int(value: Any) -> int:\n    try:\n        return int(value)\n    except (TypeError, ValueError):\n        return 0\n\n\ndef recv_exact(sock: socket.socket, size: int) -> bytes:\n    data = b\"\"\n    while len(data) < size:\n        chunk = sock.recv(size - len(data))\n        if not chunk:\n            raise ConnectionError(\"Unexpected disconnect.\")\n        data += chunk\n    return data\n\n\ndef _connect_via(interface: str, addr_infos: list[tuple[Any, ...]], timeout: float) -> socket.socket:\n    err: OSError | None = None\n    deadline = time.monotonic() + max(timeout, 0.1)\n    # IPv4 优先：隧道默认不承载 IPv6，先试 IPv4 可以让握手更快，\n    # 也避免 IPv6 地址在某些系统上先卡住超时。\n    ordered = [info for info in addr_infos if info[0] == socket.AF_INET] + [\n        info for info in addr_infos if info[0] != socket.AF_INET\n    ]\n    for af, socktype, proto, _canonname, sa in ordered:\n        remaining = deadline - time.monotonic()\n        if remaining <= 0:\n            break\n        per_try_timeout = min(remaining, CONNECT_PER_ADDRESS_TIMEOUT)\n        sock = None\n        try:\n            sock = socket.socket(af, socktype, proto)\n            sock.settimeout(per_try_timeout)\n            if interface:\n                bind_opt = getattr(socket, \"SO_BINDTODEVICE\", 25)\n                sock.setsockopt(socket.SOL_SOCKET, bind_opt, interface.encode(\"utf-8\"))\n            sock.connect(sa)\n            return sock\n        except OSError as exc:\n            err = exc\n            if sock is not None:\n                sock.close()\n    raise err or OSError(\"getaddrinfo empty\")\n\n\ndef create_connection(address: tuple[str, int], bind_interface: str, timeout: float = CONNECT_TIMEOUT) -> socket.socket:\n    host, port = address\n    addr_infos = socket.getaddrinfo(host, port, 0, socket.SOCK_STREAM)\n    if not addr_infos:\n        raise OSError(\"getaddrinfo empty\")\n\n    interfaces: list[str] = []\n    for name in (bind_interface, *TUNNEL_ORDER):\n        if name and name not in interfaces:\n            interfaces.append(name)\n    if not interfaces:\n        raise OSError(\"no bind interface\")\n\n    results: \"queue.Queue[tuple[str, socket.socket | None, Exception | None]]\" = queue.Queue()\n    winner_lock = threading.Lock()\n    won = {\"socket\": None}\n\n    def attempt(interface: str) -> None:\n        try:\n            sock = _connect_via(interface, addr_infos, timeout)\n        except Exception as exc:\n            _note_tunnel_result(interface, False)\n            results.put((interface, None, exc))\n            return\n        _note_tunnel_result(interface, True)\n        with winner_lock:\n            already_won = won[\"socket\"] is not None\n            if not already_won:\n                won[\"socket\"] = sock\n        if already_won:\n            # 别的隧道已经赢了竞速，这条迟到的连接直接关掉，避免泄漏\n            try:\n                sock.close()\n            except OSError:\n                pass\n            return\n        results.put((interface, sock, None))\n\n    launched = 1\n    threading.Thread(target=attempt, args=(interfaces[0],), daemon=True).start()\n    next_index = 1\n    hedge_at = time.monotonic() + FAILOVER_HEDGE_SECONDS\n    deadline = time.monotonic() + max(timeout, 0.1) + FAILOVER_HEDGE_SECONDS + 1.0\n    errors: list[Exception] = []\n\n    while True:\n        now = time.monotonic()\n        if next_index < len(interfaces) and now >= hedge_at:\n            threading.Thread(target=attempt, args=(interfaces[next_index],), daemon=True).start()\n            next_index += 1\n            launched += 1\n            hedge_at = now + FAILOVER_HEDGE_SECONDS\n\n        remaining = deadline - time.monotonic()\n        if remaining <= 0:\n            break\n        if next_index < len(interfaces):\n            wait_time = min(remaining, max(0.0, hedge_at - time.monotonic()))\n        else:\n            wait_time = remaining\n\n        try:\n            interface, sock, err = results.get(timeout=wait_time)\n        except queue.Empty:\n            continue\n\n        if sock is not None:\n            sock.settimeout(RELAY_SELECT_TIMEOUT)\n            _register_conn(interface, sock)\n            return sock\n        if err is not None:\n            errors.append(err)\n        # 一条隧道已经失败：不用再等对冲计时，立刻启动下一条\n        if next_index < len(interfaces):\n            threading.Thread(target=attempt, args=(interfaces[next_index],), daemon=True).start()\n            next_index += 1\n            launched += 1\n            hedge_at = time.monotonic() + FAILOVER_HEDGE_SECONDS\n            continue\n        if len(errors) >= launched:\n            break\n\n    raise errors[-1] if errors else OSError(\"connect timeout\")\n\n\ndef relay(left: socket.socket, right: socket.socket) -> None:\n    sockets = [left, right]\n    deadline = time.monotonic() + RELAY_IDLE_TIMEOUT\n    try:\n        while True:\n            readable, _, errored = select.select(sockets, [], sockets, RELAY_SELECT_TIMEOUT)\n            if errored:\n                return\n            if not readable:\n                if time.monotonic() >= deadline:\n                    return\n                continue\n            deadline = time.monotonic() + RELAY_IDLE_TIMEOUT\n            for source in readable:\n                target = right if source is left else left\n                data = source.recv(65536)\n                if not data:\n                    return\n                target.sendall(data)\n    except (OSError, ValueError):\n        # 隧道失效时主控会从另一个线程关闭 upstream，这里安静退出让客户端重连\n        return\n\n\ndef socks5_client(client: socket.socket, first_byte: bytes, bind_interface: str) -> None:\n    upstream = None\n    try:\n        methods_count = recv_exact(client, 1)[0]\n        methods = recv_exact(client, methods_count)\n\n        if b\"\\x02\" not in methods:\n            client.sendall(b\"\\x05\\xFF\")\n            return\n        client.sendall(b\"\\x05\\x02\")\n\n        auth_req = recv_exact(client, 2)\n        if auth_req[0] != 1:\n            return\n        uname = recv_exact(client, auth_req[1])\n        plen = recv_exact(client, 1)[0]\n        upass = recv_exact(client, plen)\n\n        if not (hmac.compare_digest(uname, PROXY_USER) and hmac.compare_digest(upass, PROXY_PASS)):\n            client.sendall(b\"\\x01\\x01\")\n            return\n        client.sendall(b\"\\x01\\x00\")\n\n        version, command, _rsv, address_type = recv_exact(client, 4)\n        if version != 5 or command != 1:\n            return\n        if address_type == 1:\n            host = socket.inet_ntoa(recv_exact(client, 4))\n        elif address_type == 3:\n            host = recv_exact(client, recv_exact(client, 1)[0]).decode(\"idna\")\n        elif address_type == 4:\n            host = socket.inet_ntop(socket.AF_INET6, recv_exact(client, 16))\n        else:\n            return\n        port = int.from_bytes(recv_exact(client, 2), \"big\")\n\n        upstream = create_connection((host, port), bind_interface)\n        client.sendall(b\"\\x05\\x00\\x00\\x01\\x00\\x00\\x00\\x00\\x00\\x00\")\n        relay(client, upstream)\n    except Exception:\n        pass\n    finally:\n        try:\n            client.close()\n        except OSError:\n            pass\n        if upstream is not None:\n            _unregister_conn(upstream)\n            try:\n                upstream.close()\n            except OSError:\n                pass\n\n\ndef http_client(client: socket.socket, first_byte: bytes, bind_interface: str) -> None:\n    upstream = None\n    try:\n        data = first_byte\n        while b\"\\r\\n\\r\\n\" not in data and len(data) < 65536:\n            chunk = client.recv(4096)\n            if not chunk:\n                break\n            data += chunk\n        head, sep, rest = data.partition(b\"\\r\\n\\r\\n\")\n        if not sep:\n            client.sendall(b\"HTTP/1.1 431 Request Header Fields Too Large\\r\\nConnection: close\\r\\n\\r\\n\")\n            return\n        lines = head.decode(\"iso-8859-1\", errors=\"replace\").split(\"\\r\\n\")\n\n        expected_auth = \"Basic \" + base64.b64encode(PROXY_USER + b\":\" + PROXY_PASS).decode(\"ascii\")\n        auth_passed = False\n        for line in lines[1:]:\n            name, sep, value = line.partition(\":\")\n            if sep and name.strip().lower() == \"proxy-authorization\":\n                auth_passed = hmac.compare_digest(value.strip(), expected_auth)\n                break\n\n        if not auth_passed:\n            client.sendall(\n                b\"HTTP/1.1 407 Proxy Authentication Required\\r\\n\"\n                b'Proxy-Authenticate: Basic realm=\"Proxy\"\\r\\n\\r\\n'\n            )\n            return\n\n        method, target, version = lines[0].split(\" \", 2)\n        if method.upper() == \"CONNECT\":\n            # 兼容 IPv6 字面量 [::1]:443，用 rsplit 从右侧切端口\n            host, _, port_text = target.rpartition(\":\")\n            if host.startswith(\"[\") and host.endswith(\"]\"):\n                host = host[1:-1]\n            port = parse_int(port_text)\n            if not host or not (1 <= port <= 65535):\n                client.sendall(b\"HTTP/1.1 400 Bad Request\\r\\nConnection: close\\r\\n\\r\\n\")\n                return\n            upstream = create_connection((host, port), bind_interface)\n            client.sendall(b\"HTTP/1.1 200 Connection Established\\r\\n\\r\\n\")\n            if rest:\n                upstream.sendall(rest)\n            relay(client, upstream)\n            return\n\n        parsed = urllib.parse.urlsplit(target)\n        if not parsed.hostname:\n            return\n        try:\n            port = parsed.port or (443 if parsed.scheme == \"https\" else 80)\n        except ValueError:\n            client.sendall(b\"HTTP/1.1 400 Bad Request\\r\\nConnection: close\\r\\n\\r\\n\")\n            return\n        if not (1 <= port <= 65535):\n            return\n        path = urllib.parse.urlunsplit((\"\", \"\", parsed.path or \"/\", parsed.query, \"\"))\n        headers = [\n            line\n            for line in lines[1:]\n            if not line.lower().startswith((\"proxy-connection\", \"connection\", \"proxy-authorization\"))\n        ]\n        request = f\"{method} {path} {version}\\r\\n\" + \"\\r\\n\".join(headers) + \"\\r\\nConnection: close\\r\\n\\r\\n\"\n        upstream = create_connection((parsed.hostname, port), bind_interface)\n        upstream.sendall(request.encode(\"iso-8859-1\") + rest)\n        relay(client, upstream)\n    except Exception:\n        pass\n    finally:\n        try:\n            client.close()\n        except OSError:\n            pass\n        if upstream is not None:\n            _unregister_conn(upstream)\n            try:\n                upstream.close()\n            except OSError:\n                pass\n\n\ndef proxy_client(client: socket.socket, address: tuple[str, int], bind_interface: str) -> None:\n    try:\n        client.settimeout(15)\n        first = recv_exact(client, 1)\n        if first == b\"\\x05\":\n            socks5_client(client, first, bind_interface)\n        else:\n            http_client(client, first, bind_interface)\n    except Exception:\n        try:\n            client.close()\n        except OSError:\n            pass\n    finally:\n        _conn_semaphore.release()\n\n\ndef start_proxy_server(host: str, port: int) -> None:\n    try:\n        server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\n        server.bind((host, port))\n        server.listen(256)\n    except Exception:\n        return\n    while True:\n        try:\n            client, address = server.accept()\n        except Exception:\n            time.sleep(0.5)\n            continue\n        # 超过并发上限时直接拒绝，避免无限创建线程被慢连接拖垮\n        if not _conn_semaphore.acquire(blocking=False):\n            try:\n                client.sendall(b\"HTTP/1.1 503 Service Unavailable\\r\\nConnection: close\\r\\n\\r\\n\")\n            except OSError:\n                pass\n            try:\n                client.close()\n            except OSError:\n                pass\n            continue\n        try:\n            # 在 accept 时快照当前主/备出口，切换后新连接立刻生效\n            threading.Thread(\n                target=proxy_client,\n                args=(client, address, ACTIVE_BIND),\n                daemon=True,\n            ).start()\n        except Exception:\n            _conn_semaphore.release()\n            try:\n                client.close()\n            except OSError:\n                pass\n";
// ===== src/env.js =====
// ===========================================================================
//  环境变量解析
//
//  与原版保持一致：全部走 env，缺省值只用于首次部署，生产请用 secret。
//  PROXY_PORT 必须落在 1..65535，非法值回落到 10001。
// ===========================================================================

function pick(env, name, fallback) {
  const value = env && env[name];
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed : fallback;
}

/**
 * @param {Record<string, unknown>} env
 * @param {string} origin
 */
function readEnv(env, origin) {
  const rawPort = Number.parseInt(pick(env, "PROXY_PORT", "10001"), 10);
  const proxyPort = Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535 ? rawPort : 10001;

  return {
    origin,
    webUser: pick(env, "WEB_USER", "admin"),
    webPass: pick(env, "WEB_PASS", "admin888"),
    proxyUser: pick(env, "PROXY_USER", "proxyuser"),
    proxyPass: pick(env, "PROXY_PASS", "888888"),
    proxyPort,
  };
}

// ===== src/auth.js =====
// ===========================================================================
//  Basic 鉴权
//
//  两个坑都在这里补上：
//   1. 原实现 `decoded.split(":")` 遇到密码里带冒号会截断，这里按第一个冒号切；
//   2. 字符串比较改成定长遍历，避免逐字符短路比较泄露长度信息。
// ===========================================================================

function safeEqual(left, right) {
  const a = String(left);
  const b = String(right);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function verifyBasic(request, user, pass) {
  const header = request.headers.get("Authorization") || "";
  const match = /^Basic\s+(.+)$/i.exec(header);
  if (!match) return false;

  let decoded;
  try {
    decoded = atob(match[1].trim());
  } catch {
    return false;
  }

  const index = decoded.indexOf(":");
  if (index < 0) return false;

  const okUser = safeEqual(decoded.slice(0, index), user);
  const okPass = safeEqual(decoded.slice(index + 1), pass);
  return okUser && okPass;
}

// ===== src/http.js =====
// ===========================================================================
//  统一响应
//
//  - json() 支持追加响应头（心跳 / 配置响应要带脚本哈希与版本号）；
//  - assetResponse() 给面板页和脚本下发带 ETag：客户端带 If-None-Match 时
//    直接 304，省掉一次几十 KB 的序列化与传输（agent 自更新、浏览器刷新都受益）。
// ===========================================================================

const BASE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

function json(body, status = 200, extraHeaders = undefined) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "application/json;charset=UTF-8",
      ...(extraHeaders || {}),
    },
  });
}

function text(body, status = 200, contentType = "text/plain;charset=UTF-8", extraHeaders = undefined) {
  return new Response(body, {
    status,
    headers: { ...BASE_HEADERS, "Content-Type": contentType, ...(extraHeaders || {}) },
  });
}

function html(body, extraHeaders = undefined) {
  return new Response(body, {
    status: 200,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "text/html;charset=UTF-8",
      "X-Frame-Options": "DENY",
      ...(extraHeaders || {}),
    },
  });
}

/** 304：只有 ETag，不重复下发内容 */
function notModified(etag, extraHeaders = undefined) {
  return new Response(null, {
    status: 304,
    headers: { ...BASE_HEADERS, ETag: etag, ...(extraHeaders || {}) },
  });
}

function etagOf(request, sha) {
  return `"${sha}"`;
}

/**
 * 静态资产响应：内容在 isolate 内已渲染并算好哈希，这里只做条件请求判断。
 * @param {Request} request
 * @param {{text: string, sha: string}} asset
 */
function assetResponse(request, asset, contentType, extraHeaders = undefined) {
  const etag = etagOf(request, asset.sha);
  if ((request.headers.get("If-None-Match") || "") === etag) {
    return notModified(etag, extraHeaders);
  }
  return new Response(asset.text, {
    status: 200,
    headers: {
      ...BASE_HEADERS,
      "Cache-Control": "private, max-age=0, must-revalidate",
      "Content-Type": contentType,
      ETag: etag,
      ...(extraHeaders || {}),
    },
  });
}

function unauthorized() {
  return new Response("Unauthorized Access. Scanner Blocked.", {
    status: 401,
    headers: {
      ...BASE_HEADERS,
      "WWW-Authenticate": 'Basic realm="Residential Proxy Security Control", charset="UTF-8"',
      "Content-Type": "text/plain;charset=UTF-8",
    },
  });
}

function notFound() {
  return text("Not Found", 404);
}

function preflight() {
  return new Response(null, {
    status: 204,
    headers: {
      ...BASE_HEADERS,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Authorization,Content-Type,If-None-Match",
      "Access-Control-Expose-Headers": "ETag",
    },
  });
}

// ===== src/db.js =====
// ===========================================================================
//  D1 访问层
//
//  要点：
//   - 建表只做一次（isolate 内缓存 Promise），失败自动清空重试；
//   - 语句按 SQL 文本缓存，避免每个请求重复 prepare；
//   - /api/nodes 读路径只留一条 SELECT，清理任务丢给 ctx.waitUntil；
//   - 配置项统一按 JSON 存 global_config，缺省值集中在 CONFIG_DEFAULTS；
//   - 心跳写库支持“增量上报”：agent 没带的字段用 COALESCE 保留旧值，
//     日志这种 12KB 的大字段不必每轮都写一遍。
// ===========================================================================

const CONFIG_KEYS = [
  "slot_map",
  "observe_countries",
  "force_switch",
  "proxy_port",
  "mode",
  "manual_node_ip",
  "youtube_check",
  "config_fetch_interval",
  "heartbeat_interval",
  "frontend_poll_interval",
  "probe_interval",
  "self_update",
  "verify_cmd",
  "active_slot_cmd",
];

const stmtCache = new Map();
let schemaPromise = null;
let lastCleanupAt = 0;

// 配置变更很少，isolate 内缓存 15 秒：/api/config、/api/overview、心跳共享，
// 面板每次轮询不再重复读 D1（全局配置只有 11 行，但请求频率高）。
const CONFIG_CACHE_TTL_MS = 60_000;
let configCache = null;

function stmt(env, sql) {
  let prepared = stmtCache.get(sql);
  if (!prepared) {
    prepared = env.DB.prepare(sql);
    stmtCache.set(sql, prepared);
  }
  return prepared;
}

function ensureSchema(env) {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await stmt(
        env,
        `CREATE TABLE IF NOT EXISTS servers (
          ip TEXT PRIMARY KEY,
          details TEXT,
          log TEXT DEFAULT '',
          candidates TEXT DEFAULT '[]',
          meta TEXT DEFAULT '{}',
          last_seen INTEGER
        )`,
      ).run();
      for (const sql of [
        `ALTER TABLE servers ADD COLUMN log TEXT DEFAULT ''`,
        `ALTER TABLE servers ADD COLUMN candidates TEXT DEFAULT '[]'`,
        `ALTER TABLE servers ADD COLUMN meta TEXT DEFAULT '{}'`,
      ]) {
        try {
          await stmt(env, sql).run();
        } catch {
          /* 列已存在 */
        }
      }
      await stmt(
        env,
        `CREATE TABLE IF NOT EXISTS global_config (
          key TEXT PRIMARY KEY,
          value TEXT
        )`,
      ).run();
      try {
        await stmt(env, `CREATE INDEX IF NOT EXISTS idx_servers_last_seen ON servers(last_seen)`).run();
      } catch {
        /* 索引失败不影响主流程 */
      }
      await stmt(
        env,
        `CREATE TABLE IF NOT EXISTS speed_tests (
          id TEXT PRIMARY KEY,
          batch_id TEXT,
          server_ip TEXT,
          node_ip TEXT,
          country TEXT,
          size_bytes INTEGER,
          concurrency INTEGER DEFAULT 1,
          status TEXT DEFAULT 'pending',
          token TEXT,
          bytes INTEGER DEFAULT 0,
          elapsed_ms INTEGER DEFAULT 0,
          mbps REAL DEFAULT 0,
          http_status INTEGER DEFAULT 0,
          error TEXT DEFAULT '',
          created_at INTEGER,
          started_at INTEGER DEFAULT 0,
          finished_at INTEGER DEFAULT 0,
          expires_at INTEGER
        )`,
      ).run();
      for (const sql of [
        // 覆盖实际查询模式：按 server_ip+status 领任务、按 batch_id 统计、按 status 扫过期、
        // 按 node_ip 查最近结果、按 created_at 排序取最新
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_node ON speed_tests(node_ip, created_at)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_server ON speed_tests(server_ip, status)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_batch ON speed_tests(batch_id, status)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_status ON speed_tests(status)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_created ON speed_tests(created_at)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_expires ON speed_tests(expires_at)`,
        `CREATE INDEX IF NOT EXISTS idx_speed_tests_country ON speed_tests(country, created_at)`,
      ]) {
        try {
          await stmt(env, sql).run();
        } catch {
          /* 索引失败不影响主流程 */
        }
      }
      // 全局黑名单：面板手动拉黑 / 解除，所有 VPS 共用
      await stmt(
        env,
        `CREATE TABLE IF NOT EXISTS node_blacklist (
          ip TEXT PRIMARY KEY,
          country TEXT DEFAULT '??',
          reason TEXT DEFAULT '',
          server_ip TEXT DEFAULT '',
          created_at INTEGER,
          updated_at INTEGER
        )`,
      ).run();
      try {
        await stmt(env, `CREATE INDEX IF NOT EXISTS idx_node_blacklist_created ON node_blacklist(created_at)`).run();
      } catch {
        /* 索引失败不影响主流程 */
      }
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

function parseJson(value, fallback) {
  if (typeof value !== "string" || !value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

function defaultConfig(basePort) {
  return {
    slot_map: { 0: "JP" },
    observe_countries: ["JP", "US", "SG", "HK", "TW", "GB", "DE", "TH"],
    force_switch: {},
    proxy_port: basePort,
    mode: "auto",
    manual_node_ip: "",
    youtube_check: false,
    config_fetch_interval: 15,
    heartbeat_interval: 30,
    frontend_poll_interval: 10,
    probe_interval: 300,
    self_update: true,
    verify_cmd: { at: 0, country: "" },
    active_slot_cmd: { at: 0, slot: 0, server_ip: "" },
  };
}

function normalizeObserveCountries(raw) {
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(/[,\s]+/)
      : [];
  const out = [];
  for (const item of list) {
    const code = String(item || "").trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(code) && !out.includes(code)) out.push(code);
  }
  return out;
}

/**
 * 手动节点 IP 清洗。
 *
 * 历史 bug：`putConfig` 存的是 JSON 字符串，而读取时没解析 —— 于是
 * `1.2.3.4` 读回来是 `"1.2.3.4"`（带引号），面板再保存一次就变成
 * `"\"1.2.3.4\""`，来回几次引号/反斜杠越滚越多（面板上看到一团转义）。
 * 这里反复剥壳，把已经写坏的数据也能救回来：
 *   - 一层层去掉 JSON 包裹的引号；
 *   - 清掉残留的引号和反斜杠；
 *   - 最后按 IP / 主机名允许的字符集校验，不合法就返回空串。
 */
function normalizeManualNodeIp(raw) {
  let value = typeof raw === "string" ? raw : String(raw ?? "");
  for (let round = 0; round < 6; round += 1) {
    const trimmed = value.trim();
    if (!trimmed) return "";
    if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (typeof parsed === "string") {
          value = parsed;
          continue;
        }
      } catch {
        /* 不是合法 JSON，走下面的兜底清洗 */
      }
    }
    value = trimmed;
    break;
  }
  value = value.replace(/["\\]/g, "").trim();
  if (!value || value.length > 64) return "";
  return /^[A-Za-z0-9._:-]+$/.test(value) ? value : "";
}

async function getConfig(env, basePort) {
  await ensureSchema(env);
  const defaults = defaultConfig(basePort);
  const { results } = await stmt(
    env,
    `SELECT key, value FROM global_config WHERE key IN (${CONFIG_KEYS.map(() => "?").join(",")})`,
  )
    .bind(...CONFIG_KEYS)
    .all();

  const config = { ...defaults };
  for (const row of results || []) {
    switch (row.key) {
      case "slot_map": {
        const parsed = parseJson(row.value, {});
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) config.slot_map = parsed;
        break;
      }
      case "observe_countries": {
        const parsed = parseJson(row.value, null);
        if (Array.isArray(parsed) || typeof parsed === "string") {
          config.observe_countries = normalizeObserveCountries(parsed);
        }
        break;
      }
      case "force_switch": {
        const parsed = parseJson(row.value, {});
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) config.force_switch = parsed;
        break;
      }
      case "verify_cmd": {
        const parsed = parseJson(row.value, {});
        if (parsed && typeof parsed === "object") {
          config.verify_cmd = { at: Number(parsed.at) || 0, country: String(parsed.country || "") };
        }
        break;
      }
      case "active_slot_cmd": {
        const parsed = parseJson(row.value, {});
        if (parsed && typeof parsed === "object") {
          config.active_slot_cmd = {
            at: Number(parsed.at) || 0,
            slot: clampInt(parsed.slot, 0, 31, 0),
            server_ip: String(parsed.server_ip || ""),
          };
        }
        break;
      }
      case "proxy_port": {
        const port = Number.parseInt(row.value, 10);
        if (Number.isInteger(port) && port >= 1 && port <= 65535) config.proxy_port = port;
        break;
      }
      case "mode": {
        // 存的是 JSON，string 会被写成 "\"manual\""，必须解析后再比较
        const parsed = parseJson(row.value, "auto");
        config.mode = parsed === "manual" ? "manual" : "auto";
        break;
      }
      case "manual_node_ip":
        config.manual_node_ip = normalizeManualNodeIp(parseJson(row.value, ""));
        break;
      case "youtube_check":
        config.youtube_check = row.value === "true";
        break;
      case "config_fetch_interval":
        config.config_fetch_interval = clampConfigInt(row.value, 5, 3600, 15);
        break;
      case "heartbeat_interval":
        config.heartbeat_interval = clampConfigInt(row.value, 10, 3600, 30);
        break;
      case "frontend_poll_interval":
        config.frontend_poll_interval = clampConfigInt(row.value, 5, 300, 10);
        break;
      case "probe_interval":
        config.probe_interval = clampConfigInt(row.value, 30, 3600, 300);
        break;
      case "self_update":
        config.self_update = row.value !== "false";
        break;
      default:
        break;
    }
  }
  // 手动模式但节点被清洗成空（脏数据 / 节点已下线）：退回自动，避免 agent 一直等一个不存在的节点
  if (config.mode === "manual" && !config.manual_node_ip) config.mode = "auto";
  return config;
}

function clampConfigInt(value, min, max, fallback) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

/** 只写传入的键，value 统一 JSON 序列化 */
async function putConfig(env, entries) {
  await ensureSchema(env);
  for (const [key, value] of Object.entries(entries)) {
    if (!CONFIG_KEYS.includes(key)) continue;
    await stmt(
      env,
      `INSERT INTO global_config (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    )
      .bind(key, JSON.stringify(value))
      .run();
  }
  invalidateConfigCache();
}

async function getConfigCached(env, basePort) {
  const now = Date.now();
  if (configCache && configCache.basePort === basePort && now - configCache.at < CONFIG_CACHE_TTL_MS) {
    return configCache.value;
  }
  const value = await getConfig(env, basePort);
  configCache = { basePort, at: now, value };
  return value;
}

function invalidateConfigCache() {
  configCache = null;
}

/**
 * 心跳落库：允许 agent 只上报变化的部分。
 *   - 传入 null 的字段（log / candidates / details）保持库里旧值；
 *   - 日志是 12KB 的大字段，agent 现在只在内容变化或超时后才带上。
 */
async function saveReport(env, report) {
  await ensureSchema(env);
  await stmt(
    env,
    `INSERT INTO servers (ip, details, log, candidates, meta, last_seen) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(ip) DO UPDATE SET
       details = COALESCE(excluded.details, servers.details),
       log = COALESCE(excluded.log, servers.log, ''),
       candidates = COALESCE(excluded.candidates, servers.candidates),
       meta = COALESCE(excluded.meta, servers.meta),
       last_seen = excluded.last_seen`,
  )
    .bind(
      report.ip,
      report.details == null ? null : JSON.stringify(report.details),
      report.log == null ? null : report.log,
      report.candidates == null ? null : JSON.stringify(report.candidates),
      JSON.stringify(report.meta || {}),
      Date.now(),
    )
    .run();
}

async function listServers(env, limit = 100) {
  await ensureSchema(env);
  // 显式列出需要的列，避免 SELECT * 把将来新增的大字段也整列拉出来
  const { results } = await stmt(
    env,
    `SELECT ip, details, log, candidates, meta, last_seen FROM servers ORDER BY last_seen DESC LIMIT ?`,
  )
    .bind(limit)
    .all();
  return results || [];
}

function scheduleCleanup(env, ctx) {
  const now = Date.now();
  if (now - lastCleanupAt < 60_000) return;
  lastCleanupAt = now;
  const cutoff = now - 120_000;
  const task = stmt(env, `DELETE FROM servers WHERE last_seen < ?`)
    .bind(cutoff)
    .run()
    .catch(() => undefined);
  // 测速任务：结果保留 24 小时；超时未完成的先标记 expired
  const expireTask = expireSpeedTasks(env, now);
  // 已完成的记录只保留最近 2 小时，避免 speed_tests 表无限膨胀导致全表扫描放大
  const pruneTask = stmt(
    env,
    `DELETE FROM speed_tests
      WHERE (status IN ('done','failed','expired') AND finished_at > 0 AND finished_at < ?)
         OR (status IN ('pending','assigned','running') AND created_at < ?)`,
  )
    .bind(now - 2 * 3600_000, now - 3600_000)
    .run()
    .catch(() => undefined);
  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(Promise.all([task, expireTask, pruneTask]).catch(() => undefined));
  }
}

// ===========================================================================
//  「面板是否在看」标记
//
//  面板每轮轮询都会打一下 /api/overview，这里顺手把 panel_until 刷成 now+90s
//  （isolate 内 45s 节流，最多 45 秒才写一次 D1）；agent 心跳时读这个标记，
//  面板关掉 90 秒后标记过期 → agent 连 journalctl 都不跑、日志字段也不上传。
// ===========================================================================
const PANEL_WATCH_WINDOW_MS = 90_000;
const PANEL_WATCH_MARK_INTERVAL_MS = 45_000;
const PANEL_UNTIL_CACHE_MS = 15_000;
let lastPanelMarkAt = 0;
let panelUntilCache = { at: 0, until: 0 };

/** 面板轮询一下就算「在看」，节流写库（写成 waitUntil，不阻塞响应） */
function markPanelSeen(env, ctx) {
  const now = Date.now();
  if (now - lastPanelMarkAt < PANEL_WATCH_MARK_INTERVAL_MS) return;
  lastPanelMarkAt = now;
  // 同一个 isolate 立刻生效，不用等缓存过期
  panelUntilCache = { at: now, until: now + PANEL_WATCH_WINDOW_MS };
  const task = stmt(
    env,
    `INSERT INTO global_config (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
  )
    .bind("panel_until", String(now + PANEL_WATCH_WINDOW_MS))
    .run()
    .catch(() => undefined);
  if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(task);
}

/** agent 心跳时调用：面板是否还在看（读失败时保持旧行为，别把日志彻底掐掉） */
async function isPanelWatching(env) {
  const now = Date.now();
  if (now - panelUntilCache.at < PANEL_UNTIL_CACHE_MS) return panelUntilCache.until > now;
  try {
    const row = await stmt(env, `SELECT value FROM global_config WHERE key = ?`)
      .bind("panel_until")
      .first();
    const until = Number(row && row.value) || 0;
    panelUntilCache = { at: now, until };
    return until > now;
  } catch {
    return true;
  }
}

/** 测试用：清空 isolate 内缓存 */
function resetDbState() {
  schemaPromise = null;
  stmtCache.clear();
  lastCleanupAt = 0;
  configCache = null;
  lastPanelMarkAt = 0;
  panelUntilCache = { at: 0, until: 0 };
}

// ===== src/stats.js =====
// ===========================================================================
//  地区可用性聚合
//
//  数据来源：每台 VPS 心跳上报的 candidates（节点池快照）+ details（在跑槽位）。
//  节点状态由 agent 端强制探测后给出：
//    available —— TCP 探测通过（或已被真实隧道验证过）
//    pending   —— 尚未探测 / 正在重测
//    dead      —— 连续探测失败，判定下线
//  这里只做聚合，不猜状态：agent 没给 state 时按 probe_* 字段推导。
// ===========================================================================

const VALID_STATES = new Set(["available", "pending", "dead", "openvpn_failed"]);
const ONLINE_WINDOW_MS = 180_000;

function normalizeCountry(value) {
  const code = String(value || "").trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) ? code : "??";
}

function nodeState(node) {
  if (!node || typeof node !== "object") return "pending";
  if (node.dead === true) return "dead";
  if (node.speed_ok !== true) return "pending";
  // 正在冷却才算失败；冷却一过，历史失败计数不再永久否决已通过测速的节点
  const cooldownUntil = Number(node.cooldown_until) || 0;
  if (cooldownUntil > Date.now()) return "openvpn_failed";
  if (node.tunnel_ok === true || node.speed_ok === true) return "available";
  if (Number(node.probe_fail || 0) >= 3) return "dead";
  return "pending";
}

function positiveInt(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
}

/**
 * @param {Array<{ip:string,last_seen:number,details:any[],candidates:any[],meta:any}>} servers
 * @param {number} now
 */
function aggregateStats(servers, now = Date.now(), blacklist = null) {
  const regions = new Map();
  const seenNodes = new Set();
  const totals = {
    nodes: 0,
    available: 0,
    pending: 0,
    dead: 0,
    openvpn_failed: 0,
    tunnel: 0,
    countries: 0,
    available_countries: 0,
    servers: servers.length,
    servers_online: 0,
    slots: 0,
  };
  const verify = { running: false, checked: 0, total: 0, pass: 0, last_full_at: 0, last_at: 0 };
  const serverSummary = [];
  let probeWarning = false;

  for (const server of servers) {
    const online = Number(server.last_seen || 0) > now - ONLINE_WINDOW_MS;
    if (online) totals.servers_online += 1;

    const details = Array.isArray(server.details) ? server.details : [];
    totals.slots += details.length;

    let serverAvailable = 0;
    let serverNodes = 0;
    const candidates = Array.isArray(server.candidates) ? server.candidates : [];

    for (const node of candidates) {
      const ip = String(node && node.ip ? node.ip : "").trim();
      if (!ip || seenNodes.has(ip)) continue;
      if (blacklist && blacklist.has(ip)) continue; // 拉黑的节点不计入统计
      seenNodes.add(ip);

      const country = normalizeCountry(node.country);
      const state = nodeState(node);
      let region = regions.get(country);
      if (!region) {
        region = {
          country,
          total: 0,
          available: 0,
          pending: 0,
          dead: 0,
          openvpn_failed: 0,
          tunnel: 0,
          latency_sum: 0,
          latency_count: 0,
          best_ms: 0,
          best_ip: "",
          last_ok_at: 0,
        };
        regions.set(country, region);
      }

      region.total += 1;
      totals.nodes += 1;
      serverNodes += 1;
      if (state === "available") {
        region.available += 1;
        serverAvailable += 1;
        totals.available += 1;
        const latency = positiveInt(node.probe_ms) || positiveInt(node.ping);
        if (latency > 0) {
          region.latency_sum += latency;
          region.latency_count += 1;
          if (!region.best_ms || latency < region.best_ms) {
            region.best_ms = latency;
            region.best_ip = ip;
          }
        }
        const okAtRaw = Number(node.probe_at) || 0;
        const okAt = okAtRaw > 0 && okAtRaw < 1e12 ? okAtRaw * 1000 : okAtRaw;
        if (okAt > region.last_ok_at) region.last_ok_at = okAt;
      } else if (state === "dead") {
        region.dead += 1;
        totals.dead += 1;
      } else if (state === "openvpn_failed") {
        region.openvpn_failed += 1;
        totals.openvpn_failed += 1;
      } else {
        region.pending += 1;
        totals.pending += 1;
      }

      if (node.tunnel_ok === true) {
        region.tunnel += 1;
        totals.tunnel += 1;
      }
    }

    const meta = server.meta && typeof server.meta === "object" ? server.meta : {};
    if (meta.probe_guard && meta.probe_guard.intercepted === true) probeWarning = true;
    const metaVerify = meta.verify && typeof meta.verify === "object" ? meta.verify : null;
    if (metaVerify) {
      if (metaVerify.running) verify.running = true;
      verify.checked += Number(metaVerify.checked) || 0;
      verify.total += Number(metaVerify.total) || 0;
      verify.pass += Number(metaVerify.pass) || 0;
      verify.last_full_at = Math.max(verify.last_full_at, Number(metaVerify.last_full_at) || 0);
      verify.last_at = Math.max(verify.last_at, Number(metaVerify.last_at) || 0);
    }

    serverSummary.push({
      ip: server.ip,
      last_seen: Number(server.last_seen) || 0,
      online,
      slots: details.length,
      nodes: serverNodes,
      available: serverAvailable,
      candidates_total: Number(meta.reservoir) || candidates.length,
      active_slot: Number(meta.active_slot) || 0,
    });
  }

  const regionList = [...regions.values()].map((region) => ({
    country: region.country,
    total: region.total,
    available: region.available,
    pending: region.pending,
    dead: region.dead,
    openvpn_failed: region.openvpn_failed,
    tunnel: region.tunnel,
    avg_ms: region.latency_count ? Math.round(region.latency_sum / region.latency_count) : 0,
    best_ms: region.best_ms,
    best_ip: region.best_ip,
    last_ok_at: region.last_ok_at,
  }));

  regionList.sort(
    (a, b) =>
      b.available - a.available ||
      b.total - a.total ||
      a.country.localeCompare(b.country),
  );

  totals.countries = regionList.length;
  totals.available_countries = regionList.filter((region) => region.available > 0).length;

  return {
    updated_at: now,
    totals,
    regions: regionList,
    verify,
    probe_warning: probeWarning,
    servers: serverSummary,
  };
}

// ===== src/render.js =====
// ===========================================================================
//  页面 / 脚本渲染 + 脚本哈希
//
//  开销模型（与面板设计一致）：
//   - 哈希直接对“渲染后的脚本文本”在内存里算，不落 D1、不读 D1；
//   - 渲染结果和哈希一起缓存在 isolate 里，同一实例后续请求直接复用，
//     只有凭证 / 端口 / origin 变化才重算（几 KB 文本的 sha256，微秒级）；
//   - 缓存的东西只有 CPU + 内存，isolate 被回收后重建时重算一次。
//  agent 每次心跳拿到这两个哈希，与本地文件比对，只有不一致才下载。
// ===========================================================================

const dashboardHtml = ASSET_DASHBOARD_HTML;
const agentScript = ASSET_AGENT_SH;
const proxyScript = ASSET_PROXY_SERVER_PY;
const managerScript = ASSET_LITE_MANAGER_PY;

function htmlEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Python 字符串字面量：JSON 字符串就是合法的 Python 字符串 */
function pyString(value) {
  return JSON.stringify(String(value));
}

function renderDashboard(cfg) {
  return dashboardHtml
    .replaceAll("{{ORIGIN}}", htmlEscape(cfg.origin))
    .replaceAll("{{WEB_USER}}", htmlEscape(cfg.webUser))
    .replaceAll("{{WEB_PASS}}", htmlEscape(cfg.webPass))
    .replaceAll("{{PROXY_USER}}", htmlEscape(cfg.proxyUser))
    .replaceAll("{{PROXY_PASS}}", htmlEscape(cfg.proxyPass))
    .replaceAll("{{PROXY_PORT}}", String(cfg.proxyPort));
}

/** curl --config 文件里 user = "..." 的取值：转义反斜杠与双引号，禁止换行 */
function curlConfigSafe(value) {
  const text = String(value ?? "");
  if (/[\r\n]/.test(text)) return "";
  return text.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function renderAgent(cfg) {
  return agentScript
    .replaceAll("{{ORIGIN}}", cfg.origin)
    .replaceAll("{{WEB_USER}}", curlConfigSafe(cfg.webUser))
    .replaceAll("{{WEB_PASS}}", curlConfigSafe(cfg.webPass));
}

function renderProxyScript(cfg) {
  return proxyScript
    .replaceAll("{{PROXY_USER}}", pyString(cfg.proxyUser))
    .replaceAll("{{PROXY_PASS}}", pyString(cfg.proxyPass));
}

function renderManagerScript(cfg) {
  return managerScript
    .replaceAll("{{C2_URL}}", pyString(cfg.origin))
    .replaceAll("{{WEB_USER}}", pyString(cfg.webUser))
    .replaceAll("{{WEB_PASS}}", pyString(cfg.webPass))
    .replaceAll("{{PROXY_PORT}}", String(cfg.proxyPort));
}

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  return toHex(await crypto.subtle.digest("SHA-256", bytes));
}

/** 渲染 + 摘要缓存：key 只跟“影响渲染结果的变量”有关 */
const assetCache = new Map();
const ASSET_CACHE_MAX = 8;

function assetKey(cfg) {
  return [cfg.origin, cfg.webUser, cfg.webPass, cfg.proxyUser, cfg.proxyPass, cfg.proxyPort].join("|");
}

/**
 * 一次性拿到四份渲染结果 + 各自的 sha256。
 * 同一个 isolate 内只算一次，后续请求是纯内存命中。
 */
function getAssets(cfg) {
  const key = assetKey(cfg);
  const cached = assetCache.get(key);
  if (cached) return cached;

  const promise = (async () => {
    const dashboard = renderDashboard(cfg);
    const agent = renderAgent(cfg);
    const manager = renderManagerScript(cfg);
    const proxy = renderProxyScript(cfg);
    const [dashboardSha, agentSha, managerSha, proxySha] = await Promise.all([
      sha256(dashboard),
      sha256(agent),
      sha256(manager),
      sha256(proxy),
    ]);
    return {
      dashboard: { text: dashboard, sha: dashboardSha },
      agent: { text: agent, sha: agentSha },
      manager: { text: manager, sha: managerSha },
      proxy: { text: proxy, sha: proxySha },
      generated_at: Date.now(),
    };
  })().catch((error) => {
    assetCache.delete(key);
    throw error;
  });

  // 只保留最近的几组（正常情况下永远只有 1 组）
  if (assetCache.size >= ASSET_CACHE_MAX) assetCache.clear();
  assetCache.set(key, promise);
  return promise;
}

/** 脚本哈希：心跳 / 配置响应里下发给 agent，用于自更新比对 */
async function getScriptHashes(cfg) {
  const assets = await getAssets(cfg);
  return {
    manager: assets.manager.sha,
    proxy: assets.proxy.sha,
    generated_at: assets.generated_at,
  };
}

/** 测试用：清空渲染 / 哈希缓存 */
function resetScriptHashes() {
  assetCache.clear();
}

// ===== src/api.js =====
// ===========================================================================
//  /api/* 路由
//
//  与原版接口保持兼容：/api/config、/api/switch、/api/report、/api/proxies、/api/nodes。
//  新增：
//    GET  /api/overview  —— 面板一次拿齐 stats + VPS 矩阵 + 配置 + 脚本哈希
//                           （每轮只发 1 个请求，带 ETag，内容没变直接 304）
//    GET  /api/stats     —— 按地区聚合的可用性统计（保留给外部调用）
//    POST /api/verify    —— 强制全量（或指定地区）重新检测节点
//    GET  /api/nodes?country=JP&state=available  —— 节点明细（面板下钻 / 手动选点）
//
//  /api/report 的响应会顺带下发最新配置和脚本哈希：
//    - agent 不再每 15 秒单独拉一次配置（省掉 2/3 的 agent 请求）；
//    - agent 比对脚本哈希，只有变化时才下载并重启，实现自更新；
//    - 上报允许“只带变化的部分”（log 为 null 时保留库里旧日志）。
// ===========================================================================






/** 面板「实时直播」只回传最近这么多行；面板没开时一行都不传 */
const LOG_PREVIEW_LINES = 15;

const PREDEFINED_COUNTRIES = [
  "AE", "AR", "AT", "AU", "BD", "BE", "BG", "BH", "BR", "CA", "CH", "CL", "CN", "CO", "CR",
  "CY", "CZ", "DE", "DK", "EE", "EG", "ES", "FI", "FR", "GB", "GR", "HK", "HR", "HU", "ID",
  "IE", "IL", "IN", "IQ", "IR", "IS", "IT", "JM", "JO", "JP", "KE", "KH", "KR", "KW", "KZ",
  "LA", "LB", "LK", "LT", "LU", "LV", "MA", "MD", "MM", "MN", "MO", "MX", "MY", "NG", "NL",
  "NO", "NP", "NZ", "OM", "PA", "PE", "PH", "PK", "PL", "PT", "QA", "RO", "RS", "RU", "SA",
  "SE", "SG", "SI", "SK", "TH", "TR", "TW", "UA", "US", "UY", "UZ", "VE", "VN", "ZA",
];

const MAX_CANDIDATES = 600;
const MAX_LOG = 12_000;

// ------------------------------------------------------------------ 节点测速
const SPEED_TEST_TARGET = "https://speed.cloudflare.com/__down";
const SPEED_MIN_MB = 1;
const SPEED_MAX_MB = 100;
const SPEED_MAX_CONCURRENCY = 8;
// 任务/结果保留 24 小时；单个任务被领取后 10 分钟内未完成则判为超时
const SPEED_TASK_TTL_MS = 24 * 60 * 60 * 1000;
const SPEED_RUN_TIMEOUT_MS = 10 * 60 * 1000;

async function expireSpeedTasks(env, now) {
  try {
    // 只处理确实过期的行；配合 idx_speed_tests_expires 走索引，避免全表 UPDATE
    await stmt(
      env,
      `UPDATE speed_tests SET status = 'expired', finished_at = ? WHERE expires_at < ? AND status IN ('pending','assigned')`,
    )
      .bind(now, now)
      .run();
    await stmt(
      env,
      `UPDATE speed_tests SET status = 'expired', finished_at = ? WHERE started_at > 0 AND started_at < ? AND status IN ('assigned','running')`,
    )
      .bind(now, now - SPEED_RUN_TIMEOUT_MS)
      .run();
  } catch {
    /* 忽略清理错误 */
  }
}

function speedTargetUrl(sizeBytes) {
  return `${SPEED_TEST_TARGET}?bytes=${Math.max(1, Number(sizeBytes) || 1)}`;
}

/** 读取全局黑名单（面板手动拉黑，所有 VPS 共用） */
async function listBlacklist(env, limit = 500) {
  await ensureSchema(env);
  const { results } = await stmt(
    env,
    `SELECT ip, country, reason, server_ip, created_at, updated_at FROM node_blacklist ORDER BY created_at DESC LIMIT ?`,
  )
    .bind(clampInt(limit, 1, 2000, 500))
    .all();
  return results || [];
}

/** 黑名单 IP 集合：用于过滤候选 / 放宽测速归属校验（isolate 内缓存，黑名单变动极少） */
let blacklistIpCache = { at: 0, ips: new Set() };
let blacklistRowsCache = { at: 0, rows: [] };
const BLACKLIST_IP_CACHE_MS = 60_000;

async function blacklistIpSet(env) {
  const now = Date.now();
  if (now - blacklistIpCache.at < BLACKLIST_IP_CACHE_MS) return blacklistIpCache.ips;
  const rows = await listBlacklist(env, 2000);
  const ips = new Set();
  for (const row of rows) if (row && row.ip) ips.add(String(row.ip));
  blacklistIpCache = { at: now, ips };
  blacklistRowsCache = { at: now, rows };
  return ips;
}

/** 心跳下发用：同样走缓存，避免每 30 秒读一次整表 */
async function blacklistRowsCached(env) {
  const now = Date.now();
  if (now - blacklistRowsCache.at < BLACKLIST_IP_CACHE_MS) return blacklistRowsCache.rows;
  const rows = await listBlacklist(env, 2000);
  blacklistRowsCache = { at: now, rows };
  blacklistIpCache = {
    at: now,
    ips: new Set(rows.map((row) => String(row.ip)).filter(Boolean)),
  };
  return rows;
}

/** 黑名单变更后立即失效缓存 */
function invalidateBlacklistCache() {
  blacklistIpCache = { at: 0, ips: new Set() };
  blacklistRowsCache = { at: 0, rows: [] };
}

/** 拉黑：写入黑名单，同时让该节点立刻从候选快照中消失 */
async function addToBlacklist(env, entries) {
  await ensureSchema(env);
  const now = Date.now();
  const insert = env.DB.prepare(
    `INSERT INTO node_blacklist (ip, country, reason, server_ip, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(ip) DO UPDATE SET
       country = excluded.country,
       reason = excluded.reason,
       server_ip = excluded.server_ip,
       updated_at = excluded.updated_at`,
  );
  const rows = entries.map((entry) =>
    insert.bind(
      entry.ip,
      entry.country || "??",
      entry.reason || "手动拉黑",
      entry.server_ip || "",
      now,
      now,
    ),
  );
  for (let i = 0; i < rows.length; i += 50) {
    await env.DB.batch(rows.slice(i, i + 50));
  }
  invalidateBlacklistCache();
  return entries.length;
}

/** 解除黑名单：删除记录，节点即可重新进入池子 */
async function removeFromBlacklist(env, ips) {
  await ensureSchema(env);
  let removed = 0;
  for (const ip of ips) {
    const upd = await stmt(env, `DELETE FROM node_blacklist WHERE ip = ?`).bind(ip).run();
    if (upd && upd.meta) removed += Number(upd.meta.changes || 0);
  }
  invalidateBlacklistCache();
  return removed;
}

function formatSpeedTask(row) {
  return {
    id: row.id,
    node_ip: row.node_ip,
    server_ip: row.server_ip,
    country: row.country,
    status: row.status,
    size_bytes: Number(row.size_bytes) || 0,
    bytes: Number(row.bytes) || 0,
    elapsed_ms: Number(row.elapsed_ms) || 0,
    mbps: Number(row.mbps) || 0,
    http_status: Number(row.http_status) || 0,
    error: row.error || "",
    created_at: Number(row.created_at) || 0,
    started_at: Number(row.started_at) || 0,
    finished_at: Number(row.finished_at) || 0,
  };
}

/**
 * agent 心跳时领取待执行的测速任务：
 *  - 按 batch 的 concurrency 限制全局同时测速节点数（1=顺序，2=两个同时）；
 *  - 条件 UPDATE 抢占 pending → assigned，防止重复下发。
 */
async function claimSpeedTasks(env, serverIp, now) {
  try {
    await ensureSchema(env);
    // 先用索引做一次极小的探测：没有待领取任务就直接返回，不做任何扫描
    const pending = await stmt(
      env,
      `SELECT id FROM speed_tests WHERE server_ip = ? AND status = 'pending' LIMIT 1`,
    )
      .bind(serverIp)
      .first();
    if (!pending) return [];

    const { results: pendingRows } = await stmt(
      env,
      `SELECT * FROM speed_tests WHERE server_ip = ? AND status = 'pending' AND expires_at > ? ORDER BY created_at ASC LIMIT 50`,
    )
      .bind(serverIp, now)
      .all();
    if (!pendingRows || !pendingRows.length) return [];
    // 一次 GROUP BY 拿到所有 batch 的进行中数量，避免循环内逐个 COUNT
    const batchIds = [...new Set(pendingRows.map((row) => row.batch_id))];
    const runningByBatch = new Map();
    if (batchIds.length) {
      const placeholders = batchIds.map(() => "?").join(",");
      const { results: countRows } = await stmt(
        env,
        `SELECT batch_id, COUNT(*) AS c FROM speed_tests
          WHERE batch_id IN (${placeholders}) AND status IN ('assigned','running')
          GROUP BY batch_id`,
      )
        .bind(...batchIds)
        .all();
      for (const row of countRows || []) {
        runningByBatch.set(row.batch_id, Number(row.c) || 0);
      }
    }
    const claimed = [];
    for (const row of pendingRows) {
      const limit = Math.max(1, Number(row.concurrency) || 1);
      const running = runningByBatch.get(row.batch_id) || 0;
      if (running >= limit) continue;
      const upd = await stmt(
        env,
        `UPDATE speed_tests SET status = 'assigned', started_at = CASE WHEN started_at = 0 THEN ? ELSE started_at END WHERE id = ? AND status = 'pending'`,
      )
        .bind(now, row.id)
        .run();
      if (upd && upd.meta && Number(upd.meta.changes) > 0) {
        runningByBatch.set(row.batch_id, running + 1);
        claimed.push({
          id: row.id,
          token: row.token,
          node_ip: row.node_ip,
          server_ip: row.server_ip,
          size_bytes: Number(row.size_bytes) || 0,
          target_url: speedTargetUrl(row.size_bytes),
        });
      }
    }
    return claimed;
  } catch {
    return [];
  }
}

/**
 * 返回该 VPS 最近一次人工测速为失败的节点。
 * agent 心跳时据此把这些节点移出候选池，避免失败节点长期挂在面板上。
 */
async function latestFailedSpeedNodes(env, serverIp, now) {
  try {
    await ensureSchema(env);
    const { results } = await stmt(
      env,
      `SELECT node_ip, error, finished_at
         FROM (
           SELECT node_ip, error, finished_at, status,
                  ROW_NUMBER() OVER (
                    PARTITION BY node_ip
                    ORDER BY created_at DESC, id DESC
                  ) AS rn
             FROM speed_tests
            WHERE server_ip = ? AND created_at >= ?
         )
        WHERE rn = 1 AND status = 'failed' AND finished_at >= ?
        LIMIT 200`,
    )
      .bind(serverIp, now - 2 * 3600_000, now - 2 * 3600_000)
      .all();
    return (results || []).map((row) => ({
      ip: row.node_ip,
      error: row.error || "测速失败",
      finished_at: row.finished_at,
    }));
  } catch {
    return [];
  }
}

function clampInt(value, min, max, fallback) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

function shortStr(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

/** 兼容旧版 agent 的秒级时间戳，统一换算成毫秒 */
function toMillis(value) {
  const parsed = clampInt(value, 0, 9e12, 0);
  if (parsed > 0 && parsed < 1e12) return parsed * 1000;
  return parsed;
}

function sanitizeNode(raw) {
  if (!raw || typeof raw !== "object") return null;
  const ip = shortStr(raw.ip, 64);
  if (!ip) return null;
  return {
    ip,
    country: normalizeCountry(raw.country),
    ping: clampInt(raw.ping, 0, 99_999, 9_999),
    port: clampInt(raw.port, 0, 65_535, 0),
    proto: shortStr(raw.proto, 8).toLowerCase(),
    state: nodeState(raw),
    probe_ok: raw.probe_ok === true,
    probe_ms: clampInt(raw.probe_ms, 0, 99_999, 0),
    probe_at: toMillis(raw.probe_at),
    probe_fail: clampInt(raw.probe_fail, 0, 99, 0),
    dead: raw.dead === true,
    tunnel_ok: raw.tunnel_ok === true,
    speed_status: shortStr(raw.speed_status, 16),
    speed_ok: raw.speed_ok === true,
    speed_mbps: Math.max(0, Math.min(100000, Number(raw.speed_mbps) || 0)),
    speed_bytes: clampInt(raw.speed_bytes, 0, 500_000_000, 0),
    speed_elapsed_ms: clampInt(raw.speed_elapsed_ms, 0, 600_000, 0),
    speed_checked_at: toMillis(raw.speed_checked_at),
    speed_error: shortStr(raw.speed_error, 180),
    openvpn_fail_count: clampInt(raw.openvpn_fail_count, 0, 99, 0),
    openvpn_fail_at: toMillis(raw.openvpn_fail_at),
    openvpn_error: shortStr(raw.openvpn_error, 180),
    cooldown_until: toMillis(raw.cooldown_until),
  };
}

function sanitizeReport(raw) {
  if (!raw || typeof raw !== "object") return null;
  const ip = shortStr(raw.ip, 64);
  if (!ip) return null;

  // null = “本字段没变化，保留库里旧值”，避免每轮都重复写 12KB 日志
  const details = Array.isArray(raw.details)
    ? raw.details.slice(0, 8).map((detail) => ({
        slot: clampInt(detail?.slot, 0, 32, 0),
        country: normalizeCountry(detail?.country),
        port: clampInt(detail?.port, 0, 65_535, 0),
        connected_time: clampInt(detail?.connected_time, 0, 31_536_000, 0),
        node_ip: shortStr(detail?.node_ip, 64),
        exit_ip: shortStr(detail?.exit_ip, 64),
        tunnel_ok: detail?.tunnel_ok === true,
        role: detail?.role === "standby" ? "standby" : "primary",
        active: detail?.active === true,
      }))
    : null;

  const candidates = Array.isArray(raw.candidates)
    ? raw.candidates.slice(0, MAX_CANDIDATES).map(sanitizeNode).filter(Boolean)
    : null;

  const meta = {
    reservoir: clampInt(raw.meta?.reservoir, 0, 100_000, candidates ? candidates.length : 0),
    version: shortStr(raw.meta?.version, 32),
    active_slot: clampInt(raw.meta?.active_slot, 0, 32, 0),
    probe_interval: clampInt(raw.meta?.probe_interval, 0, 3600, 0),
    verify: {
      running: raw.meta?.verify?.running === true,
      checked: clampInt(raw.meta?.verify?.checked, 0, 1_000_000, 0),
      total: clampInt(raw.meta?.verify?.total, 0, 1_000_000, 0),
      pass: clampInt(raw.meta?.verify?.pass, 0, 1_000_000, 0),
      last_full_at: toMillis(raw.meta?.verify?.last_full_at),
      last_at: toMillis(raw.meta?.verify?.last_at),
    },
    probe_guard: {
      intercepted: raw.meta?.probe_guard?.intercepted === true,
      checked_at: toMillis(raw.meta?.probe_guard?.checked_at),
    },
    // agent 自更新状态：面板据此显示“脚本是否最新”
    script: {
      manager: shortStr(raw.meta?.script?.manager, 16),
      proxy: shortStr(raw.meta?.script?.proxy, 16),
      self_update: raw.meta?.script?.self_update !== false,
      checked_at: toMillis(raw.meta?.script?.checked_at),
      updated_at: toMillis(raw.meta?.script?.updated_at),
    },
  };

  return {
    ip,
    details,
    log: typeof raw.log === "string" ? raw.log.slice(-MAX_LOG) : null,
    candidates,
    meta,
  };
}

function parseServerRow(row) {
  const parse = (value, fallback) => {
    try {
      const parsed = JSON.parse(value || "");
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch {
      return fallback;
    }
  };
  const details = parse(row.details, []);
  const candidates = parse(row.candidates, []);
  return {
    ip: row.ip,
    last_seen: Number(row.last_seen) || 0,
    log: typeof row.log === "string" ? row.log : "",
    details: Array.isArray(details) ? details : [],
    candidates: Array.isArray(candidates) ? candidates : [],
    meta: parse(row.meta, {}),
  };
}

function collectNodes(servers, { country = "", state = "", limit = 300, blacklist = null } = {}) {
  const seen = new Set();
  const nodes = [];
  for (const server of servers) {
    for (const raw of server.candidates) {
      const node = sanitizeNode(raw);
      if (!node || seen.has(node.ip)) continue;
      if (blacklist && blacklist.has(node.ip)) continue; // 拉黑的节点不展示
      if (country && node.country !== country) continue;
      if (state && node.state !== state) continue;
      seen.add(node.ip);
      nodes.push({ ...node, server: server.ip, last_seen: server.last_seen });
    }
  }
  nodes.sort(
    (a, b) =>
      (a.probe_ms || a.ping || 99_999) - (b.probe_ms || b.ping || 99_999) ||
      a.country.localeCompare(b.country),
  );
  return nodes.slice(0, limit);
}

function normalizeSlotMap(raw, fallback) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
  const map = {};
  for (const [slot, value] of Object.entries(raw)) {
    const index = Number.parseInt(slot, 10);
    if (!Number.isInteger(index) || index < 0 || index > 31) continue;
    const code = String(value || "").trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code)) continue;
    map[index] = code;
  }
  return Object.keys(map).length ? map : fallback;
}

function countStates(candidates) {
  const counts = { total: candidates.length, available: 0, pending: 0, dead: 0, openvpn_failed: 0, tunnel: 0 };
  for (const node of candidates) {
    const state = nodeState(node);
    if (state === "available") counts.available += 1;
    else if (state === "dead") counts.dead += 1;
    else if (state === "openvpn_failed") counts.openvpn_failed += 1;
    else counts.pending += 1;
    if (node && node.tunnel_ok === true) counts.tunnel += 1;
  }
  return counts;
}

function buildServerMatrix(server, now, blacklist = null) {
  // 黑名单节点不应再出现在「已就绪特优代理」里（agent 下一次心跳前也先过滤）
  const details = Array.isArray(server.details)
    ? server.details.filter((item) => !(blacklist && item && blacklist.has(item.node_ip)))
    : [];
  return {
    ip: server.ip,
    last_seen: server.last_seen,
    online: server.last_seen > now - 180_000,
    log: server.log,
    details,
    meta: server.meta,
    counts: countStates(server.candidates),
  };
}

function applyStatsConfig(stats, config) {
  stats.verify_cmd = config.verify_cmd;
  stats.mode = config.mode;
  stats.slot_map = config.slot_map;
  stats.proxy_port = config.proxy_port;
  stats.self_update = config.self_update !== false;
  stats.generated_at = Date.now();
  return stats;
}

/** 极廉价的 32 位哈希：只用来给 ETag 掺一个配置指纹 */
function fnv1a(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/**
 * 面板总览的 ETag：由“数据指纹”直接算出来，不用先序列化整包再做哈希。
 * 只要有 VPS 上报（last_seen 变化）或数据量变化，指纹就会变。
 */
function overviewEtag(servers, config, blacklist = null) {
  let maxSeen = 0;
  let volume = 0;
  for (const server of servers) {
    maxSeen = Math.max(maxSeen, Number(server.last_seen) || 0);
    volume +=
      server.candidates.length * 7 +
      server.details.length * 13 +
      String(server.log || "").length;
  }
  const cfgSig = [
    config.mode,
    config.proxy_port,
    JSON.stringify(config.slot_map),
    config.verify_cmd?.at || 0,
    config.verify_cmd?.country || "",
    config.self_update === false ? 0 : 1,
    // 黑名单变化会影响可见节点，必须参与指纹
    blacklist ? blacklist.size : 0,
  ].join("~");
  return `"ov${servers.length}.${maxSeen}.${volume}.${fnv1a(cfgSig)}"`;
}

/**
 * 脚本哈希同时用响应头下发（agent 老版本读 body，新版本两个都认）。
 * 头里只有哈希，不含任何脚本内容，isolate 内算一次后零成本。
 */
function scriptHeaders(hashes) {
  if (!hashes) return undefined;
  return {
    "X-Script-SHA256": `manager=${hashes.manager},proxy=${hashes.proxy}`,
  };
}

async function handleApi(request, env, ctx, cfg, url) {
  const path = url.pathname;
  const method = request.method;

  if (path === "/api/health") return json({ ok: true, ts: Date.now() });

  // ---- 面板总览：一次拿齐统计 + VPS 矩阵 + 配置 + 脚本哈希 ----
  // 客户端带 If-None-Match 且指纹一致时直接 304：省掉整包序列化和传输。
  if (path === "/api/overview" && method === "GET") {
    await ensureSchema(env);
    scheduleCleanup(env, ctx);
    // 面板在轮询 → 记一笔「有人在看」，agent 下一轮心跳就会带上最近几行日志
    markPanelSeen(env, ctx);
    const now = Date.now();
    const servers = (await listServers(env)).map(parseServerRow);
    const config = await getConfig(env, cfg.proxyPort);
    const blacklist = await blacklistIpSet(env);
    const etag = overviewEtag(servers, config, blacklist);
    const extraHeaders = { ETag: etag, "Cache-Control": "private, no-cache" };

    if ((request.headers.get("If-None-Match") || "") === etag) {
      return notModified(etag, extraHeaders);
    }

    const stats = applyStatsConfig(aggregateStats(servers, now, blacklist), config);
    return json(
      {
        generated_at: now,
        stats,
        config,
        scripts: await getScriptHashes(cfg),
        servers: servers.map((server) => buildServerMatrix(server, now, blacklist)),
      },
      200,
      extraHeaders,
    );
  }

  // ---- 地区统计（面板主数据，保留兼容） ----
  if (path === "/api/stats" && method === "GET") {
    await ensureSchema(env);
    scheduleCleanup(env, ctx);
    const servers = (await listServers(env)).map(parseServerRow);
    const blacklist = await blacklistIpSet(env);
    const stats = aggregateStats(servers, Date.now(), blacklist);
    const config = await getConfig(env, cfg.proxyPort);
    return json(applyStatsConfig(stats, config));
  }

  // ---- 国家代码候选（下拉 / 快捷输入） ----
  if (path === "/api/countries" && method === "GET") {
    await ensureSchema(env);
    const servers = (await listServers(env)).map(parseServerRow);
    const set = new Set(PREDEFINED_COUNTRIES);
    for (const region of aggregateStats(servers).regions) {
      if (region.country !== "??") set.add(region.country);
    }
    return json([...set].sort());
  }

  // ---- 配置下发 ----
  if (path === "/api/config") {
    await ensureSchema(env);
    if (method === "GET") {
      const config = await getConfig(env, cfg.proxyPort);
      const scripts = await getScriptHashes(cfg);
      const watch = { panel: await isPanelWatching(env), log_lines: LOG_PREVIEW_LINES };
      return json({ ...config, scripts, watch }, 200, scriptHeaders(scripts));
    }
    if (method === "POST") {
      let payload;
      try {
        payload = await request.json();
      } catch {
        return json({ error: "invalid json" }, 400);
      }
      if (!payload || typeof payload !== "object") return json({ error: "invalid payload" }, 400);

      const current = await getConfig(env, cfg.proxyPort);
      if (payload.proxy_port !== undefined) {
        const rawPort = Number(payload.proxy_port);
        if (!Number.isInteger(rawPort) || rawPort < 1 || rawPort > 65535) {
          return json({ error: "proxy_port 必须是 1-65535 的整数" }, 400);
        }
      }
      const proxyPort = clampInt(payload.proxy_port, 1, 65_535, current.proxy_port);

      const mode = payload.mode === "manual" ? "manual" : "auto";
      // 入参也走同一套清洗：脏数据（多层转义）在写入前就被救回来
      const manualNodeIp = normalizeManualNodeIp(payload.manual_node_ip);
      if (mode === "manual" && !manualNodeIp) {
        return json({ error: "手动模式必须填写主节点 IP" }, 400);
      }

      const entries = {
        slot_map: normalizeSlotMap(payload.slot_map ?? payload, current.slot_map),
        observe_countries: normalizeObserveCountries(
          payload.observe_countries !== undefined
            ? payload.observe_countries
            : current.observe_countries,
        ),
        proxy_port: proxyPort,
        mode,
        manual_node_ip: manualNodeIp,
        youtube_check: payload.youtube_check === true,
        config_fetch_interval: clampInt(payload.config_fetch_interval, 5, 3600, current.config_fetch_interval),
        heartbeat_interval: clampInt(payload.heartbeat_interval, 10, 3600, current.heartbeat_interval),
        frontend_poll_interval: clampInt(payload.frontend_poll_interval, 5, 300, current.frontend_poll_interval),
        probe_interval: clampInt(payload.probe_interval, 30, 3600, current.probe_interval),
        self_update: payload.self_update === false ? false : true,
      };
      await putConfig(env, entries);
      const saved = await getConfig(env, cfg.proxyPort);
      return json({ ok: true, config: saved, scripts: await getScriptHashes(cfg) });
    }
    return json({ error: "method not allowed" }, 405);
  }

  // ---- 强制切换（保留原行为） ----
  if (path === "/api/switch" && method === "POST") {
    let payload = {};
    try {
      payload = await request.json();
    } catch {
      /* 允许空 body */
    }
    const slot = clampInt(payload.slot, 0, 31, 0);
    const config = await getConfig(env, cfg.proxyPort);
    const forceSwitch = { ...config.force_switch, [slot]: Date.now() };
    await putConfig(env, { force_switch: forceSwitch });
    return json({ ok: true, slot, force_switch: forceSwitch });
  }

  // ---- 手动切换当前出口（主/备槽位切换） ----
  if (path === "/api/active-slot" && method === "POST") {
    await ensureSchema(env);
    let payload = {};
    try {
      payload = await request.json();
    } catch {
      /* 允许空 body */
    }
    const slot = clampInt(payload.slot, 0, 31, -1);
    if (slot < 0) return json({ error: "slot 必须是 0-31" }, 400);
    const serverIp = shortStr(payload.server_ip, 64);
    // 该槽位必须已有可用隧道（主/备之一），否则不下发
    const servers = (await listServers(env)).map(parseServerRow);
    const targetServer = serverIp ? servers.find((s) => s.ip === serverIp) : null;
    if (serverIp && !targetServer) return json({ error: "未找到对应 VPS" }, 404);
    if (targetServer) {
      const detail = targetServer.details.find((d) => Number(d.slot) === slot);
      if (!detail || detail.tunnel_ok !== true) {
        return json({ error: "该槽位当前没有已就绪的隧道" }, 400);
      }
    }
    const cmd = { at: Date.now(), slot, server_ip: serverIp };
    await putConfig(env, { active_slot_cmd: cmd });
    return json({ ok: true, active_slot_cmd: cmd });
  }

  // ---- 强制可用性检测（全量 / 指定地区） ----
  if (path === "/api/verify" && method === "POST") {
    let payload = {};
    try {
      payload = await request.json();
    } catch {
      /* 允许空 body */
    }
    const country = shortStr(payload.country, 2).toUpperCase();
    if (country && !/^[A-Z]{2}$/.test(country)) {
      return json({ error: "country 必须是两位国家代码" }, 400);
    }
    const verifyCmd = { at: Date.now(), country: country || "" };
    await putConfig(env, { verify_cmd: verifyCmd });
    return json({ ok: true, verify_cmd: verifyCmd });
  }

  // ---- VPS 心跳上报 ----
  // 响应顺带下发最新配置 + 脚本哈希：agent 不用再单独轮询 /api/config，
  // 并且可以据此做脚本自更新（哈希一致时零网络开销）。
  if (path === "/api/report" && method === "POST") {
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid json" }, 400);
    }
    const report = sanitizeReport(payload);
    if (!report) return json({ error: "invalid payload" }, 400);
    try {
      await saveReport(env, report);
      // 心跳也会触发一次清理（面板关着时也保证 speed_tests 表不会无限膨胀）
      scheduleCleanup(env, ctx);
      const config = await getConfig(env, cfg.proxyPort);
      const scripts = await getScriptHashes(cfg);
      // watch.panel=false 时 agent 不采集日志（面板没开就别浪费 journalctl 和流量）
      const watch = { panel: await isPanelWatching(env), log_lines: LOG_PREVIEW_LINES };
      // 测速任务：按并发额度领取 pending 任务，随心跳下发
      const speedTasks = await claimSpeedTasks(env, report.ip, Date.now());
      // 最近一次人工测速失败的节点：agent 收到后将其移出候选池并进入冷却
      const failedSpeedNodes = await latestFailedSpeedNodes(env, report.ip, Date.now());
      // 全局黑名单：随心跳下发，agent 收到后把节点移出池并保留配置（isolate 内缓存）
      const blacklistRows = await blacklistRowsCached(env);
      return json(
        {
          ok: true,
          config,
          scripts,
          watch,
          speed_tasks: speedTasks,
          failed_speed_nodes: failedSpeedNodes,
          blacklist: blacklistRows.map((row) => ({ ip: row.ip, reason: row.reason })),
          server_time: Date.now(),
        },
        200,
        scriptHeaders(scripts),
      );
    } catch (err) {
      return json({ error: err?.message || "report failed" }, 500);
    }
  }

  // ---- 订阅：直链代理列表 ----
  if (path === "/api/proxies" && method === "GET") {
    await ensureSchema(env);
    scheduleCleanup(env, ctx);
    const servers = (await listServers(env)).map(parseServerRow);
    const blacklist = await blacklistIpSet(env);
    const entries = [];
    for (const server of servers) {
      // 主备双隧道共用同一个端口，订阅只输出当前主线路，避免重复条目
      const detail = server.details.find((item) => item.role === "primary" || item.active) || server.details[0];
      if (!detail || !detail.port) continue;
      if (blacklist && detail.node_ip && blacklist.has(detail.node_ip)) continue;
      entries.push({
        host: server.ip,
        port: detail.port,
        country: detail.country,
        node: detail.node_ip || "",
        role: detail.role || "primary",
        url: `socks5://${cfg.proxyUser}:${cfg.proxyPass}@${server.ip}:${detail.port}#${detail.country || "NA"}_Port${detail.port}_${detail.node_ip || "IP"}`,
      });
    }
    if (url.searchParams.get("format") === "json") return json(entries);
    return text(entries.map((entry) => entry.url).join("\n"));
  }

  // ---- 面板：节点矩阵 ----
  if (path === "/api/nodes" && method === "GET") {
    await ensureSchema(env);
    scheduleCleanup(env, ctx);
    const now = Date.now();
    const servers = (await listServers(env)).map(parseServerRow);
    const country = shortStr(url.searchParams.get("country"), 2).toUpperCase();
    const state = shortStr(url.searchParams.get("state"), 12).toLowerCase();
    const limit = clampInt(url.searchParams.get("limit"), 1, 2000, 300);
    const includeCandidates =
      Boolean(country || state) || url.searchParams.get("include") === "candidates";

    const blacklist = await blacklistIpSet(env);
    const payload = {
      generated_at: now,
      servers: servers.map((server) => buildServerMatrix(server, now, blacklist)),
    };

    if (includeCandidates) {
      payload.candidates = collectNodes(servers, { country, state, limit, blacklist });
      payload.total_candidates = servers.reduce((sum, server) => sum + server.candidates.length, 0);
    }
    return json(payload);
  }

  // ---- 节点测速：创建任务（单个 / 批量） ----
  if (path === "/api/speed-tests" && method === "POST") {
    await ensureSchema(env);
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid json" }, 400);
    }
    if (!payload || typeof payload !== "object") return json({ error: "invalid payload" }, 400);

    const sizeMb = clampInt(payload.size_mb, SPEED_MIN_MB, SPEED_MAX_MB, 10);
    const sizeBytes = sizeMb * 1024 * 1024;
    const concurrency = clampInt(payload.concurrency, 1, SPEED_MAX_CONCURRENCY, 1);
    const now = Date.now();

    let rawNodes = [];
    if (Array.isArray(payload.nodes)) {
      rawNodes = payload.nodes.slice(0, 300).map((item) => ({
        server_ip: shortStr(item?.server_ip, 64),
        node_ip: shortStr(item?.node_ip, 64),
        country: normalizeCountry(item?.country),
      }));
    } else {
      rawNodes = [
        {
          server_ip: shortStr(payload.server_ip, 64),
          node_ip: shortStr(payload.node_ip, 64),
          country: normalizeCountry(payload.country),
        },
      ];
    }
    rawNodes = rawNodes.filter((item) => item.server_ip && item.node_ip);
    if (!rawNodes.length) return json({ error: "缺少 server_ip / node_ip" }, 400);

    // 归属校验：node 必须存在于该 server 上报的候选或已连接详情里
    // 黑名单节点已移出候选快照，因此额外允许对黑名单节点测速
    const servers = (await listServers(env)).map(parseServerRow);
    const ownership = new Map();
    for (const server of servers) {
      const set = new Set();
      for (const candidate of server.candidates) if (candidate && candidate.ip) set.add(String(candidate.ip));
      for (const detail of server.details) if (detail && detail.node_ip) set.add(String(detail.node_ip));
      ownership.set(server.ip, set);
    }
    const blacklistRows = await listBlacklist(env, 2000);
    const blacklistOwner = new Map();
    for (const row of blacklistRows) {
      if (row && row.ip) blacklistOwner.set(String(row.ip), String(row.server_ip || ""));
    }
    const valid = [];
    let skipped = 0;
    const seen = new Set();
    for (const item of rawNodes) {
      const key = `${item.server_ip}|${item.node_ip}`;
      if (seen.has(key)) {
        skipped += 1;
        continue;
      }
      seen.add(key);
      const blacklisted = blacklistOwner.has(item.node_ip);
      const owner = blacklistOwner.get(item.node_ip);
      if (blacklisted && owner && owner !== item.server_ip) {
        // 黑名单节点归属以其登记的 VPS 为准
        item.server_ip = owner;
      }
      if (!ownership.get(item.server_ip)?.has(item.node_ip) && !blacklisted) {
        skipped += 1;
        continue;
      }
      valid.push(item);
    }
    if (!valid.length) return json({ error: "没有可测速的有效节点", created: 0, skipped }, 400);

    // 同节点已有进行中的任务则跳过，避免重复测速
    // 只查本次涉及的 node_ip（走 node_ip 索引），避免对整表做 status 扫描
    const candidateIps = [...new Set(valid.map((item) => item.node_ip))];
    const activeNodes = new Set();
    if (candidateIps.length) {
      const chunkSize = 100;
      for (let i = 0; i < candidateIps.length; i += chunkSize) {
        const chunk = candidateIps.slice(i, i + chunkSize);
        const rows =
          (
            await stmt(
              env,
              `SELECT DISTINCT node_ip FROM speed_tests
                WHERE node_ip IN (${chunk.map(() => "?").join(",")})
                  AND status IN ('pending','assigned','running')`,
            )
              .bind(...chunk)
              .all()
          ).results || [];
        for (const row of rows) activeNodes.add(row.node_ip);
      }
    }
    const toCreate = valid.filter((item) => !activeNodes.has(item.node_ip));
    skipped += valid.length - toCreate.length;
    if (!toCreate.length) {
      return json({ ok: true, created: 0, skipped, message: "节点已有测速任务在进行" });
    }

    const batchId = crypto.randomUUID();
    const expiresAt = now + SPEED_TASK_TTL_MS;
    const insertStmt = env.DB.prepare(
      `INSERT INTO speed_tests
        (id, batch_id, server_ip, node_ip, country, size_bytes, concurrency, status, token, created_at, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
    );
    const tasks = toCreate.map((item) => ({
      id: crypto.randomUUID(),
      token: crypto.randomUUID(),
      server_ip: item.server_ip,
      node_ip: item.node_ip,
      country: item.country,
    }));
    for (let i = 0; i < tasks.length; i += 50) {
      const chunk = tasks.slice(i, i + 50);
      await env.DB.batch(
        chunk.map((task) =>
          insertStmt.bind(
            task.id,
            batchId,
            task.server_ip,
            task.node_ip,
            task.country,
            sizeBytes,
            concurrency,
            task.token,
            now,
            expiresAt,
          ),
        ),
      );
    }
    return json({ ok: true, created: tasks.length, skipped, batch_id: batchId, size_mb: sizeMb, concurrency });
  }

  // ---- 节点测速：查询最新状态/结果 ----
  if (path === "/api/speed-tests" && method === "GET") {
    await ensureSchema(env);
    const country = shortStr(url.searchParams.get("country"), 2).toUpperCase();
    const now = Date.now();
    // 只取每个节点的最新一条：外层按 country+created_at 走索引，内层按 node_ip 定位
    const rows = country
      ? (await stmt(
          env,
          `SELECT t.* FROM speed_tests t
            JOIN (SELECT node_ip, MAX(created_at) AS max_created
                    FROM speed_tests WHERE country = ? GROUP BY node_ip) m
              ON t.node_ip = m.node_ip AND t.created_at = m.max_created
            WHERE t.country = ?
            ORDER BY t.created_at DESC LIMIT 300`,
        )
          .bind(country, country)
          .all()
      ).results || []
      : (await stmt(
          env,
          `SELECT t.* FROM speed_tests t
            JOIN (SELECT node_ip, MAX(created_at) AS max_created
                    FROM speed_tests GROUP BY node_ip) m
              ON t.node_ip = m.node_ip AND t.created_at = m.max_created
            ORDER BY t.created_at DESC LIMIT 300`,
        ).all()).results || [];
    const latest = new Map();
    for (const row of rows) {
      if (!latest.has(row.node_ip)) latest.set(row.node_ip, formatSpeedTask(row));
    }
    return json({ tasks: [...latest.values()], now });
  }

  // ---- 节点测速：agent 上报结果 ----
  if (path === "/api/speed-test-result" && method === "POST") {
    await ensureSchema(env);
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid json" }, 400);
    }
    if (!payload || typeof payload !== "object") return json({ error: "invalid payload" }, 400);
    const taskId = shortStr(payload.task_id, 64);
    const token = shortStr(payload.token, 64);
    const serverIp = shortStr(payload.server_ip, 64);
    const nodeIp = shortStr(payload.node_ip, 64);
    if (!taskId || !token) return json({ error: "missing task_id or token" }, 400);
    const row = await stmt(env, `SELECT * FROM speed_tests WHERE id = ?`).bind(taskId).first();
    if (!row) return json({ error: "task not found" }, 404);
    if (row.token !== token || row.server_ip !== serverIp || row.node_ip !== nodeIp) {
      return json({ error: "task mismatch" }, 403);
    }
    if (!["pending", "assigned", "running"].includes(row.status)) {
      return json({ ok: true, ignored: true });
    }
    const done = payload.status === "done";
    const now = Date.now();
    const bytes = clampInt(payload.bytes, 0, 500_000_000, 0);
    const elapsedMs = clampInt(payload.elapsed_ms, 0, 600_000, 0);
    const mbps = done ? Math.max(0, Math.min(100_000, Number(payload.mbps) || 0)) : 0;
    const httpStatus = clampInt(payload.http_status, 0, 999, 0);
    const error = shortStr(payload.error, 200);
    const upd = await stmt(
      env,
      `UPDATE speed_tests
         SET status = ?, bytes = ?, elapsed_ms = ?, mbps = ?, http_status = ?, error = ?,
             started_at = CASE WHEN started_at = 0 THEN ? ELSE started_at END,
             finished_at = ?
       WHERE id = ? AND status IN ('pending','assigned','running')`,
    )
      .bind(done ? "done" : "failed", bytes, elapsedMs, mbps, httpStatus, error, now, now, taskId)
      .run();
    return json({ ok: true, updated: Number(upd?.meta?.changes || 0) });
  }

  // ---- 全局黑名单：查询 / 拉黑 / 解除 ----
  if (path === "/api/blacklist" && method === "GET") {
    await ensureSchema(env);
    const limit = clampInt(url.searchParams.get("limit"), 1, 2000, 500);
    const rows = await listBlacklist(env, limit);
    // 附带每个黑名单节点最近一次测速结果：按 node_ip 分组取最新，走 node_ip+created_at 索引
    const ips = rows.map((row) => row.ip);
    const speedMap = new Map();
    if (ips.length) {
      const { results: speedRows } = await stmt(
        env,
        `SELECT t.* FROM speed_tests t
          JOIN (SELECT node_ip, MAX(created_at) AS max_created
                  FROM speed_tests WHERE node_ip IN (${ips.map(() => "?").join(",")})
                  GROUP BY node_ip) m
            ON t.node_ip = m.node_ip AND t.created_at = m.max_created`,
      )
        .bind(...ips)
        .all();
      for (const row of speedRows || []) {
        if (!speedMap.has(row.node_ip)) speedMap.set(row.node_ip, formatSpeedTask(row));
      }
    }
    const items = rows.map((row) => ({
      ip: row.ip,
      country: row.country || "??",
      reason: row.reason || "",
      server_ip: row.server_ip || "",
      created_at: Number(row.created_at) || 0,
      updated_at: Number(row.updated_at) || 0,
      speed: speedMap.get(row.ip) || null,
    }));
    return json({ items, count: items.length, now: Date.now() });
  }

  if (path === "/api/blacklist" && method === "POST") {
    await ensureSchema(env);
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid json" }, 400);
    }
    if (!payload || typeof payload !== "object") return json({ error: "invalid payload" }, 400);
    const reason = shortStr(payload.reason, 120) || "手动拉黑";
    const rawIps = Array.isArray(payload.ips)
      ? payload.ips.slice(0, 300)
      : [payload.ip];
    const requested = rawIps
      .map((item) => shortStr(item, 64))
      .filter((ip) => ip && /^[0-9a-fA-F.:]{3,64}$/.test(ip));
    if (!requested.length) return json({ error: "缺少有效的 ip" }, 400);

    // 校验节点归属：必须是某台 VPS 上报的候选或已连接节点
    const servers = (await listServers(env)).map(parseServerRow);
    const ownerOf = new Map();
    const countryOf = new Map();
    for (const server of servers) {
      for (const candidate of server.candidates) {
        if (candidate && candidate.ip) {
          ownerOf.set(String(candidate.ip), server.ip);
          countryOf.set(String(candidate.ip), normalizeCountry(candidate.country));
        }
      }
      for (const detail of server.details) {
        if (detail && detail.node_ip) {
          ownerOf.set(String(detail.node_ip), server.ip);
          countryOf.set(String(detail.node_ip), normalizeCountry(detail.country));
        }
      }
    }
    const existing = new Set((await listBlacklist(env, 2000)).map((row) => row.ip));
    const entries = [];
    let skipped = 0;
    const seen = new Set();
    for (const ip of requested) {
      if (seen.has(ip)) continue;
      seen.add(ip);
      if (existing.has(ip)) {
        skipped += 1;
        continue;
      }
      const serverIp = ownerOf.get(ip) || "";
      if (!serverIp) {
        skipped += 1;
        continue;
      }
      entries.push({ ip, country: countryOf.get(ip) || "??", reason, server_ip: serverIp });
    }
    if (!entries.length) {
      return json({ ok: true, added: 0, skipped, message: "没有可拉黑的节点" });
    }
    await addToBlacklist(env, entries);
    return json({ ok: true, added: entries.length, skipped, ips: entries.map((entry) => entry.ip) });
  }

  if (path === "/api/blacklist/release" && method === "POST") {
    await ensureSchema(env);
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid json" }, 400);
    }
    if (!payload || typeof payload !== "object") return json({ error: "invalid payload" }, 400);
    const rawIps = Array.isArray(payload.ips) ? payload.ips.slice(0, 300) : [payload.ip];
    const ips = rawIps.map((item) => shortStr(item, 64)).filter((ip) => ip);
    if (!ips.length) return json({ error: "缺少有效的 ip" }, 400);
    const removed = await removeFromBlacklist(env, ips);
    return json({ ok: true, removed });
  }

  // ---- 运维：清空 isolate 缓存（改 schema 后可用） ----
  if (path === "/api/admin/reset-cache" && method === "POST") {
    resetDbState();
    return json({ ok: true });
  }

  return null;
}

// ===== src/worker.js =====
// ===========================================================================
//  Worker 入口
//
//  路由：
//    /                         面板
//    /agent                    VPS 一键部署脚本
//    /scripts/proxy_server.py  SOCKS5 / HTTP 双协议代理
//    /scripts/lite_manager.py  主控引擎
//    /api/*                    见 api.js
//
//  鉴权策略：除 OPTIONS 预检与 /api/health 外全部要求 Basic 认证，
//  避免 /agent 与 /scripts/*.py 裸奔泄露面板口令与代理口令。
//
//  资源策略（对免费额度友好）：
//   - 渲染结果 + sha256 在 isolate 内缓存，重复请求 0 D1、几乎 0 CPU；
//   - 面板页 / 脚本下发都带 ETag：客户端带 If-None-Match 时直接 304；
//   - 脚本响应再带一份 X-Script-SHA256 头，agent 自更新可以顺手复核；
//   - /scripts/*.py 走 `Cache-Control: private, max-age=0, must-revalidate`，
//     让 curl / 浏览器回源校验，避免边界缓存把旧脚本发给新机器。
// ===========================================================================







const PUBLIC_PATHS = new Set(["/api/health"]);

const SCRIPT_CT = "text/x-python;charset=UTF-8";
const SHELL_CT = "application/x-sh;charset=UTF-8";
const HTML_CT = "text/html;charset=UTF-8";

const __worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cfg = readEnv(env, url.origin);
    const path = url.pathname;

    if (request.method === "OPTIONS") return preflight();

    if (!PUBLIC_PATHS.has(path) && !verifyBasic(request, cfg.webUser, cfg.webPass)) {
      return unauthorized();
    }

    if (path.startsWith("/api/")) {
      return (await handleApi(request, env, ctx, cfg, url)) || notFound();
    }

    // 面板 / 脚本：一次渲染 + 哈希，随后命中 isolate 缓存
    const assetPath =
      path === "/" ||
      path === "/agent" ||
      path === "/scripts/proxy_server.py" ||
      path === "/scripts/lite_manager.py";
    if (!assetPath) return notFound();

    const assets = await getAssets(cfg);

    if (path === "/") {
      return assetResponse(request, assets.dashboard, HTML_CT, { "X-Frame-Options": "DENY" });
    }

    if (path === "/agent") {
      return assetResponse(request, assets.agent, SHELL_CT, {
        "X-Script-SHA256": `agent.sh=${assets.agent.sha}`,
      });
    }

    if (path === "/scripts/proxy_server.py") {
      return assetResponse(request, assets.proxy, SCRIPT_CT, {
        "X-Script-SHA256": `proxy_server.py=${assets.proxy.sha}`,
      });
    }

    return assetResponse(request, assets.manager, SCRIPT_CT, {
      "X-Script-SHA256": `lite_manager.py=${assets.manager.sha}`,
    });
  },
};

// ----- 入口导出 -----
export default __worker;

// 供本地测试使用（Worker 运行时会忽略多余具名导出）
export { resetDbState, resetScriptHashes };
