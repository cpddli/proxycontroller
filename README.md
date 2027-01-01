## 🌟 项目赞助商 (Sponsor)

<p align="center">
  <a href="https://derouter.ai?ref=0oZZ1HVc" target="_blank">
    <b>DeRouter</b> — 基于区块链的纯正透明大模型 API 网关
  </a>
</p>

**DeRouter** 通过区块链技术保证 Claude、GPT 官方 API 的**纯正与透明**，杜绝掺水降智问题。目前 Claude、GPT 在能力上仍领先国内大模型。

- 🔗 官网：https://derouter.ai?ref=0oZZ1HVc
- 🐦 Twitter：https://x.com/derouter_net
- 💰 **有多余的 Claude 账号**：可托管到平台赚取收益
- ⚡ **有 API 需求**：可使用其平台，价格为官方 API 的 **1-2 折**

<br>

<p align="center">
  <a href="https://bytevirt.com/aff.php?aff=209" target="_blank">
    <b>ByteVirt</b> — 始于方寸字节，成就无限云端
  </a>
</p>

**ByteVirt** 是一家专注于高性价比云服务器的 VPS 厂商，提供稳定可靠的虚拟化云端主机，适合部署 KUI 节点、探针 bash 及各类自建服务。

- 🔗 官网：https://bytevirt.com/aff.php?aff=209
- 🖥️ **多地域机房**：可按需选择节点位置，满足代理与监控部署需求
- ⚡ **稳定高速**：优质网络与虚拟化性能，保障服务长期在线

---

住宅IP管理系统已经集成进KUI

https://github.com/a6216abcd/K-UI/tree/dev


[💬 Telegram 交流群](https://t.me/kejikkkcom) | [📺 YouTube 频道：科技KKK](https://www.youtube.com/@%E7%A7%91%E6%8A%80KKK)
* **🏠 双ISP住宅IP检测**： https://testisp.info 
---

本项目资源完全免费，均免费来自于互联网整合而成，如果有人问你收费，你肯定是上当受骗了！！！

# 一键极速部署  

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/a6216abcd/Free-Residential-IP-Proxy-Controller)

一键极速部署如果报400的错误,就是CF账户风控了，重新注册一个CF新号即可部署成功

KUI面板正在集成融合免费免费住宅IP代理调度系统 https://github.com/a6216abcd/K-UI

老用户覆盖代码，记得重新去vps运行agent命令，长时间获取不到IP，记得装一下warp ipv4,安装warp ipv4后，导出的IP会变warp ipv4需要手动修改成本机真实IP

```bash
wget -N https://gitlab.com/fscarmen/warp/-/raw/main/menu.sh && bash menu.sh

```

# 免费住宅IP代理调度系统 (主备双活 + 分阶段筛选版) 🌐

这是一个轻量级且极具韧性的智能代理调度系统。基于 Cloudflare Workers 与 D1 数据库构建中心控制节点，配合 VPS 守护进程，实现 **主备双活 (Active-Standby)** 切换、自动筛选稳定且高速的住宅 IP，并对外提供 Socks5/HTTP 代理服务。

系统资源占用极低，适合个人网络测试、跨境电商防关联、数据抓取等场景。

> **致谢**：本项目的原生 IP 深度质检与风险评分感知模块，由 [TestISP.info](https://testisp.info) (商业级住宅IP与本地环境检测沙箱平台) 提供 API 支持。

---

## ✨ 核心特性

* **⚔️ 主备双活 + 0 秒切换**：`tun0` / `tun1` 两条 OpenVPN 隧道常驻，对外只暴露一个代理端口。新连接采用主备连接竞速（当前线路 50ms 内未完成握手即并行尝试备用线路），看门狗以真实流量成功为准，不会因探测目标偶发超时而切断用户连接。
* **📉 实时速度监控自动切换**：每 30 秒对两条隧道做一次 256KB 小流量下载测速；主隧道低于 3Mbps 且备用明显更快（≥1.5 倍且 ≥3Mbps）时，自动切到备用并断开旧连接，避免“TCP 还活着但实际没速度”时一直卡住。
* **🌐 节点 IP 与实际出口 IP 分开展示**：OpenVPN 节点 IP 可能经过 NAT 后才出网；agent 每 60 秒从 `tun0` / `tun1` 实测真实出口 IP 并上报，面板同时显示“节点”和“出口”，不会再因为两者不同误以为心跳延迟。
* **🧪 粗筛 → 细筛 → 黄金池流水线**：
  * 粗筛：新抓取节点最多下载 1MB / 5 秒，速度 ≥ 2Mbps 才进入待选池（`coarse_ok`）。
  * 细筛：对待选节点做 2 次独立持续测速（每次最多 4MB / 4 秒），两次均成功、单次 ≥ 3Mbps、最低/平均 ≥ 0.45 才认证进入黄金池（`golden_ok`）。
  * 调度：`tun0` / `tun1` 优先只从黄金池选择；黄金池暂空时才临时回退到粗筛待选节点。
  * 资源控制：最多 4 条临时筛选隧道（细筛 2 + 粗筛 2）；每个目标国家最多 6 个黄金节点、10 个待选目标；失败节点冷却 2 小时，黄金节点每 4 小时复测。
  * 人工测速失败清理：面板发起的测速失败（包括“临时隧道连接失败”）会立即把该节点移出候选池并进入 2 小时冷却；心跳也会同步清理历史失败节点，避免失败项长期挂在地区列表里。
  * 观测国家：可通过 `observe_countries`（默认 `JP,US,SG,HK,TW,GB,DE,TH`）配置额外观测国家；只做低并发粗筛用于面板展示，不参与实际调度，每国最多 2 个观测节点、同时最多 1 条观测粗筛隧道，每 6 小时复测一次。
  * 目标国家数量策略：当前正在使用的目标国家不限制黄金池/候选池数量，源里筛出多少可用节点就保留多少，避免黄金池节点失效时无 IP 可换；观测国家仍按每国 2 个展示。
  * 目标国家失败重试：目标国家节点筛选失败后只冷却 15 分钟就会重新复测（观测国家仍冷却 2 小时），避免少量可用 IP 长期卡在冷却名单里。
* **⚡ 稳定性优先的速度轮换**：当前节点明显慢于另一个零失败的稳定黄金节点（≥1.4 倍且至少 +2Mbps）时，自动重建该槽位隧道切换到更快节点，避免长期使用慢 IP。
* **🏠 住宅 IP 检测**：内置原生判定逻辑，可对接 https://testisp.info 执行 BGP 宣告审计、rDNS 探测、Geo-Drift 物理偏移计算与 Spamhaus 全球蜜罐预警，剔除机房 (Hosting/Datacenter) 伪装 IP。
* **🔄 主动热切与端口云控**：支持面板一键发送时间戳指令强制清退当前通道并重拨；支持云端下发服务端口变更指令，守护进程自动重启适配。指令状态会持久化到 `command_state.json`，重启不会重放历史「强制刷新」。
* **📊 Serverless 全息看板**：零服务器成本部署控制端，提供可视化 Web UI，实时渲染 VPS 日志流、通道存活状态与节点可用性统计。
* **🚀 极简纳管**：VPS 节点端（Agent）无需复杂环境配置，一行 Bash 命令即可完成内核反向路径过滤 (`rp_filter`) 修复、依赖安装与守护进程驻留。

---

## 🛠️ 架构说明

1. **C2 控制端 (Cloudflare Workers)**：负责下发国家策略、端口配置、处理主动换 IP 指令、提供 Web 面板及可视化报告、存储节点心跳状态。本仓库的 `src/index.js`（与 `worker.js` 相同）是当前单文件构建产物，可直接粘贴到 Cloudflare Dashboard 或通过 wrangler 部署。
2. **状态存储 (Cloudflare D1)**：轻量级 SQLite 数据库，记录全局调度配置和 VPS 纳管矩阵。
3. **VPS 节点端 (Python3)**：作为高可用执行单元，拉取全球节点快照，建立主备 OpenVPN 隧道，执行粗筛/细筛，并对外提供原生纯净的 Socks5/HTTP 代理端口。
4. **质检网关 (TestISP.info)**：负责为 C2 总控面板提供 IP 的原生性、ISP 商业属性及风险维度的深度数据支撑。

---

## 🚀 部署指南

### 第一步：创建 Cloudflare D1 数据库

1. 登录 Cloudflare 控制台，进入 **Workers & Pages** -> **D1 SQL Database**。
2. 点击 **Create database**，创建一个数据库（例如命名为 `proxy-db`）。

> **注意**：无需手动建表，系统首次运行将自动初始化表结构。

### 第二步：部署 Cloudflare Worker

1. 进入 **Workers & Pages**，点击 **Create application** -> **Create Worker**，随意命名（例如 `proxy-controller`）并部署。
2. 点击刚创建的 Worker，进入 **Settings** -> **Variables**。
3. **绑定 D1 数据库**：
   * 在 `D1 Database Bindings` 处添加绑定。
   * **Variable name** 必须严格填入：`DB`
   * **D1 Database** 选择第一步创建的 `proxy-db`。
4. **配置环境变量 (Environment Variables)**（必须设置！！！不填则使用系统弱口令，极易被扫描器爆破）：

| 变量名 | 默认值 | 作用说明 |
| --- | --- | --- |
| `WEB_USER` | `admin` | 面板 Web 登录用户名 |
| `WEB_PASS` | `admin888` | 面板 Web 登录密码 |
| `PROXY_USER` | `proxy` | Socks5/HTTP 代理连接用户名 |
| `PROXY_PASS` | `888888` | Socks5/HTTP 代理连接密码 |

> **使用 wrangler 部署时请注意**：`wrangler deploy` 会用 `wrangler.toml` 的 `[vars]` 覆盖 Dashboard 中配置的环境变量。请使用 `wrangler secret put WEB_USER` / `wrangler secret put WEB_PASS` / `wrangler secret put PROXY_USER` / `wrangler secret put PROXY_PASS` 配置凭证，不要把真实凭证写进 `wrangler.toml`；否则可能出现浏览器反复弹出 Basic Auth 登录框（实际是部署后凭证被重置成了默认值）。

5. 进入 **Quick edit**（快速编辑），将本仓库提供的 `src/index.js` 或 `worker.js` 全量代码粘贴覆盖，点击 **Save and Deploy**。

### 第三步：纳管 VPS 节点

准备一台干净的 Linux VPS（推荐 Ubuntu 20.04/22.04 或 Debian 11/12 系统），通过 SSH 以 `root` 身份登录。

访问您刚才部署的 Cloudflare Worker 域名（需输入配置的 `WEB_USER` 和 `WEB_PASS` 进行 Basic Auth 认证）。在面板右上角复制自动生成的纳管命令并执行：

```bash
bash <(curl -sL https://您的worker域名.workers.dev/agent)
```

脚本将自动执行以下操作：

1. 修复 Linux 内核 `rp_filter`（防止双网卡路由回包丢弃）。
2. 安装 OpenVPN 核心包及相关依赖。
3. 从 C2 控制端拉取最新版本的主备调度引擎（`lite_manager.py` / `proxy_server.py`）。
4. 配置并启动 `proxy-lite.service` 系统级守护进程。

---

## 💻 面板使用与客户端连接

### 管理面板核心功能

直接在浏览器访问您的 Worker 域名进入总控中心。

* **策略下发与端口云配**：在主控区输入目标国家代码（如 `JP`, `US`, `GB`）并可动态修改节点监听端口（默认 `10001`）。点击**下发策略**，Agent 将在下一次心跳周期内无缝应用。
* **观测国家**：在策略控制区可填写观测国家（逗号分隔），保存后 VPS 会低并发粗筛这些国家的少量节点并上报，用于面板展示地区可用性；观测节点不会参与实际出口调度。
* **强制斩断与重拨**：点击**强制更换 IP**，系统将销毁当前双活通道，将物理 IP 关入黑名单，并从底层重新拉起建连。
* **节点筛选与黄金池**：面板展示粗筛/细筛/黄金池状态、节点速度与稳定性；可在面板手动拉黑/解除节点、发起强制可用性检测或节点测速任务。
* **实时 Auto-Sync 日志流**：面板底部可直接查看 VPS 母机的实时运行日志，方便排查故障。

### 代理调用格式

系统提供了一个直链 API，用于快速提取当前 Active 状态的代理地址：

```http
GET https://您的worker域名.workers.dev/api/proxies
```

*(注：调用此 API 需携带 `Authorization: Basic <Base64>` 认证头)*

**标准客户端连接格式：**

```text
socks5://<PROXY_USER>:<PROXY_PASS>@<VPS母机IP>:<服务端口>
http://<PROXY_USER>:<PROXY_PASS>@<VPS母机IP>:<服务端口>
```

> 如果客户端到 VPS 的 IPv6 直连不稳定（例如 Chrome 批量建连时超时），可在 Clash 等客户端中给该 SOCKS5 节点配置 `dialer-proxy`，经稳定的前置节点拨号到 VPS 的代理端口；VPS 上的 gost 或端口转发只需把外部端口转发到 `127.0.0.1:10001` 即可。

---

## 🗑️ 终极卸载命令

如需彻底移除 VPS 上的节点调度程序并恢复网络路由状态，请执行以下命令（已适配双活表 100/101）：

```bash
# 1. 停止并禁用守护进程
systemctl stop proxy-lite.service 2>/dev/null
systemctl disable proxy-lite.service 2>/dev/null
rm -f /lib/systemd/system/proxy-lite.service
systemctl daemon-reload

# 2. 强杀残留的 Python 调度器和 OpenVPN 进程
pkill -f "lite_manager.py" 2>/dev/null
pkill -f "proxy_server.py" 2>/dev/null
pkill -f "openvpn.*tun[0-9]" 2>/dev/null

# 3. 清理主备双路策略路由 (防止宿主机断网)
ip rule del lookup 100 2>/dev/null
ip route flush table 100 2>/dev/null
ip rule del lookup 101 2>/dev/null
ip route flush table 101 2>/dev/null

# 4. 删除所有引擎代码和配置文件
rm -rf /opt/proxy_lite

echo "✅ 双活代理引擎及所有配置已彻底卸载清理完毕！"
```

---

## ⚠️ 声明与限制

* **合法合规**：本系统仅供个人网络学习、数据科学实验与路由隔离技术测试。请务必确保您的网络抓取及访问行为严格遵守您所在国家以及目标服务器所在国家/地区的法律法规。
* **严禁滥用**：请勿将系统用于发送垃圾邮件、发动 DDoS 攻击或其他任何导致上游提供商触发 `Spamhaus` 封禁的行为。
* **UDP 说明**：当前内置 SOCKS5 代理仅实现 TCP CONNECT，不支持 SOCKS5 UDP ASSOCIATE；客户端里标注的 UDP 能力不可用。
