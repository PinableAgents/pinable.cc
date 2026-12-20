<script setup>
import { computed } from 'vue'
import { groups } from '../lib/component-catalog.js'
import media from '../lib/windows-media.json'

const props = defineProps({ lang: { type: String, default: 'zh-CN' }, base: { type: String, default: '/' } })
const english = computed(() => props.lang.startsWith('en'))
const withBase = (path) => props.base.replace(/\/$/, '') + path
const copy = computed(() => english.value ? {
  eyebrow: '02 / PRODUCT TOUR',
  title: 'See the workbench in action',
  workflow: 'A task, from setup to review',
  source: 'Recorded on Windows with demo data. The current app may look different.',
  transcript: 'Read the transcript',
  componentHelp: 'Availability depends on your setup and edition.',
  componentShot: 'Open the full-size image',
  sources: { native: 'Windows screenshot', render: 'Windows UI render · demo data', reference: 'Component documentation screenshot', legacy: 'Earlier-version screenshot' },
  captionZh: '简体中文',
  captionEn: 'English',
} : {
  eyebrow: '02 / 界面导览',
  title: '组件导览',
  workflow: '从发起任务到检查结果',
  source: 'Windows 实机录制，使用演示数据。实际界面以使用的版本为准。',
  transcript: '查看文字稿',
  componentHelp: '各组件是否可用取决于版本和配置。',
  componentShot: '查看原图',
  sources: { native: 'Windows 实机截图', render: 'Windows 界面实渲染 · 示例数据', reference: '组件文档实图', legacy: '历史版本实拍' },
  captionZh: '简体中文',
  captionEn: 'English',
})
const video = media.video
const videoTranscript = computed(() => english.value ? video?.transcriptEn : video?.transcriptZh)
const componentImage = (id) => media.screenshots[id]
const imageAlt = (shot) => english.value ? shot.altEn : shot.altZh
</script>

<template>
  <section id="product-tour" class="product-tour" aria-labelledby="product-tour-title">
    <header>
      <p class="tour-label">{{ copy.eyebrow }}</p>
      <h2 id="product-tour-title">{{ copy.title }}</h2>
    </header>

    <figure v-if="video" class="tour-video">
      <h3 id="product-tour-video-title">{{ copy.workflow }}</h3>
      <video controls playsinline preload="none" :poster="withBase(video.poster)" aria-labelledby="product-tour-video-title">
        <source :src="withBase(video.src)" type="video/mp4">
        <track kind="captions" :src="withBase(video.captionsZh)" srclang="zh-Hans" :label="copy.captionZh" :default="!english">
        <track kind="captions" :src="withBase(video.captionsEn)" srclang="en" :label="copy.captionEn" :default="english">
      </video>
      <figcaption>{{ copy.source }}</figcaption>
      <details>
        <summary>{{ copy.transcript }}</summary>
        <ol>
          <li v-for="line in videoTranscript" :key="line">{{ line }}</li>
        </ol>
      </details>
    </figure>

    <p>{{ copy.componentHelp }}</p>
    <section v-for="group in groups" :key="group.id" class="tour-group" :aria-labelledby="'tour-group-' + group.id">
      <h4 :id="'tour-group-' + group.id">{{ group.label[english ? 1 : 0] }}</h4>
      <ul class="tour-cards">
        <li v-for="[id, nameZh, nameEn, descZh, descEn] in group.items" :key="id" class="tour-card">
          <h5>{{ english ? nameEn : nameZh }}</h5>
          <p>{{ english ? descEn : descZh }}</p>
          <figure v-if="componentImage(id)">
            <a :href="withBase(componentImage(id).src)" :aria-label="(english ? nameEn : nameZh) + ' · ' + copy.componentShot">
              <img :src="withBase(componentImage(id).src)" :alt="imageAlt(componentImage(id))"
                :width="componentImage(id).width" :height="componentImage(id).height" loading="lazy" decoding="async">
            </a>
            <figcaption>{{ copy.sources[componentImage(id).kind] }}</figcaption>
          </figure>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.product-tour { padding: clamp(32px, 6vw, 64px) 0; border-top: 1px solid var(--vp-c-border); scroll-margin-top: 85px; }
.product-tour h2 { padding: 0; margin: 9px 0 14px; border: 0; font-size: clamp(1.65rem, 4vw, 2.6rem); line-height: 1.2; letter-spacing: 0; text-wrap: balance; }
.product-tour p { margin: 0; color: var(--vp-c-text-2); line-height: 1.6; }
.product-tour .tour-label { font: 500 .75rem/1.6 var(--vp-font-family-mono); letter-spacing: .06em; }
.tour-video { margin: 22px 0 0; padding: clamp(12px, 2vw, 24px); border: 1px solid var(--vp-c-border); border-radius: var(--pa-radius-lg); }
.tour-video h3 { margin: 0 0 14px; }
.tour-video video { display: block; width: 100%; max-height: 660px; aspect-ratio: 16/9; border-radius: 8px; background: var(--vp-c-bg-soft); }
.tour-video details { margin-top: 12px; }
.tour-video summary { cursor: pointer; }
.tour-group { margin-top: 24px; }
.tour-group h4 { margin: 0 0 10px; font-size: 1.02rem; }
.product-tour .tour-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 245px), 1fr)); gap: 10px; list-style: none; padding: 0; margin: 0; }
.product-tour .tour-card { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 14px; min-width: 0; border: 1px solid var(--vp-c-border); border-radius: 10px; }
.tour-card h5 { margin: 0; font-size: .97rem; line-height: 1.4; }
.tour-card p { font-size: .875rem; }
.tour-card figure { margin: auto 0 0; padding-top: 3px; }
.tour-card img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: contain; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 6px; }
.tour-card a { display: block; border-radius: 6px; }
.tour-card a:focus-visible, .tour-video summary:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.product-tour figcaption { color: var(--vp-c-text-2); font-size: .8125rem; margin-top: 8px; }
</style>
