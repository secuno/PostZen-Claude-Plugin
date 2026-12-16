// Checks the Claude plugin against the directory rules we can test offline,
// and that every tool a skill names really exists (scripts/tools.txt).
// Run `claude plugin validate ./postzen` too: it checks the file formats.
// Usage: node scripts/check.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const plugin = join(root, 'postzen')
const errors = []
const check = (ok, message) => ok || errors.push(message)
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]
  )

const tools = new Set(readFileSync(join(root, 'scripts/tools.txt'), 'utf8').split('\n').filter(Boolean))
const manifest = json(join(plugin, '.claude-plugin/plugin.json'))
const server = json(join(plugin, '.mcp.json')).mcpServers.postzen

for (const key of ['name', 'displayName', 'description', 'license', 'privacyPolicyUrl']) check(manifest[key], `plugin.json: ${key} is missing`)
check(/^\d+\.\d+\.\d+$/.test(manifest.version), 'version must be x.y.z')
check(server.type === 'http' && server.url === 'https://app.postzen.ai/mcp', '.mcp.json must point to our server')
check(!server.headers, 'no headers in .mcp.json')

// The listing icon: square PNG, 512 to 2048 px, under 2 MB.
const png = (path, min, max, bytes) => {
  const name = relative(root, path)
  if (!existsSync(path)) return check(false, `${name} is missing`)
  const b = readFileSync(path)
  check(b.subarray(1, 4).toString() === 'PNG', `${name} is not a PNG`)
  const [w, h] = [b.readUInt32BE(16), b.readUInt32BE(20)]
  check(w === h && w >= min && w <= max, `${name}: square, ${min} to ${max} px (is ${w}x${h})`)
  check(b.length <= bytes, `${name}: too large`)
}
png(join(plugin, '.claude-plugin/icon.png'), 512, 2048, 2_000_000)

// Skills: one folder each, front matter, and only tools that exist.
const skills = readdirSync(join(plugin, 'skills')).filter((n) => !n.startsWith('.'))
for (const name of skills) {
  const path = join(plugin, 'skills', name, 'SKILL.md')
  const [, front, body] = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/) ?? []
  if (!front) { check(false, `${name}: no front matter`); continue }
  const field = (key) => front.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1]
  check(field('name') === name, `${name}: the name must match its folder`)
  check(field('description')?.length <= 1024 && !field('description').includes(': '), `${name}: description up to 1024 characters, without ": "`)
  check(`postzen-ai-by-secuno:${name}`.length <= 64, `${name}: name too long`)
  // Verbs our tools start with: a backticked word like these is a tool name.
  for (const [, word] of body.matchAll(/`([a-z]+_[a-z_]+)`/g)) {
    if (/^(get|list|create|update|delete|find|preview|reschedule|retry|duplicate|move|set|add|assign|mark|like|reply|upload)_/.test(word)) {
      check(tools.has(word), `${name}: unknown tool ${word}`)
    }
  }
}

// Nothing private, nothing a directory refuses.
const promo = /\b(free trial|pricing|discount|upgrade|subscription)\b/i
for (const path of files(plugin)) {
  const name = relative(root, path)
  check(!/(\.DS_Store|Thumbs\.db|desktop\.ini)$/.test(name), `${name}: system file`)
  if (name.endsWith('.png')) continue
  const text = readFileSync(path, 'utf8')
  check(statSync(path).size < 256 * 1024, `${name}: over 256 KiB`)
  check(!promo.test(text), `${name}: names ${text.match(promo)?.[0]} (no plans or promotions in a listing)`)
  check(!/(test_credentials|reviewer_instructions|password|\bpz[arc]?_[A-Za-z0-9]{8}|\bsk-[A-Za-z0-9]{8})/i.test(text), `${name}: looks like a credential`)
}
const readme = readFileSync(join(plugin, 'README.md'), 'utf8').replace(/```[\s\S]*?```/g, '')
check(readme.split(/\s+/).length >= 40, 'the plugin README needs at least 40 words')
check(existsSync(join(plugin, 'LICENSE')), 'the plugin needs a LICENSE')

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'))
  process.exit(1)
}
console.log(`✓ the plugin passes (version ${manifest.version}, ${skills.length} skills)`)
