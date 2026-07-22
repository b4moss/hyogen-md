<script setup lang="ts">
definePageMeta({ layout: 'default' })

const { data: page } = await useAsyncData('docs-en-index', () =>
  queryContent('/').findOne(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <article
    v-if="page"
    class="docs-content"
  >
    <HomeHero locale="en" />
    <ContentRenderer :value="page" />
    <DocsAdjacentNav path="/" />
  </article>
</template>
