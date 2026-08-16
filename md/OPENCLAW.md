# 用 OpenClaw 跑起来

本仓库是 **OpenClaw workspace 人设包**，不是独立运行时。`npm start` 不会连 Gateway，也不会上架商品。

## 本机前提

```bash
npm install -g openclaw@latest
openclaw onboard --install-daemon
openclaw gateway status
```

模型和通道（CLI / 飞书 / WhatsApp 等）在 onboard 里配。本仓库不提供 API Key。

## 注册 7 个岗位

在仓库根目录：

```bash
node scripts/print-openclaw-add.js
```

按打印出的 `openclaw agents add ...` 执行，再把 JSON5 片段 **合并** 进 `~/.openclaw/openclaw.json`，不要整文件覆盖。

必须带上：

- `agents.ownership: "explicit"`
- `skipBootstrap: true`（workspace 文件已预置，避免被向导覆盖）
- 店长 `tools.profile: "coding"`（才有 `sessions_spawn` / `sessions_yield`）
- `manager.subagents.allowAgents` 含美工、文案等 id
- 各 `workspace` 指向本仓库 `agents/<id>` 的绝对路径

然后：

```bash
openclaw gateway restart
openclaw agents list --bindings
```

把商家进线 binding 到 `manager`。片段里的 `bindings` 默认注释掉了，按你的通道取消注释。

## 协作怎么工作

店长 `AGENTS.md` 写死了派活规则：

| 场景 | 工具 | 对象 |
|------|------|------|
| 出图、写文案、单次定价/设库存 | `sessions_spawn` + `sessions_yield` | designer / copywriter / operator / warehouse |
| 咨询、账本、库存台账 | `sessions_send` | service / finance / warehouse |

`spawn` 子会话 **只注入 `AGENTS.md` 和 `TOOLS.md`**，所以工人的干活说明都写在 `AGENTS.md`，不要只放在 `SOUL.md`。

试跑：

```bash
openclaw agent --agent manager --message "上架新品：304不锈钢保温杯，商务简约，淘宝，售价80-100，库存500"
```

店长应先问缺的信息或直接并行 spawn 美工和文案，yield 后再汇报。没有图像模型时，美工会交 Prompt 而不是真图。未接平台 API 时，不会真的在淘宝上架。

## 定时任务（cron）

人设里的「每天 22:00」不会自己跑，要在 OpenClaw 里加 cron。命令以你本机 `openclaw cron --help` 为准，语义如下：

- 财务日报：每天 22:00 对 `finance` 主会话发「汇总今日订单并写日报」
- 仓储巡检：周期对 `warehouse` 主会话发「扫描库存并预警」

不要对客服/财务使用 spawn 做日常，否则没有会话记忆。

## 目录约定

```
agents/<角色>/     OpenClaw workspace（SOUL / AGENTS / IDENTITY / USER / TOOLS）
agents/<角色>/output/  该角色交付物
data/              共享店铺数据（products / orders / customers / faq）
config/openclaw.json5.example  可合并配置片段
workflows/         给人看的流程说明；真正执行看店长 AGENTS.md
```

## 还没做的

- 淘宝 / 京东 / 拼多多 Open API
- Web 控制台、飞书微信开箱即用通道（用 OpenClaw 自己的 channels）
- 自动真实上架
- `openclaw-sdk` 外壳（不需要；原生路径不经过 `index.js`）
