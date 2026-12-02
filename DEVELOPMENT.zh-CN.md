# 开发说明

[English](DEVELOPMENT.md) · 简体中文

插件怎么组成、怎么在 Copilot CLI 里试改动、拉取请求要过哪些检查。安装和使用见 [README](README.zh-CN.md)。拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)：标题用 conventional commits，每个提交 `git commit -s`，不加 AI 署名，squash 合并。

## 组成

| 文件 | 作用 |
| --- | --- |
| `plugin.json` | Agent Plugins 1.0 清单：名称 `saveslot`、版本、链接。1.0 清单是封闭的：各组件放在固定位置，不写进字段。 |
| `mcp.json` | 托管的 SaveSlot MCP 服务，走 streamable HTTP。登录用 OAuth，从服务器的 401 自动发现；文件里没有密钥。 |
| `skills/saveslot/SKILL.md` | 什么时候适合用 SaveSlot、什么时候查、什么时候先问再记，以及怎么接上。 |
| `.github/plugin/marketplace.json` | 把本仓库变成只含一个插件的 marketplace，`copilot plugin install saveslot@saveslot` 才能用。 |

没有构建步骤：Copilot 直接读这些文件。`package.json` 只放开发用的脚本。

## 检查

Node 24（`.nvmrc`）和 pnpm（`package.json` 的 `packageManager`）。

```sh
pnpm check
```

`pnpm test` 检查清单、MCP 服务、marketplace 条目、技能措辞和 CHANGELOG 版本。CI 还会检查拉取请求标题（`pnpm title "<标题>"`）、签名（`pnpm dco`），并扫描密钥。

## 在 Copilot CLI 里试改动

把工作副本加成本地 marketplace，Copilot 直接读它，不复制：

```sh
copilot plugin marketplace add /absolute/path/to/saveslot-copilot-plugin
copilot plugin install saveslot@saveslot
copilot mcp get saveslot
```

然后在会话里 `/mcp auth saveslot`。用测试账号，别用自己的数据。

## 发布

用户通过 marketplace 从 `main` 安装，合并到 `main` 就是发布。要发给用户的改动，在同一个拉取请求里同时改 `plugin.json` 和 `.github/plugin/marketplace.json` 的 `version`，并在 `CHANGELOG.md` 加一条。
