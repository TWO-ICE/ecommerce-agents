#!/usr/bin/env node

/**
 * 打印把本仓库注册进 OpenClaw 所需的命令和 JSON5 片段。
 * 不会改你的 ~/.openclaw/openclaw.json。
 */

const path = require('path');
const fs = require('fs');

const root = path.resolve(__dirname, '..');
const agents = [
  ['manager', '店长'],
  ['designer', '美工'],
  ['copywriter', '文案'],
  ['operator', '运营'],
  ['service', '客服'],
  ['finance', '财务'],
  ['warehouse', '仓储'],
];

const examplePath = path.join(root, 'config', 'openclaw.json5.example');
const snippet = fs
  .readFileSync(examplePath, 'utf8')
  .split('__REPO_ROOT__')
  .join(root);

console.log('# 仓库根目录');
console.log(root);
console.log('');
console.log('# 1. 本机需已安装并完成 onboard：');
console.log('#    npm install -g openclaw@latest');
console.log('#    openclaw onboard --install-daemon');
console.log('');
console.log('# 2. 注册 7 个 Agent（可重复执行前请先 openclaw agents list）：');
for (const [id] of agents) {
  const workspace = path.join(root, 'agents', id);
  console.log(
    `openclaw agents add ${id} --workspace "${workspace}" --non-interactive`,
  );
}
console.log('');
console.log('# 3. 把下面片段合并进 ~/.openclaw/openclaw.json');
console.log('#    重点：agents.ownership、entries.*.workspace、manager.tools.profile=coding、');
console.log('#    manager.subagents.allowAgents、skipBootstrap');
console.log('# --- json5 snippet ---');
console.log(snippet);
console.log('# --- end ---');
console.log('');
console.log('# 4. 重启 Gateway 后验证：');
console.log('openclaw gateway restart');
console.log('openclaw agents list --bindings');
console.log('');
console.log('# 5. 试跑新品上架（店长应 spawn 美工和文案，然后 yield）：');
console.log(
  'openclaw agent --agent manager --message "上架新品：304不锈钢保温杯，商务简约，淘宝，售价80-100，库存500"',
);
console.log('');
console.log('# 详细说明见 md/OPENCLAW.md');
