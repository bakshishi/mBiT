/**
 * File: scripts/check-spacing.mjs
 * Purpose: Verify that Tailwind spacing utilities in src/ conform to the Variant A scale
 *          documented in DESIGN.md (0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px).
 * Exceptions: `px` (1px hairline) and `auto`. Arbitrary spacing like `p-[10px]` is flagged.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ALLOWED_VALUES = new Set([
  '0', '0.5', '1', '1.5', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20',
  'px', 'auto', 'reverse',
])

const SPACING_CLASS_RE =
  /(?:^|[\s"'`:!(])(?:(p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-(\[[^\]]+\]|\d+(?:\.\d+)?|px|auto))(?=$|[\s"'`)}\]])/g

function walk(dir) {
  const results = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) {
      results.push(...walk(full))
    } else if (/\.(ts|tsx)$/.test(entry)) {
      results.push(full)
    }
  }
  return results
}

const files = walk('src')
const violations = []

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  lines.forEach((line, idx) => {
    SPACING_CLASS_RE.lastIndex = 0
    let match
    while ((match = SPACING_CLASS_RE.exec(line)) !== null) {
      const prefix = match[1]
      const value = match[2]
      if (!ALLOWED_VALUES.has(value)) {
        violations.push({
          file,
          line: idx + 1,
          token: `${prefix}-${value}`,
        })
      }
    }
  })
}

if (violations.length > 0) {
  console.error(`Spacing check failed: ${violations.length} class(es) outside Variant A scale:`)
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} -> ${v.token}`)
  }
  process.exit(1)
}

console.log(`Spacing check passed (${files.length} files scanned, 0 violations).`)
