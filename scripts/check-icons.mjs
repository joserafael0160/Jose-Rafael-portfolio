import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const iconsDir = fileURLToPath(new URL('../src/components/icons/', import.meta.url))
const files = readdirSync(iconsDir)
  .filter((file) => file.endsWith('.astro'))
  .sort()

const failures = []

for (const file of files) {
  const source = readFileSync(join(iconsDir, file), 'utf8')
  const root = source.match(/<svg\b[^>]*>/s)?.[0]
  const issues = []

  if (!root) {
    issues.push('missing root <svg>')
  } else {
    if (!/\{\.\.\.[^}]+\}/.test(root)) issues.push('does not forward Astro.props')
    if (!root.includes('aria-hidden="true"')) issues.push('missing default aria-hidden="true"')
    if (!root.includes('viewBox=')) issues.push('missing viewBox')
    if (!root.includes('xmlns=')) issues.push('missing xmlns')
    if (/\bclass=/.test(root)) issues.push('hardcodes a class attribute')
  }

  if (source.includes('<title>')) issues.push('contains a <title> element')
  if (source.includes('Astro.props.class')) issues.push('reads class directly instead of forwarding props')

  if (issues.length > 0) failures.push({ file, issues })
}

if (failures.length > 0) {
  console.error(`✗ ${failures.length} icon component(s) do not follow the icon contract:\n`)
  for (const { file, issues } of failures) {
    console.error(`  ${file}`)
    for (const issue of issues) console.error(`    - ${issue}`)
  }
  process.exit(1)
}

process.stdout.write(`✓ ${files.length} icon components verified\n`)
