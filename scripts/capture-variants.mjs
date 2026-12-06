// Makes the narrower copies of every capture in public/captures/ with cwebp,
// for the widths in config/captures.mjs. Existing copies are kept unless
// --force is given. Run it after adding or replacing a capture.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { imageSize } from 'image-size'
import { captureExtensions, variantWidths } from '../config/captures.mjs'
import { variantName } from '../src/captures.mjs'

const { values: args } = parseArgs({ options: { force: { type: 'boolean', default: false } } })
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public/captures')
const isVariant = (name) => /-\d+w\.webp$/.test(name)

for (const name of readdirSync(dir).sort()) {
  const extension = name.split('.').pop()
  if (!captureExtensions.includes(extension) || isVariant(name)) continue
  const { width } = imageSize(readFileSync(join(dir, name)))
  const stem = name.slice(0, -(extension.length + 1))
  for (const narrower of variantWidths.filter((candidate) => candidate < width)) {
    const target = join(dir, variantName(stem, narrower))
    if (existsSync(target) && !args.force) continue
    execFileSync('cwebp', ['-quiet', '-q', '80', '-m', '6', '-sharp_yuv', '-metadata', 'none', '-resize', String(narrower), '0', join(dir, name), '-o', target])
    console.log(`${variantName(stem, narrower)}`)
  }
}
