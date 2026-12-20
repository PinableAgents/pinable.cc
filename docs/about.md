---
layout: page
title: Desktop
search: false
head:
  - - link
    - rel: canonical
      href: https://pinable.cc/desktop
---

<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'

const desktopPath = withBase('/desktop')
onMounted(() => window.location.replace(desktopPath + window.location.search + window.location.hash))
</script>

<p><a :href="desktopPath">前往 Desktop 产品页</a></p>
