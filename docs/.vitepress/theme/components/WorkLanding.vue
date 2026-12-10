<script setup>
import { ref } from 'vue'

const steps = [
  { id: 'pair', title: '配对设备', owner: 'PinableDesktop', name: '绑定团队项目', rows: [
    ['01', '获取配对码', '在 Work 选择要接入的团队项目'],
    ['02', '连接设备', '在 Desktop 输入配对码，选择本地根目录'],
    ['03', '运行连接探测', '确认能连通；连接通过不等于任务已执行'],
  ] },
  { id: 'repos', title: '同步仓库', owner: 'PinableWork', name: '按团队清单准备工作区', rows: [
    ['01', '定义仓库清单', 'Work 决定项目包含哪些仓库'],
    ['02', '选择本地根目录', 'Desktop 不需要手动填写每一个仓库'],
    ['03', '同步清单', '同步后在本机检查仓库及对应工作目录'],
  ] },
  { id: 'review', title: '交付验收', owner: '项目负责人', name: '从派单到验收回写 · 待验证', rows: [
    ['01', '团队派单', '在 Work 说明工作内容与交付要求'],
    ['02', '设备执行', 'Desktop 在本地工作区执行并整理交付证据'],
    ['03', '人工验收', '负责人检查变更、验证结果，再决定是否验收'],
  ] },
]
const selected = ref(0)
const pick = (index) => { selected.value = index }
function move(event, index) {
  const next = { ArrowLeft: (index + steps.length - 1) % steps.length, ArrowRight: (index + 1) % steps.length, Home: 0, End: steps.length - 1 }[event.key]
  if (next === undefined) return
  event.preventDefault()
  pick(next)
  event.currentTarget.parentElement.children[next].focus()
}
</script>

<template>
  <main class="work-landing">
    <section class="work-hero" aria-labelledby="work-heading">
      <a class="work-badge" href="#work-progress">PinableWork <span>企业版</span> <span aria-hidden="true">→</span></a>
      <h1 id="work-heading">团队派任务，<br class="work-break">人验收交付。</h1>
      <p>Work 管理团队项目与仓库。Desktop 在开发设备本地执行。<br class="work-break">交付是否合格，由项目负责人决定。</p>
      <div class="work-actions">
        <a href="#work-demo">查看协作流程 <span aria-hidden="true">→</span></a>
        <a href="/downloads">下载 PinableDesktop</a>
      </div>
    </section>

    <section id="work-demo" class="work-demo" aria-label="团队协作流程">
      <div class="work-tabs" role="tablist" aria-label="协作流程阶段">
        <button v-for="(step, i) in steps" :id="'work-tab-' + step.id" :key="step.id" type="button"
          role="tab" :aria-selected="selected === i" :aria-controls="'work-panel-' + step.id"
          :tabindex="selected === i ? 0 : -1" @click="pick(i)" @keydown="move($event, i)">{{ step.title }}</button>
      </div>
      <article v-for="(step, i) in steps" v-show="selected === i" :id="'work-panel-' + step.id" :key="step.id"
        class="work-panel" role="tabpanel" :aria-labelledby="'work-tab-' + step.id" tabindex="0">
        <div class="work-panel-bar"><strong>{{ step.owner }}</strong><span>流程演示 · 非实机画面</span></div>
        <div class="work-panel-content">
          <h2>{{ step.name }}</h2>
          <ol>
            <li v-for="[number, title, detail] in step.rows" :key="number">
              <span class="work-step-number">{{ number }}</span>
              <div><strong>{{ title }}</strong><p>{{ detail }}</p></div>
            </li>
          </ol>
        </div>
      </article>
    </section>

    <section id="work-progress" class="work-progress" aria-labelledby="work-progress-title">
      <h2 id="work-progress-title">接入进度</h2>
      <div class="work-progress-grid">
        <article><span>可以验证</span><h3>设备接入与仓库同步</h3><p>支持设备配对、仓库清单同步和连接探测。探测通过只说明连接正常。</p></article>
        <article><span>仍在验证</span><h3>团队派单到验收回写</h3><p>Work 派单 → Desktop 本地执行 → 人工验收 → 结果回写 Work。暂不作为已上线的一键流程。</p></article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.work-landing { width: min(var(--pa-page-width), 100% - var(--pa-gutter)); margin: 0 auto; }
.work-hero { padding: clamp(50px, 6vw, 84px) 0 48px; text-align: center; }
.work-badge {
  display: inline-flex; align-items: center; gap: 9px; min-height: 32px; padding: 0 13px;
  border: 1px solid var(--vp-c-border); border-radius: 999px; font-size: .82rem; color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}
.work-badge span:first-child { color: var(--vp-c-text-1); }
.work-hero h1 {
  margin: 22px 0 15px; font-size: clamp(2.35rem, 6vw, 4.4rem);
  line-height: 1.13; font-weight: 670; color: var(--vp-c-text-1); text-wrap: balance;
}
.work-hero p { color: var(--vp-c-text-2); font-size: clamp(.95rem, 2vw, 1.13rem); line-height: 1.7; }
.work-break { display: none; }
.work-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-top: 25px; }
.work-actions a {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 44px; padding: 0 16px;
  border: 1px solid var(--vp-c-border); border-radius: 8px; color: var(--vp-c-text-1); font-size: .88rem;
}
.work-actions a:first-child { background: var(--vp-c-neutral); color: var(--vp-c-neutral-inverse); border-color: var(--vp-c-neutral); }
.work-actions a:hover, .work-badge:hover { border-color: var(--vp-c-text-2); }
.work-demo { scroll-margin-top: 82px; }
.work-tabs { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; }
.work-tabs button {
  min-height: 44px; padding: 0 15px; border-radius: 7px; color: var(--vp-c-text-2); cursor: pointer; font-size: .9rem;
}
.work-tabs button:hover, .work-tabs button[aria-selected='true'] { color: var(--vp-c-text-1); background: var(--vp-c-bg-soft); }
.work-panel { border: 1px solid var(--vp-c-border); border-radius: 14px; background: var(--vp-c-bg-alt); overflow: hidden; }
.work-panel-bar {
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 15px clamp(16px, 4vw, 26px);
  border-bottom: 1px solid var(--vp-c-border); color: var(--vp-c-text-2); font-size: .79rem;
}
.work-panel-bar strong { color: var(--vp-c-text-1); }
.work-panel-content { width: min(100%, 730px); margin: auto; padding: clamp(24px, 5vw, 52px); }
.work-panel h2 { margin: 0 0 17px; font-size: clamp(1.25rem, 3vw, 1.8rem); line-height: 1.3; font-weight: 620; }
.work-panel ol { list-style: none; margin: 0; padding: 0; }
.work-panel li { display: flex; gap: 14px; padding: 14px 0; border-top: 1px solid var(--vp-c-border); }
.work-panel li p { color: var(--vp-c-text-2); font-size: .9rem; }
.work-step-number { padding-top: 2px; color: var(--vp-c-text-2); font: 500 .78rem/1.8 var(--vp-font-family-mono); }
.work-progress { padding: 66px 0; scroll-margin-top: 75px; }
.work-progress h2 { margin: 0 0 17px; font-size: clamp(1.5rem, 4vw, 2.15rem); font-weight: 640; }
.work-progress-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.work-progress-grid article { padding: clamp(16px, 3vw, 26px); border: 1px solid var(--vp-c-border); border-radius: 10px; }
.work-progress-grid article span { color: var(--vp-c-text-2); font-size: .82rem; }
.work-progress-grid article h3 { margin: 6px 0; font-size: 1.05rem; font-weight: 620; }
.work-progress-grid article p { color: var(--vp-c-text-2); font-size: .9rem; }
@media (max-width: 610px) {
  .work-break { display: block; }
  .work-hero { padding-bottom: 34px; }
  .work-progress { padding: 42px 0; }
  .work-progress-grid { grid-template-columns: 1fr; }
}
</style>
