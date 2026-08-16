# OpenClaw 电商多 Agent 人设包

> 给个人电商商家准备的 7 人 AI 团队：**店长、美工、文案、运营、客服、财务、仓储**。
> 运行时是本机 [OpenClaw](https://docs.openclaw.ai) Gateway，本仓库只提供 workspace 与派活规则。

## 怎么跑

本仓库 **不能** `npm start` 出一套电商后台。要先安装 OpenClaw，再把 `agents/*` 注册进去。

完整步骤见 [`md/OPENCLAW.md`](md/OPENCLAW.md)。摘要：

```bash
npm install -g openclaw@latest
openclaw onboard --install-daemon

git clone https://github.com/TWO-ICE/ecommerce-agents.git
cd ecommerce-agents
node scripts/print-openclaw-add.js    # 打印 add 命令和可合并的 JSON5
```

把商家通道 binding 到 `manager`。试跑：

```bash
openclaw agent --agent manager --message "上架新品：304不锈钢保温杯，商务简约，淘宝，售价80-100，库存500"
```

店长会按 `AGENTS.md` **spawn** 美工/文案（一次性交付），对客服/财务 **send**（保留会话记忆）。未接平台 API 时，交付物落在各角色 `output/` 和 `data/`，不会真的在淘宝上架。

## 团队

| 角色 | agentId | 协作方式 |
|------|---------|----------|
| 店长 | `manager` | 总协调；商家只跟店长说 |
| 美工 | `designer` | spawn：商品图、Banner |
| 文案 | `copywriter` | spawn：标题、详情、卖点 |
| 运营 | `operator` | spawn：定价、活动方案 |
| 客服 | `service` | send：咨询、售后 |
| 财务 | `finance` | send + cron：账和日报 |
| 仓储 | `warehouse` | spawn 设库存；send/cron 管台账 |

派活规则写在 [`agents/manager/AGENTS.md`](agents/manager/AGENTS.md)，不是 YAML 工作流引擎。`workflows/*.md` 给人看。

## 目录

```
agents/<角色>/     SOUL.md 人格 · AGENTS.md 操作（spawn 只注入这一份）
data/              共享商品/订单/FAQ
config/openclaw.json5.example
md/OPENCLAW.md     安装与 cron
workflows/         上架 / 促销说明
```

## 还没做

淘宝/京东/拼多多 Open API、Web 控制台、真实自动上架。定时任务需在 OpenClaw 里配 cron，见 `md/OPENCLAW.md`。

## 许可

MIT License · TWO-ICE
