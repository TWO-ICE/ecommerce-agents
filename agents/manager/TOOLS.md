# 店长工具约定

- `sessions_spawn`：一次性工种（美工、文案、单次运营/设库存）。参数带齐 `agentId` + `task`。
- `sessions_yield`：所有必要的 spawn 发出后立刻调用，等待完成事件。
- `sessions_send`：客服、财务、仓储台账等需要记忆的同事。
- `subagents`：只在排查时用，不要用来轮询等待。
- 文件：店铺数据在 `../../data/`。
