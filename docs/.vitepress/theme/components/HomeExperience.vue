<template>
  <div class="product-home">
    <section id="capabilities" class="product-section" aria-labelledby="desktop-title">
      <figure class="product-evidence">
        <div class="product-evidence-bar">
          <span class="product-label">PINABLEDESKTOP</span>
          <span>工作流与任务</span>
        </div>
        <img
          src="/assets/functions/4-workflow-tasks.png"
          alt="PinableDesktop 历史版本的工作流任务界面，包含任务列表和执行操作"
          fetchpriority="high"
        >
        <figcaption>PinableDesktop 工作流实机截图 · 界面以下载版本为准</figcaption>
      </figure>

      <div class="product-intro">
        <span class="product-label">01 / 个人研发</span>
        <h2 id="desktop-title">从本地任务，到可检查的结果</h2>
      </div>
      <ol class="product-steps" aria-label="PinableDesktop 个人研发流程">
        <li><strong>01</strong><h3>发起任务</h3><p>选择本地工作目录、执行引擎和模型，写清要做什么。</p></li>
        <li><strong>02</strong><h3>跟进执行</h3><p>在终端查看进度，遇到需要判断的操作再介入。</p></li>
        <li><strong>03</strong><h3>检查结果</h3><p>查看 Git 变更和执行记录，由你决定是否提交。</p></li>
      </ol>
      <a class="product-link" href="/about">查看 Desktop 功能 <span aria-hidden="true">↗</span></a>
    </section>

    <section class="product-section product-work" aria-labelledby="work-title">
      <div>
        <span class="product-label">02 / 团队研发</span>
        <h2 id="work-title">PinableWork</h2>
        <p>企业版协作入口。Work 管项目和仓库，Desktop 在开发设备执行，人对交付负责。</p>
        <a class="product-link" href="/work">了解 Work 企业版 <span aria-hidden="true">↗</span></a>
      </div>
      <dl class="product-boundaries">
        <div><dt>Work · 团队</dt><dd>定义项目、仓库和交付要求。</dd></div>
        <div><dt>Desktop · 执行</dt><dd>绑定本地根目录，按团队清单管理工作区。</dd></div>
        <div><dt>人 · 验收</dt><dd>团队派单到人工验收回写仍在验证，不作为已上线的一键流程。</dd></div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.product-home {
  width: min(var(--pa-page-width), 100% - var(--pa-gutter));
  margin: 0 auto;
}
.product-section { padding: 34px 0 70px; scroll-margin-top: 85px; }
.product-evidence {
  margin: 0;
  overflow: hidden;
  border-radius: var(--pa-radius-lg);
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
}
.product-evidence-bar {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding: 14px clamp(12px, 3vw, 24px);
  font-size: .875rem;
  color: var(--vp-c-text-2);
}
.product-evidence img { display: block; width: 100%; height: auto; }
.product-evidence figcaption {
  padding: 10px clamp(12px, 3vw, 24px);
  color: var(--vp-c-text-2);
  font-size: .8125rem;
}
.product-label {
  color: var(--vp-c-text-2);
  font: 500 .75rem/1.6 var(--vp-font-family-mono);
  letter-spacing: .065em;
}
.product-intro { margin-top: 58px; }
.product-home h2 {
  border: 0;
  padding: 0;
  margin: 9px 0 18px;
  font-size: clamp(1.65rem, 4vw, 2.6rem);
  line-height: 1.2;
  letter-spacing: 0;
  text-wrap: balance;
}
.product-home h3 { margin: 7px 0; font-size: 1.125rem; }
.product-home p, .product-boundaries dd { margin: 0; color: var(--vp-c-text-2); line-height: 1.7; }
.product-home .product-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--vp-c-border);
  border-radius: var(--pa-radius-lg);
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
}
.product-home .product-steps li { margin: 0; padding: clamp(16px, 3vw, 30px); }
.product-steps li + li { border-left: 1px solid var(--vp-c-border); }
.product-steps strong { color: var(--vp-c-text-2); font: 500 .8rem var(--vp-font-family-mono); }
.product-home .product-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin-top: 14px;
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-underline-offset: 4px;
}
.product-work {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(20px, 8vw, 110px);
  border-top: 1px solid var(--vp-c-border);
  padding-top: 64px;
}
.product-boundaries { margin: 0; }
.product-boundaries div { border-top: 1px solid var(--vp-c-border); padding: 12px 0; }
.product-boundaries dt { color: var(--vp-c-text-1); font-weight: 600; margin-bottom: 4px; }
@media (max-width: 720px) {
  .product-home .product-steps, .product-work { grid-template-columns: 1fr; }
  .product-steps li + li { border-left: 0; border-top: 1px solid var(--vp-c-border); }
  .product-section { padding-bottom: 42px; }
  .product-intro { margin-top: 38px; }
  .product-work { padding-top: 38px; }
}
</style>
