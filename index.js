#!/usr/bin/env node

/**
 * 本仓库不能独立跑电商 Agent。
 * 运行时是本机的 OpenClaw Gateway，人设在 agents/*/ 下。
 */

const path = require('path');
const fs = require('fs');

const examplePath = path.join(__dirname, 'config', 'openclaw.json5.example');
const hasExample = fs.existsSync(examplePath);

console.log('');
console.log('OpenClaw 电商多 Agent 人设包');
console.log('这个 npm 项目不会启动 Gateway，也不会上架商品。');
console.log('');
console.log('下一步：');
console.log('  1. 安装 OpenClaw：npm install -g openclaw@latest && openclaw onboard --install-daemon');
console.log('  2. 打印注册命令：node scripts/print-openclaw-add.js');
console.log('  3. 说明文档：    md/OPENCLAW.md');
if (hasExample) {
  console.log('  4. 配置片段：    config/openclaw.json5.example');
}
console.log('');
console.log('试跑（需已注册 manager）：');
console.log('  openclaw agent --agent manager --message "上架新品：保温杯"');
console.log('');
