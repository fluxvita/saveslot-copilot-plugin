# Developing the plugin

English · [简体中文](DEVELOPMENT.zh-CN.md)

How the plugin is put together, how to try a change in Copilot CLI, and the checks a pull request must pass. To install and use it, see the [README](README.md). How pull requests are made and reviewed is in [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md): Conventional Commit titles, `git commit -s` on every commit, no AI attribution, squash merges.

## What is in it

| File | What it does |
| --- | --- |
| `plugin.json` | The Agent Plugins 1.0 manifest: name `saveslot`, version, links. The 1.0 manifest is closed: components sit at fixed places, not in fields. |
| `mcp.json` | The hosted SaveSlot MCP server over streamable HTTP. Sign-in is OAuth, discovered from the server's 401; no key or secret is in the file. |
| `skills/saveslot/SKILL.md` | When SaveSlot fits, when to read, when to offer to record, and how to connect. |
| `.github/plugin/marketplace.json` | Makes this repository a marketplace of one plugin, so `copilot plugin install saveslot@saveslot` works. |

There is no build step: Copilot reads these files as they are. `package.json` only holds the development scripts.

## Checks

Node 24 (`.nvmrc`) and pnpm (`packageManager` in `package.json`).

```sh
pnpm check
```

`pnpm test` checks the manifest, the MCP server, the marketplace entry, the skill's wording and the CHANGELOG version. CI also checks the pull request title (`pnpm title "<title>"`), the sign-offs (`pnpm dco`) and scans for secrets.

## Trying a change in Copilot CLI

Add your working copy as a local marketplace; Copilot loads it live, without copying:

```sh
copilot plugin marketplace add /absolute/path/to/saveslot-copilot-plugin
copilot plugin install saveslot@saveslot
copilot mcp get saveslot
```

Then `/mcp auth saveslot` in a session. Use a test account, never your own data.

## Releasing

Users install from `main` through the marketplace, so a merge to `main` is a release. A change users should receive bumps `version` in `plugin.json` and `.github/plugin/marketplace.json` and adds its entry to `CHANGELOG.md`, in the same pull request.
