import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import HeaderActions from '../.vitepress/theme/components/HeaderActions.vue'

vi.mock('vitepress', async () => {
  const { ref } = await import('vue')
  return { useData: () => ({ isDark: ref(true) }), withBase: (path) => path }
})

describe('website header actions', () => {
  it('switches appearance and keeps the download page as its own action', async () => {
    const header = mount(HeaderActions)
    const theme = header.get('button')
    expect(theme.attributes('aria-label')).toBe('切换浅色主题')
    const icon = theme.get('svg').element
    expect(theme.get('[data-icon="sun"]').exists()).toBe(true)
    await theme.trigger('click')
    expect(theme.attributes('aria-label')).toBe('切换深色主题')
    expect(theme.get('svg').element).toBe(icon)
    expect(theme.get('[data-icon="moon"]').exists()).toBe(true)
    await theme.trigger('click')
    expect(theme.get('[data-icon="sun"]').exists()).toBe(true)
    expect(header.get('a').attributes('href')).toBe('/downloads')
    header.unmount()
  })
})
