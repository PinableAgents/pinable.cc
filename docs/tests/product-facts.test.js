import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import {
  CORE_PLATFORMS,
  DELIVERY_STAGES,
  DESKTOP_PLATFORMS,
  EXPERIMENTAL_BACKENDS,
  STABLE_BACKENDS,
} from '../.vitepress/theme/lib/productFacts.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')

describe('product facts', () => {
  it('keeps the stable backends distinct from the experimental backend', () => {
    assert.deepEqual(STABLE_BACKENDS, ['codex', 'claude', 'antigravity', 'pi'])
    assert.ok(EXPERIMENTAL_BACKENDS.includes('deepseek'))
    assert.ok(EXPERIMENTAL_BACKENDS.every((backend) => !STABLE_BACKENDS.includes(backend)))
  })

  it('describes the delivery lifecycle as five project stages', () => {
    assert.deepEqual(DELIVERY_STAGES, ['规划', '实现', '验证', '评审', '合入'])
  })

  it('distinguishes desktop platforms from the Linux Core package', () => {
    const heroMeta = read('../.vitepress/theme/components/HeroMeta.vue')
    assert.deepEqual(DESKTOP_PLATFORMS, ['macOS', 'Windows'])
    assert.deepEqual(CORE_PLATFORMS, ['Linux Core'])
    assert.match(heroMeta, /DESKTOP_PLATFORMS/)
    assert.match(heroMeta, /CORE_PLATFORMS/)
    assert.match(read('../downloads.md'), /Linux Core 运行包/)
  })

  it('keeps the Desktop overview linked to eight real screenshots', () => {
    const carousel = read('../.vitepress/theme/components/FunctionCarousel.vue')
    const slides = carousel.match(/src: '\/assets\/functions\//g) ?? []
    assert.equal(slides.length, 8)
    assert.match(read('../about.md'), /实机界面参考/)
    assert.match(read('../about.md'), /<FunctionCarousel \/>/)
  })
})
