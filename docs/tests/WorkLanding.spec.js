import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import WorkLanding from '../.vitepress/theme/components/WorkLanding.vue'
import HomeExperience from '../.vitepress/theme/components/HomeExperience.vue'

describe('interactive product evidence', () => {
  it('uses one current Windows workbench screenshot on the homepage', () => {
    const page = mount(HomeExperience)
    expect(page.get('#capabilities img').attributes('src')).toBe('/media/windows/tasks.webp')
    expect(page.findAll('#capabilities img[src="/media/windows/tasks.webp"]')).toHaveLength(1)
    expect(page.html()).not.toContain('/assets/functions/')
    page.unmount()
  })

  it('distinguishes verified Work setup from the acceptance flow', async () => {
    const page = mount(WorkLanding)
    const pair = page.get('#work-tab-pair')
    await pair.trigger('keydown', { key: 'End' })
    expect(page.get('#work-tab-review').attributes('aria-selected')).toBe('true')
    expect(page.get('#work-progress').text()).toContain('仍在验证')
    expect(page.get('#work-panel-review').text()).toContain('非实机画面')
    expect(page.get('#work-panel-pair').isVisible()).toBe(false)
    page.unmount()
  })
})
