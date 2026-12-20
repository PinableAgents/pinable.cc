import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { licensePurchase, productNav } from '../.vitepress/product-nav.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')

test('home retains the capabilities deep link and separates Desktop from Work', () => {
  const home = read('../index.md') + read('../.vitepress/theme/components/HomeExperience.vue')
  assert.match(home, /id="capabilities"/)
  assert.match(home, /text: "专注个人的创意"/)
  assert.match(home, /专注团队的创意/)
  assert.match(home, /href="\/work"/)
  assert.match(home, /设备配对与仓库同步不代表交付完成.*结果回写仍在验证/)
  assert.doesNotMatch(home, /一键验收|assets.functions/)
  assert.doesNotMatch(home, /用户声音/)
})

test('Desktop Enterprise is not Work and connection proof is not an acceptance loop', () => {
  const desktop = read('../desktop.md') + read('../.vitepress/theme/components/DesktopOverview.vue')
  const work = read('../work.md') + read('../.vitepress/theme/components/WorkLanding.vue')
  for (const tier of ['COMMUNITY', 'PRO', 'ENTERPRISE']) assert.ok(desktop.includes(tier))
  assert.match(desktop, /专注个人的创意/)
  assert.match(desktop, /不等于 PinableWork/)
  assert.match(work, /<h1 id="work-heading">专注团队的创意<\/h1>/)
  assert.match(work, /配对设备/)
  assert.match(work, /同步仓库/)
  assert.match(work, /仍在验证[\s\S]*人工验收.*回写 Work/)
  assert.match(work, /layout: page/)
  assert.match(work, /非实机画面/)
})

test('download and licensing stay separate', () => {
  const downloads = read('../downloads.md')
  const desktop = read('../.vitepress/theme/components/DesktopOverview.vue')
  assert.doesNotMatch(downloads, /license-login|许可证|授权/)
  assert.match(desktop, /<summary>管理已有授权<\/summary>/)
  assert.match(desktop, /打开「许可证管理」/)
  assert.doesNotMatch(desktop, /license-login|恢复授权|转移授权/)
})

test('Desktop has a canonical route and old links keep their query and section', () => {
  assert.deepEqual(productNav.find(({ link }) => link === '/desktop'), { text: 'PinableDesktop', link: '/desktop' })
  assert.deepEqual(productNav.find(({ link }) => link === '/work'), { text: 'PinableWork', link: '/work' })
  assert.equal(productNav.some(({ link }) => link === '/about'), false)
  assert.match(read('../.vitepress/theme/components/HomeExperience.vue'), /withBase\('\/desktop'\)/)
  assert.match(read('../desktop.md'), /href: https:\/\/pinable\.cc\/desktop/)
  assert.match(read('../about.md'), /desktopPath \+ window\.location\.search \+ window\.location\.hash/)
  assert.match(read('../public/sitemap.xml'), /<loc>https:\/\/pinable\.cc\/desktop<\/loc>/)
})

test('license purchases go directly to the Pinable store, not the downloads page', () => {
  assert.deepEqual(licensePurchase, { text: '购买授权', link: 'https://license.pinable.cc' })
  assert.ok(productNav.includes(licensePurchase))
  const desktop = read('../.vitepress/theme/components/DesktopOverview.vue')
  assert.match(desktop, /:href="licensePurchase\.link"/)
  assert.match(desktop, /\{\{ licensePurchase\.text \}\}/)
  assert.doesNotMatch(read('../downloads.md'), /license\.pinable\.cc/)
})
