<script setup lang="ts">
import { renderClient } from '@b4moss/hyogen-md/client'
import { highlightMarkdown } from './playground/preview/highlightMarkdown'
import { createDocsExampleLoader, docsCodeExamples } from './docsCodeExamples'

const props = defineProps<{
  preset: string
}>()

const example = computed(() => docsCodeExamples[props.preset])

if (!example.value) {
  throw createError({
    statusCode: 500,
    statusMessage: `Unknown docs code example: ${props.preset}`,
  })
}

const { data: output, error } = await useAsyncData(
  `docs-code-example-${props.preset}`,
  async () => {
    const definition = example.value!
    const result = await renderClient(definition.template, definition.context, {
      path: '/example.md',
      root: '/',
      loader: createDocsExampleLoader(definition.files),
    })
    return result.markdown.trim()
  },
)

if (error.value) throw error.value

const highlightedInput = computed(() =>
  // highlight.js escapes source text before adding its own markup.
  highlightMarkdown(example.value!.template),
)
</script>

<template>
  <figure class="docs-code-example">
    <div class="docs-code-example__pane">
      <figcaption>Input</figcaption>
      <pre><code class="hljs" v-html="highlightedInput" /></pre>
    </div>
    <div class="docs-code-example__pane">
      <figcaption>Output</figcaption>
      <pre><code>{{ output }}</code></pre>
    </div>
  </figure>
</template>
