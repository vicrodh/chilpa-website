import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const root = join(import.meta.dirname, '../public/genre-art/v1')
const index = JSON.parse(readFileSync(join(root, 'index.json'), 'utf8'))

test('every indexed genre image is published with the size the index declares', () => {
  assert.equal(index.version, 1)
  const keys = new Set()
  for (const concept of index.concepts) {
    assert.match(concept.key, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(!keys.has(concept.key), concept.key)
    keys.add(concept.key)
    for (const role of ['card', 'header']) {
      const image = concept[role]
      assert.equal(image.path, `${concept.key}/${role}.webp`)
      assert.match(image.sha256, /^[0-9a-f]{64}$/)
      assert.equal(statSync(join(root, image.path)).size, image.bytes, image.path)
    }
  }
  assert.equal(keys.size, index.concepts.length)
})
