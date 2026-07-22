<script setup lang="ts">
const props = defineProps<{
  path: string
}>()

const { locale } = useDocsLocale()

const { data: surround } = await useAsyncData(
  () => `docs-surround-${locale.value}-${props.path}`,
  () => fetchDocsSurround(props.path, locale.value),
)

const prev = computed(() => surround.value?.[0] ?? null)
const next = computed(() => surround.value?.[1] ?? null)

const labels = computed(() =>
  locale.value === 'ja'
    ? { prev: '前へ', next: '次へ' }
    : { prev: 'Previous', next: 'Next' },
)
</script>

<template>
  <nav
    v-if="prev || next"
    class="docs-adjacent"
    aria-label="Page"
  >
    <NuxtLink
      v-if="prev"
      class="docs-adjacent__link docs-adjacent__link--prev"
      :to="prev._path!"
    >
      <span class="docs-adjacent__label">{{ labels.prev }}</span>
      <span class="docs-adjacent__title">{{ prev.title }}</span>
    </NuxtLink>
    <span
      v-else
      class="docs-adjacent__spacer"
    />
    <NuxtLink
      v-if="next"
      class="docs-adjacent__link docs-adjacent__link--next"
      :to="next._path!"
    >
      <span class="docs-adjacent__label">{{ labels.next }}</span>
      <span class="docs-adjacent__title">{{ next.title }}</span>
    </NuxtLink>
  </nav>
</template>
