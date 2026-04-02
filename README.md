# Tank Battle

FC 风格 2D 坦克大战，基于 Phaser 3 + TypeScript + Vite 构建。

## 技术栈

- **引擎**: Phaser 3
- **语言**: TypeScript
- **构建**: Vite
- **单元测试**: Vitest
- **E2E 测试**: Playwright
- **代码规范**: ESLint + Prettier

## 项目结构

```
src/
├── scenes/     # Phaser 场景 (Boot / Menu / Game / Result)
├── entities/   # 游戏实体 (坦克、子弹、砖块等)
├── systems/    # 游戏系统 (碰撞、AI、关卡管理等)
├── maps/       # 地图数据与关卡配置
├── utils/      # 通用工具函数
└── main.ts     # 入口文件
tests/
├── unit/       # Vitest 单元测试
└── e2e/        # Playwright E2E 测试
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 测试

```bash
# 运行单元测试
npm test

# 运行 E2E 测试 (需先安装 Playwright 浏览器: npx playwright install)
npm run test:e2e

# 代码检查
npm run lint
```

## 当前状态

这是项目骨架阶段，包含：
- 4 个场景的最简流转：Boot → Menu → Game → Result → Menu
- 方向键控制的矩形占位坦克
- 5 秒后自动结束游戏进入结算

## 操作说明

- **Enter**: 在菜单/结算页面确认
- **方向键**: 在游戏中移动坦克
