<script setup lang="ts">
const props = defineProps({
  code: {
    type: String,
    default: '',
  },
  language: {
    type: String,
    default: null as string | null,
  },
  filename: {
    type: String,
    default: null as string | null,
  },
  highlights: {
    type: Array as () => number[],
    default: () => [],
  },
  meta: {
    type: String,
    default: null as string | null,
  },
  class: {
    type: String,
    default: null as string | null,
  },
})

const examplePreset = computed(() => {
  if (props.language !== 'hg-example') return null
  const preset = props.code.trim().split(/\s+/)[0]
  return preset || null
})
</script>

<template>
  <DocsCodeExample
    v-if="examplePreset"
    :preset="examplePreset"
  />
  <pre
    v-else
    :class="props.class"
  ><slot /></pre>
</template>

<style>
pre code .line {
  display: block;
}
</style>
