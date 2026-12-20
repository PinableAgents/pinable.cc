<script setup>
import ProductTour from './ProductTour.vue'
import media from '../lib/windows-media.json'

const props = defineProps({ lang: { type: String, default: 'zh-CN' }, base: { type: String, default: '/' } })
const withBase = (path) => props.base.replace(/\/$/, '') + path
const workbench = media.screenshots.tasks
</script>

<template>
  <div class="product-home">
    <section id="capabilities" class="product-section" aria-labelledby="desktop-title">
      <header class="product-intro">
        <h2 id="desktop-title">在本地项目里发起任务</h2>
        <a class="product-link" :href="withBase('/desktop')">查看 Desktop 工作流与版本 <span aria-hidden="true">↗</span></a>
      </header>
      <figure v-if="workbench" class="product-evidence">
        <a :href="withBase(workbench.src)" aria-label="查看工作台原图">
          <img :src="withBase(workbench.src)" :alt="workbench.altZh" :width="workbench.width" :height="workbench.height" fetchpriority="high">
        </a>
        <figcaption>Windows 开发版实拍 ·「雾港」示例项目</figcaption>
      </figure>
    </section>

    <ProductTour :lang="lang" :base="base" />

    <section class="product-section product-work" aria-labelledby="work-title">
      <h2 id="work-title">PinableWork · 专注团队的创意</h2>
      <p>管理团队项目和仓库清单，将工作区同步到已配对的 Desktop。</p>
      <p>设备配对与仓库同步不代表交付完成。团队派单、人工验收与结果回写仍在验证。</p>
      <a class="product-link" href="/work">了解 Work <span aria-hidden="true">↗</span></a>
    </section>
  </div>
</template>

<style scoped>
.product-home { width: min(var(--pa-page-width), 100% - var(--pa-gutter)); margin: 0 auto; }
.product-section { padding: clamp(28px, 5.5vw, 68px) 0; scroll-margin-top: 85px; }
.product-intro { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 16px; margin-bottom: 14px; }
.product-home h2 { border: 0; padding: 0; margin: 0; font-size: clamp(1.6rem, 4vw, 2.55rem); line-height: 1.2; letter-spacing: 0; text-wrap: balance; }
.product-evidence { margin: 0; overflow: hidden; border-radius: var(--pa-radius-lg); border: 1px solid var(--vp-c-border); background: var(--vp-c-bg-soft); }
.product-evidence a { display: block; }
.product-evidence a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: -3px; }
.product-evidence img { display: block; width: 100%; height: auto; }
.product-evidence figcaption { padding: 10px clamp(12px, 3vw, 24px); color: var(--vp-c-text-2); font-size: .8125rem; }
.product-home .product-link { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--vp-c-text-1); font-weight: 600; text-underline-offset: 4px; }
.product-work { border-top: 1px solid var(--vp-c-border); }
.product-work p { margin: 12px 0 4px; color: var(--vp-c-text-2); }
</style>
