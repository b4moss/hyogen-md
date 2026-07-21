<script setup lang="ts">
defineProps<{
  locale: 'en' | 'ja'
}>()

// Bind as a runtime string so Vite SSR does not rewrite this public URL into
// `virtual:public?...` (vite-node resolve returns 400 for that id).
const mastheadSrc = '/hyogen-md-masthead.png'
</script>

<template>
  <section class="home-hero">
    <img
      class="home-hero__masthead"
      :src="mastheadSrc"
      alt="hyogen.md — Markdown-first templating"
      width="1200"
      height="630"
    >
    <div class="home-hero__intro">
      <h2>{{ locale === 'ja' ? '構文をすぐに確認' : 'See the syntax in action' }}</h2>
      <NuxtLink to="/playground">
        {{ locale === 'ja' ? 'Playground で試す →' : 'Try it in the Playground →' }}
      </NuxtLink>
    </div>
    <DocsCodeExample preset="expressions" />
    <DocsCodeExample preset="hg-blocks" />
  </section>
</template>
