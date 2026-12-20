<script setup>
import { withBase } from 'vitepress'
import { licensePurchase } from '../../product-nav.js'
import media from '../lib/windows-media.json'

const workbench = media.screenshots.tasks
const git = media.screenshots.git

const steps = [
  ['发起任务', '选择本地工作目录、执行引擎和模型，把要做的事和验收要求写清楚。'],
  ['跟进执行', '在终端看进度和输出，遇到需要判断的操作再接手。'],
  ['检查交付', '回看执行记录，用 Git 对比文件改动，再决定保留、提交还是继续调整。'],
]
const editions = [
  { name: '社区版', level: 'COMMUNITY', lead: '本地工作台与交付检查', tools: '任务、作业终端、Git、日志' },
  { name: '专业版', level: 'PRO', lead: '在社区版基础上，整理和复用工作成果', tools: 'Web、记忆、分析' },
  { name: '企业版', level: 'ENTERPRISE', lead: '在专业版基础上，扩展创作和环境管理', tools: 'Art、Model、远程桌面、数据库、连接器 · 网关管理' },
]
</script>

<template>
  <div class="desktop-overview">
    <section id="desktop-workbench" class="desktop-section" aria-labelledby="workbench-heading">
      <header class="section-heading">
        <p class="desktop-kicker">01 / 工作台实拍</p>
        <h2 id="workbench-heading">任务工作台</h2>
      </header>
      <figure v-if="workbench" class="desktop-shot">
        <figcaption><span>工作台</span><span>Windows 开发版实拍 · 雾港</span></figcaption>
        <a :href="withBase(workbench.src)" aria-label="查看工作台原图">
          <img :src="withBase(workbench.src)" :width="workbench.width" :height="workbench.height" :alt="workbench.altZh" decoding="async">
        </a>
      </figure>
      <ol class="desktop-steps" aria-label="个人创意工作流">
        <li v-for="([title, description], index) in steps" :key="title">
          <span class="desktop-kicker" aria-hidden="true">0{{ index + 1 }}</span>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </li>
      </ol>
    </section>

    <section v-if="git" class="desktop-section desktop-review" aria-labelledby="review-heading">
      <header class="section-heading">
        <p class="desktop-kicker">02 / 检查交付</p>
        <h2 id="review-heading">提交前检查文件改动</h2>
        <p>在 Git 中对比「雾港」灯塔配色与雾效的修改，再决定是否暂存。</p>
      </header>
      <figure class="desktop-shot">
        <figcaption><span>Git 文件对比</span><span>Windows 开发版实拍 · 雾港</span></figcaption>
        <a :href="withBase(git.src)" aria-label="查看 Git 对比原图">
          <img :src="withBase(git.src)" :width="git.width" :height="git.height" :alt="git.altZh" loading="lazy" decoding="async">
        </a>
      </figure>
    </section>

    <section class="desktop-section" aria-labelledby="editions-heading">
      <header class="section-heading">
        <p class="desktop-kicker">03 / 功能与版本</p>
        <div class="desktop-editions-heading">
          <h2 id="editions-heading">版本与功能</h2>
          <a class="desktop-purchase" :href="licensePurchase.link">{{ licensePurchase.text }} <span aria-hidden="true">↗</span></a>
        </div>
        <p>以下为开发版功能分级；已安装版本以应用内许可证管理为准。</p>
      </header>
      <ul class="desktop-editions" aria-label="PinableDesktop 版本">
        <li v-for="edition in editions" :key="edition.level">
          <span class="desktop-kicker">{{ edition.level }}</span>
          <h3>{{ edition.name }}</h3>
          <p>{{ edition.lead }}</p>
          <p class="edition-tools">{{ edition.tools }}</p>
        </li>
      </ul>
      <p class="desktop-more">Desktop 企业版是本地应用的授权版本，不等于 PinableWork。<a :href="withBase('/work')">了解团队协作 →</a></p>
      <details id="desktop-license" class="desktop-license">
        <summary>管理已有授权</summary>
        <p>在 PinableDesktop 打开「许可证管理」，可查看当前版本或输入已有许可证。下载和使用社区版不需要激活付费许可证。</p>
      </details>
    </section>
  </div>
</template>

<style scoped>
.desktop-overview { width: min(var(--pa-page-width), 100% - var(--pa-gutter)); margin: 0 auto; }
.desktop-section { padding-block: clamp(36px, 6vw, 80px); scroll-margin-top: 76px; }
.desktop-section + .desktop-section { border-top: 1px solid var(--vp-c-border); }
.desktop-overview .section-heading { margin-bottom: clamp(19px, 3vw, 34px); }
.desktop-overview .desktop-kicker { color: var(--vp-c-text-2); font: 500 .75rem/1.6 var(--vp-font-family-mono); letter-spacing: .055em; }
.desktop-overview h2 { border: 0; margin: 8px 0 12px; padding: 0; font-size: clamp(1.7rem, 4.6vw, 3rem); line-height: 1.18; letter-spacing: 0; text-wrap: balance; }
.desktop-overview h3 { margin: 7px 0 10px; font-size: 1.25rem; letter-spacing: 0; }
.desktop-overview p { margin: 0; color: var(--vp-c-text-2); line-height: 1.72; }
.section-heading > p:last-child { max-width: 41em; }
.desktop-shot { min-width: 0; margin: 0; overflow: hidden; border: 1px solid var(--vp-c-border); border-radius: var(--pa-radius-lg); background: var(--vp-c-bg-soft); box-shadow: var(--pa-shadow-lg); }
.desktop-shot figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; padding: 12px clamp(12px, 3vw, 24px); color: var(--vp-c-text-2); font-size: .8125rem; }
.desktop-shot a { display: block; }
.desktop-shot a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: -3px; }
.desktop-shot img { display: block; width: 100%; height: auto; border-top: 1px solid var(--vp-c-border); }
.desktop-overview .desktop-steps, .desktop-overview .desktop-editions {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  list-style: none; margin: clamp(18px, 4vw, 36px) 0 0; padding: 0;
  border: 1px solid var(--vp-c-border); border-radius: var(--pa-radius-lg);
}
.desktop-overview .desktop-steps li, .desktop-overview .desktop-editions li { margin: 0; min-width: 0; padding: clamp(16px, 3vw, 30px); }
.desktop-steps li + li, .desktop-editions li + li { border-left: 1px solid var(--vp-c-border); }
.desktop-overview .desktop-review { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: center; gap: clamp(24px, 4vw, 52px); }
.desktop-review .section-heading { margin: 0; }
.desktop-editions-heading { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 16px; }
.desktop-overview .desktop-purchase {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--vp-c-text-1);
  font-weight: 600;
}
.desktop-overview .edition-tools { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--vp-c-border); color: var(--vp-c-text-1); }
.desktop-overview .desktop-more { margin-top: 18px; font-size: .9rem; }
.desktop-overview a:not(.desktop-shot a) { text-underline-offset: 4px; }
.desktop-license { border-top: 1px solid var(--vp-c-border); margin-top: 24px; }
.desktop-license summary { width: fit-content; padding: 12px 0; cursor: pointer; }
.desktop-license > p { margin-bottom: 16px; }
@media (max-width: 720px) {
  .desktop-overview .desktop-steps, .desktop-overview .desktop-editions, .desktop-overview .desktop-review { grid-template-columns: minmax(0, 1fr); }
  .desktop-steps li + li, .desktop-editions li + li { border-left: 0; border-top: 1px solid var(--vp-c-border); }
}
</style>
