# my-project

[![CI](https://github.com/hewangl/my-project/actions/workflows/ci.yml/badge.svg)](https://github.com/hewangl/my-project/actions/workflows/ci.yml)

示例项目，2026-11-25 初始化。演示 Node.js 项目 + GitHub Actions 持续集成。

## 环境

本地已安装并验证：

| 工具 | 版本 |
|---|---|
| Git | 2.56.1 |
| Node.js | v26.13.1 LTS |
| npm | 11.20.0（registry 已指向 npmmirror） |
| FFmpeg | 6.1.1（含 ffprobe） |

## 使用

```powershell
git clone git@github.com:hewangl/my-project.git
cd my-project
npm test
```

## 项目结构

```
.
├── .github/workflows/ci.yml   # CI：Node 24 / 26 双版本矩阵
├── src/greeting.js            # 示例模块
├── test/greeting.test.js      # 使用内置 node:test，无第三方依赖
└── package.json
```

## 持续集成

每次推送到 `main` 或发起 Pull Request，GitHub Actions 会自动：

1. 在 Ubuntu 上检出代码
2. 分别安装 Node.js 24 与 26
3. `npm ci` 安装依赖（带 npm 缓存）
4. `npm test` 运行测试

任一步骤失败，PR 上会显示红叉，阻止合并（若配置了分支保护）。

## 开发约定

- 提交前本地先跑 `npm test`
- 分支策略：`main` 保持可发布状态，功能在 `feature/xxx` 分支开发后提 PR
- 换行符：仓库以 LF 存储，Windows 检出为 CRLF（`core.autocrlf=true`）
