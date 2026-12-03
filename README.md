# SaveSlot for GitHub Copilot

English · [简体中文](README.zh-CN.md)

Connects GitHub Copilot to [SaveSlot](https://saveslot.ai): the user's long-term record of spending, workouts, budgets, progress and anything else they track, shared by every agent they use, each value with its sources and history. What you record from Copilot, Claude, ChatGPT or any other connected agent, the next one can answer from.

This is a community plugin made by Fluxvita Corporation, the makers of SaveSlot. It is not made or endorsed by GitHub.

The plugin, in the [Agent Plugins](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-cli-plugins) format that Copilot CLI installs, adds two things:

- the SaveSlot MCP server (`https://api.saveslot.ai/mcp`), signed in with OAuth: no API key to copy;
- a `saveslot` skill that tells Copilot when SaveSlot fits, when to read, and when to record.

## Install in Copilot CLI

```sh
copilot plugin marketplace add fluxvita/saveslot-copilot-plugin
copilot plugin install saveslot@saveslot
```

Then start `copilot` and run `/mcp auth saveslot`. A browser page opens: sign in to SaveSlot (or create a free account) and choose what Copilot may do. Try "what did I spend on food this month?".

The sign-in needs a browser on the same machine. In `copilot -p` (no one to answer prompts), sign in first in an interactive session.

## Copilot in VS Code

Add SaveSlot as an MCP server in `.vscode/mcp.json` (or your user MCP configuration):

```json
{
  "servers": {
    "saveslot": { "type": "http", "url": "https://api.saveslot.ai/mcp" }
  }
}
```

Start the server from the MCP server list; VS Code asks you to sign in to SaveSlot.

## What Copilot does with it

- **Reads** your records when you ask about your own numbers, progress or past, or want a plan or summary built on them.
- **Records** what you ask it to record or correct. When you mention a new fact that fits one of your tables, it records it without asking first and says in one line what it recorded, so you can have it changed or undone.
- **In group chats** and anywhere else other people can read the replies, it uses SaveSlot only when you ask for it there.
- **Never records** what you only ask about, suppose or chat about, or what it inferred and you did not say.
- **Does not delete in bulk.** Asked to delete everything, it says so and points you to https://app.saveslot.ai.

You can see and revoke the connection on the Agents page at https://app.saveslot.ai.

## Update or remove

```sh
copilot plugin update saveslot@saveslot
copilot plugin uninstall saveslot
```

## Troubleshooting

- **No SaveSlot tools.** Run `copilot mcp list`: `saveslot` should be listed under plugin servers. In a session, run `/mcp auth saveslot` to sign in.
- **Calls fail with an authorization error.** The connection was revoked or expired. Run `/mcp auth saveslot` again.
- **The sign-in page does not open.** Sign in from an interactive session on a machine with a browser.

## Privacy

The plugin holds no data and sends nothing by itself. Copilot calls the SaveSlot server only when it uses a SaveSlot tool, with the token from your sign-in. See https://saveslot.ai/privacy.

## Contributing

See [DEVELOPMENT.md](DEVELOPMENT.md) for working on the plugin and running its checks, and [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md) for how pull requests are made and reviewed.

## Support

support@saveslot.ai

## License

Apache-2.0
