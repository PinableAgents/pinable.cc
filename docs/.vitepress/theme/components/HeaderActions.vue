<script setup>
import { useData, withBase } from 'vitepress'

const { isDark } = useData()
</script>

<template>
  <div class="header-actions">
    <button
      type="button"
      class="header-theme"
      :aria-label="isDark ? '切换浅色主题' : '切换深色主题'"
      :title="isDark ? '切换浅色主题' : '切换深色主题'"
      @click="isDark = !isDark"
    >
      <svg class="header-theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g v-if="isDark" data-icon="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </g>
        <path v-else data-icon="moon" d="M20.95 12.93A9 9 0 1 1 11.07 3.05a7 7 0 0 0 9.88 9.88Z" />
      </svg>
    </button>
    <a class="header-download" :href="withBase('/downloads')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
      </svg>
      下载
    </a>
  </div>
</template>

<style scoped>
.header-actions {
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 8px;
}
.header-actions > * {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  border: 1px solid transparent;
  border-radius: var(--pa-radius);
  font-size: .875rem;
  line-height: 1;
  white-space: nowrap;
}
.header-theme {
  inline-size: 36px;
  flex: 0 0 36px;
  cursor: pointer;
  border-color: var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.header-theme:hover { border-color: var(--vp-c-text-3); }
.header-actions [aria-hidden] { width: 16px; height: 16px; }
.header-download {
  gap: 6px;
  padding: 0 12px;
  background: var(--vp-c-neutral);
  color: var(--vp-c-neutral-inverse);
}
.header-download:hover { background: var(--vp-c-text-1); }
.header-actions :focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
</style>
