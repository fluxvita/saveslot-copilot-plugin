# SaveSlot for GitHub Copilot

[English](README.md) · 简体中文

把 GitHub Copilot 接到 [SaveSlot](https://saveslot.ai)：你长期记下的开销、运动、预算、进度和其他在跟踪的事，所有 Agent 共用一份，每个值都带来源和历史。在 Copilot、Claude、ChatGPT 或其他已连接的 Agent 里记下的，下一个都能接着回答。

这是 SaveSlot 的出品方 Fluxvita Corporation 做的社区插件，不是 GitHub 官方出品，也未经 GitHub 认可。

插件用 Copilot CLI 安装的 [Agent Plugins](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-cli-plugins) 格式，加两样东西：

- SaveSlot MCP 服务（`https://api.saveslot.ai/mcp`），用 OAuth 登录，不用复制 API 密钥；
- `saveslot` 技能：告诉 Copilot 什么时候适合用 SaveSlot、什么时候查、什么时候先问再记。

## 在 Copilot CLI 里安装

```sh
copilot plugin marketplace add fluxvita/saveslot-copilot-plugin
copilot plugin install saveslot@saveslot
```

然后启动 `copilot`，运行 `/mcp auth saveslot`。浏览器会打开登录页：登录 SaveSlot（没有账号可以免费注册），选好允许 Copilot 做什么。试试问「这个月吃饭花了多少钱？」。

登录要在同一台机器上开浏览器。`copilot -p`（没人应答提示）里没法登录，先在交互会话里登录好。

## VS Code 里的 Copilot

在 `.vscode/mcp.json`（或用户级 MCP 配置）里加上 SaveSlot：

```json
{
  "servers": {
    "saveslot": { "type": "http", "url": "https://api.saveslot.ai/mcp" }
  }
}
```

在 MCP 服务列表里启动它，VS Code 会让你登录 SaveSlot。

## Copilot 会怎么用

- **查**：你问自己的数字、进度、过去的事，或要一份基于自己数据的计划、总结时，它会读你的记录。
- **记**：你让它记或改的，它照做。你顺口提到一条属于已有表的新数据时，它不先问，直接记下，并用一句话告诉你记了什么，你可以让它改或撤销。
- **群聊**：在群聊等别人也能看到回复的地方，只有你在那里要求时它才用 SaveSlot。
- **不记**：你只是问问、假设、闲聊的，或它自己推断而你没说的，都不记。
- **不批量删除**：让它全部删掉时，它会说明做不到，并指给你 https://app.saveslot.ai。

在 https://app.saveslot.ai 的 Agents 页面可以查看和撤销这个连接。

## 更新或卸载

```sh
copilot plugin update saveslot@saveslot
copilot plugin uninstall saveslot
```

## 常见问题

- **没有 SaveSlot 工具**：运行 `copilot mcp list`，插件服务里应该有 `saveslot`。在会话里运行 `/mcp auth saveslot` 登录。
- **调用报授权错误**：连接被撤销或过期了，再运行一次 `/mcp auth saveslot`。
- **登录页打不开**：在有浏览器的机器上、在交互会话里登录。

## 隐私

插件本身不存数据，也不会自己往外发任何东西。只有 Copilot 用到 SaveSlot 工具时，才会带着你登录得到的令牌调用 SaveSlot 服务。见 https://saveslot.ai/privacy。

## 参与贡献

开发和检查见 [DEVELOPMENT.zh-CN.md](DEVELOPMENT.zh-CN.md)，拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)。

## 支持

support@saveslot.ai

## 许可证

Apache-2.0
