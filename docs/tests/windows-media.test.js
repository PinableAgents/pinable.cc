import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { groups } from '../.vitepress/theme/lib/component-catalog.js'

const media = JSON.parse(readFileSync(new URL('../.vitepress/theme/lib/windows-media.json', import.meta.url)))
const publicRoot = new URL('../public/', import.meta.url)
const ids = groups.flatMap(({ items }) => items.map(([id]) => id))

function asset(path, ext, budget) {
  assert.match(path, new RegExp('^/media/windows/[a-z0-9-]+\\.' + ext + '$'))
  const file = new URL(path.slice(1), publicRoot)
  const size = statSync(file).size
  assert.ok(size > 0 && size <= budget, path + ' must be non-empty and within budget')
  return file
}

test('catalog has no duplicate IDs and every component has Chinese and English copy', () => {
  assert.equal(new Set(ids).size, ids.length)
  for (const group of groups) {
    assert.equal(group.label.length, 2)
    for (const [id, ...copy] of group.items) {
      assert.match(id, /^[a-z0-9-]+$/)
      assert.equal(copy.length, 4)
      assert.ok(copy.every((line) => typeof line === 'string' && line.trim()))
    }
  }
})

test('every component has a budgeted local image with an explicit source', () => {
  assert.deepEqual(Object.keys(media.screenshots).sort(), [...ids].sort())
  for (const [id, shot] of Object.entries(media.screenshots)) {
    assert.ok(['native', 'render', 'reference', 'legacy'].includes(shot.kind), id)
    assert.equal(shot.appearance, 'dark')
    assert.equal(shot.src, '/media/windows/' + id + '.webp')
    const file = asset(shot.src, 'webp', 220 * 1024)
    const signature = readFileSync(file).subarray(0, 12)
    assert.equal(signature.toString('ascii', 0, 4), 'RIFF')
    assert.equal(signature.toString('ascii', 8, 12), 'WEBP')
    assert.ok(Number.isInteger(shot.width) && shot.width >= 650 && shot.width <= 1600)
    assert.ok(Number.isInteger(shot.height) && shot.height > 0 && shot.height <= 1600)
    for (const lang of ['altZh', 'altEn']) assert.ok(typeof shot[lang] === 'string' && shot[lang].trim())
  }
})

test('workflow video has a poster, bilingual timed captions and transcripts when present', () => {
  if (!media.video) return
  const v = media.video
  const mp4 = asset(v.src, 'mp4', 10 * 1024 * 1024)
  assert.equal(readFileSync(mp4).toString('ascii', 4, 8), 'ftyp')
  asset(v.poster, 'webp', 220 * 1024)
  const tracks = ['Zh', 'En'].map((lang) => {
    const bytes = readFileSync(asset(v['captions' + lang], 'vtt', 64 * 1024), 'utf8')
    assert.match(bytes, /^WEBVTT\b/)
    assert.match(bytes, /-->/)
    assert.ok(Array.isArray(v['transcript' + lang]) && v['transcript' + lang].length)
    assert.ok(v['transcript' + lang].every((line) => typeof line === 'string' && line.trim()))
    return v['captions' + lang]
  })
  assert.notEqual(...tracks)
})
