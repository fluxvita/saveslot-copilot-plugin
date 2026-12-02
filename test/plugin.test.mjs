// The plugin as Copilot reads it: the Agent Plugins 1.0 manifest, the MCP server, the skill and the
// marketplace entry. Copilot CLI checks the format when it installs; these check what is ours to
// keep right.

import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { test } from 'node:test'
import { skillTests } from './skill.mjs'

const root = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')
const json = async (path) => JSON.parse(await read(path))

const SCHEMA = 'https://agent-plugins.org/schemas/1.0.0'
const plugin = await json('plugin.json')
const mcp = await json('mcp.json')
const marketplace = await json('.github/plugin/marketplace.json')
const skill = await read('skills/saveslot/SKILL.md')

test('the manifest is Agent Plugins 1.0, named saveslot, versioned, licensed Apache-2.0', () => {
  assert.equal(plugin.$schema, `${SCHEMA}/plugin.schema.json`)
  assert.equal(plugin.name, 'saveslot')
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
  assert.equal(plugin.license, 'Apache-2.0')
  assert.equal(plugin.author.name, 'Fluxvita Corporation')
  assert.equal(plugin.repository, 'https://github.com/fluxvita/saveslot-copilot-plugin')
})

test('the manifest has only the fields Agent Plugins 1.0 allows', () => {
  const allowed = ['$schema', 'name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords', 'extensions']
  for (const key of Object.keys(plugin)) assert.ok(allowed.includes(key), `plugin.json has "${key}"`)
})

test('the MCP server is the hosted SaveSlot over streamable HTTP, with no credential in the file', () => {
  assert.deepEqual(mcp, {
    $schema: `${SCHEMA}/mcp.schema.json`,
    mcpServers: { saveslot: { type: 'streamable-http', url: 'https://api.saveslot.ai/mcp' } },
  })
})

test('the marketplace lists this plugin from the repository root, at the same name and version', () => {
  assert.equal(marketplace.name, 'saveslot')
  assert.equal(marketplace.owner.name, 'Fluxvita Corporation')
  assert.deepEqual(
    marketplace.plugins.map((p) => [p.name, p.source, p.version]),
    [['saveslot', './', plugin.version]],
  )
})

test('the version in CHANGELOG.md is the one in plugin.json', async () => {
  const top = /^## (\S+)/m.exec(await read('CHANGELOG.md'))?.[1]
  assert.equal(top, plugin.version)
})

skillTests(skill)

test('no .DS_Store, no file over 256 KiB', async () => {
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules'].includes(entry.name)) continue
      const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir)
      assert.notEqual(entry.name, '.DS_Store', path.pathname)
      if (entry.isDirectory()) await walk(path)
      else assert.ok((await stat(path)).size <= 256 * 1024, path.pathname)
    }
  }
  await walk(root)
})
