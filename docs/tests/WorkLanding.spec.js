import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import WorkLanding from '../.vitepress/theme/components/WorkLanding.vue'
import HomeExperience from '../.vitepress/theme/components/HomeExperience.vue'

describe('interactive product evidence', () => {
  it('shows different actual Desktop screenshots when selecting a tab', async () => {
    const page = mount(HomeExperience)
    const terminal = page.get('[id="desktop-preview-tab-1"]')
    await terminal.trigger('click')
    expect(terminal.attributes('aria-selected')).toBe('true')
    expect(page.get('#desktop-preview-panel-1 img').attributes('src')).toBe('/assets/functions/5-terminal.png')
    expect(page.get('#desktop-preview-panel-0').isVisible()).toBe(false)
    page.unmount()
  })

  it('distinguishes verified Work setup from the acceptance flow', async () => {
    const page = mount(WorkLanding)
    const pair = page.get('#work-tab-pair')
    await pair.trigger('keydown', { key: 'End' })
    expect(page.get('#work-tab-review').attributes('aria-selected')).toBe('true')
    expect(page.get('#work-panel-review').text()).toContain('待验证')
    expect(page.get('#work-panel-review').text()).toContain('非实机画面')
    expect(page.get('#work-panel-pair').isVisible()).toBe(false)
    page.unmount()
  })
})
