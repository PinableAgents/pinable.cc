import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')

test('home retains the capabilities deep link and separates Desktop from Work', () => {
  const home = read('../index.md') + read('../.vitepress/theme/components/HomeExperience.vue')
  assert.match(home, /id="capabilities"/)
  assert.match(home, /text: "专注个人的创意"/)
  assert.match(home, /专注团队的创意/)
  assert.match(home, /href="\/work"/)
  assert.match(home, /人工验收回写仍在验证/)
  assert.doesNotMatch(home, /用户声音/)
})

test('Desktop Team is not Work and connection proof is not an acceptance loop', () => {
  const desktop = read('../about.md')
  const work = read('../work.md') + read('../.vitepress/theme/components/WorkLanding.vue')
  for (const tier of ['Community', 'Pro', 'Power', 'Team']) assert.ok(desktop.includes(tier))
  assert.match(desktop, /专注个人的创意/)
  assert.match(desktop, /不等于 PinableWork/)
  assert.match(work, /<h1 id="work-heading">专注团队的创意<\/h1>/)
  assert.match(work, /可以验证.*设备配对、仓库清单同步和连接探测/)
  assert.match(work, /仍在验证.*人工验收.*回写 Work/)
  assert.match(work, /layout: page/)
  assert.match(work, /非实机画面/)
})
