import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { imageSize } from 'image-size'
import { captureExtensions, variantWidths } from '../config/captures.mjs'
import { variantName } from '../src/captures.mjs'

const dir = new URL('../public/captures/', import.meta.url)

test('every capture has its narrower copies (run scripts/capture-variants.mjs)', () => {
  const names = readdirSync(dir)
  for (const name of names) {
    const extension = name.split('.').pop()
    if (!captureExtensions.includes(extension) || /-\d+w\.webp$/.test(name)) continue
    const { width } = imageSize(readFileSync(new URL(name, dir)))
    const stem = name.slice(0, -(extension.length + 1))
    for (const narrower of variantWidths.filter((candidate) => candidate < width)) {
      const copy = variantName(stem, narrower)
      assert.ok(names.includes(copy), `${copy} is missing`)
      assert.equal(imageSize(readFileSync(new URL(copy, dir))).width, narrower, copy)
    }
  }
})
