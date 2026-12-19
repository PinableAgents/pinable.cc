import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import latest from '../public/releases/latest.json'
import HeroDownloads from '../.vitepress/theme/components/HeroDownloads.vue'
import { RELEASES_PAGE } from '../.vitepress/theme/lib/releases.js'

const makeFeed = () => structuredClone(latest)

const originalPlatform = navigator.platform
const originalUserAgent = navigator.userAgent

function setPlatform(platform) {
  Object.defineProperty(navigator, 'platform', { value: platform, configurable: true })
}

afterEach(() => {
  Object.defineProperty(navigator, 'platform', { value: originalPlatform, configurable: true })
  Object.defineProperty(navigator, 'userAgent', { value: originalUserAgent, configurable: true })
  vi.unstubAllGlobals()
})

describe('HeroDownloads', () => {
  it('starts from the GitHub fallback link', async () => {
    let resolveFetch
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise((resolve) => {
            resolveFetch = resolve
          }),
      ),
    )

    const wrapper = mount(HeroDownloads)

    expect(wrapper.find('.hd-primary').attributes('href')).toBe(RELEASES_PAGE)
    expect(wrapper.text()).toContain('下载 Desktop')

    resolveFetch({ ok: true, json: async () => makeFeed() })
    await flushPromises()
    wrapper.unmount()
  })

  it('recommends the universal macOS build on a Mac', async () => {
    setPlatform('MacIntel')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => makeFeed() }))

    const wrapper = mount(HeroDownloads)
    await flushPromises()

    const primary = wrapper.find('.hd-primary')
    expect(primary.text()).toContain('macOS · Universal')
    expect(primary.attributes('href')).toBe(latest.platforms.darwin.url)
    expect(wrapper.text()).toContain('5574a89e')

    wrapper.unmount()
  })

  it('falls back to the universal alias on a Mac', async () => {
    setPlatform('MacIntel')
    const feed = makeFeed()
    delete feed.platforms.darwin
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => feed }))

    const wrapper = mount(HeroDownloads)
    await flushPromises()

    const primary = wrapper.find('.hd-primary')
    expect(primary.text()).toContain('macOS · Universal')
    expect(primary.attributes('href')).toBe(feed.platforms['darwin-universal'].url)
    expect(wrapper.text()).toContain('5574a89e')

    wrapper.unmount()
  })

  it('never links to an asset the manifest does not carry', async () => {
    setPlatform('MacIntel')
    const feed = makeFeed()
    delete feed.platforms['linux-core']
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => feed }))

    const wrapper = mount(HeroDownloads)
    await flushPromises()

    const other = wrapper.get('button.hd-toggle')
    expect(other.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.hd-list').exists()).toBe(false)
    await other.trigger('click')
    expect(other.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.hd-list').exists()).toBe(true)
    const hrefs = wrapper.findAll('a').map((anchor) => anchor.attributes('href'))
    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      expect(href).toMatch(/^https:\/\//)
    }
    expect(wrapper.text()).not.toContain('Linux')
    await other.trigger('click')
    expect(wrapper.find('.hd-list').exists()).toBe(false)

    wrapper.unmount()
  })

  it('hides the alternatives toggle when there is only one entry', async () => {
    setPlatform('MacIntel')
    const feed = makeFeed()
    const minimal = { version: 'test', platforms: { darwin: feed.platforms.darwin } }
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => minimal }))

    const wrapper = mount(HeroDownloads)
    await flushPromises()

    expect(wrapper.find('.hd-primary').exists()).toBe(true)
    expect(wrapper.find('.hd-toggle').exists()).toBe(false)

    wrapper.unmount()
  })
})

describe('compact download page', () => {
  it('prioritises the Windows package without showing its checksum upfront', async () => {
    setPlatform('Win32')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => makeFeed() }))
    const wrapper = mount(HeroDownloads, { props: { compact: true } })
    await flushPromises()
    expect(wrapper.get('a.hd-primary').attributes('href')).toBe(latest.platforms.windows.url)
    expect(wrapper.find('.hd-list').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('sha256')
    await wrapper.get('button.hd-toggle').trigger('click')
    expect(wrapper.get('.hd-list').text()).toContain('macOS')
    wrapper.unmount()
  })

  it('asks mobile visitors to choose a platform instead of guessing', async () => {
    Object.defineProperty(navigator, 'userAgent', { value: 'iPhone', configurable: true })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => makeFeed() }))
    const wrapper = mount(HeroDownloads, { props: { compact: true } })
    await flushPromises()
    expect(wrapper.find('a.hd-primary').exists()).toBe(false)
    expect(wrapper.get('button.hd-primary').text()).toContain('选择平台')
    await wrapper.get('button.hd-primary').trigger('click')
    expect(wrapper.get('.hd-list').text()).toContain('Windows')
    wrapper.unmount()
  })

  it('preserves the releases fallback when the feed fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    const wrapper = mount(HeroDownloads, { props: { compact: true } })
    await flushPromises()
    expect(wrapper.get('a.hd-primary').attributes('href')).toBe(RELEASES_PAGE)
    expect(wrapper.get('a.hd-primary').text()).toBe('查看发布包')
    wrapper.unmount()
  })
})
