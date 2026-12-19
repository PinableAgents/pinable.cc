import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductTour from '../.vitepress/theme/components/ProductTour.vue'

const media = vi.hoisted(() => ({ screenshots: {}, video: null }))
vi.mock('../.vitepress/theme/lib/windows-media.json', () => ({ default: media }))

describe('Windows product tour', () => {
  it('shows the component descriptions and reroutes no unfinished media', () => {
    const tour = mount(ProductTour)
    expect(tour.findAll('.tour-card')).toHaveLength(15)
    expect(tour.text()).toContain('游戏资产制作')
    expect(tour.find('video').exists()).toBe(false)
    expect(tour.find('img').exists()).toBe(false)
    tour.unmount()
  })

  it('shows only declared images and makes playback and English captions explicit', () => {
    media.screenshots.git = { src: '/media/windows/git.webp', width: 1440, height: 900, altZh: '对比', altEn: 'Sample diff' }
    media.video = {
      src: '/media/windows/workflow.mp4', poster: '/media/windows/workflow-poster.webp',
      captionsZh: '/media/windows/workflow-zh.vtt', captionsEn: '/media/windows/workflow-en.vtt',
      transcriptZh: ['演示'], transcriptEn: ['Sample transcript'],
    }
    const tour = mount(ProductTour, { props: { lang: 'en', base: '/preview/' } })
    expect(tour.findAll('img')).toHaveLength(1)
    expect(tour.get('img').attributes()).toMatchObject({ src: '/preview/media/windows/git.webp', alt: 'Sample diff', loading: 'lazy' })
    expect(tour.get('video').attributes()).toHaveProperty('controls')
    expect(tour.get('video').attributes()).not.toHaveProperty('autoplay')
    expect(tour.get('source').attributes('src')).toBe('/preview/media/windows/workflow.mp4')
    expect(tour.get('track[default]').attributes('srclang')).toBe('en')
    expect(tour.get('details').text()).toContain('Sample transcript')
    tour.unmount()
    delete media.screenshots.git
    media.video = null
  })
})
