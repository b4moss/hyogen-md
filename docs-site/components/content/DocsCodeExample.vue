<script setup lang="ts">
import { renderClient } from '@b4moss/hyogen-md/client'
import type { HyogenContext } from '@b4moss/hyogen-md/client'
import {
  createDocsExampleLoader,
  resolveDocsCodeExample,
} from '../docsCodeExamples'
import { highlightDocsCode } from '../highlightDocsCode'

const props = defineProps<{
  preset?: string
  template?: string
  context?: HyogenContext
  files?: Record<string, string>
}>()

const exampleId = useId()

const definition = computed(() =>
  resolveDocsCodeExample(props.preset, {
    template: props.template,
    context: props.context,
    files: props.files,
  }),
)

const { data: output, error } = await useAsyncData(
  `docs-code-example-${exampleId}`,
  async () => {
    const def = definition.value
    const result = await renderClient(def.template, def.context, {
      path: '/example.md',
      root: '/',
      loader: createDocsExampleLoader(def.files),
    })
    return result.markdown.trim()
  },
)

if (error.value) throw error.value

const highlightedInput = computed(() =>
  // highlight.js escapes source text before adding its own markup.
  highlightDocsCode(definition.value.template, 'hg'),
)

const highlightedOutput = computed(() =>
  output.value != null ? highlightDocsCode(output.value, 'markdown') : '',
)
</script>

<template>
  <figure class="docs-code-example">
    <div class="docs-code-example__pane">
      <figcaption>Input</figcaption>
      <pre class="docs-code-example__pre"><code
        class="hljs language-hg"
        v-html="highlightedInput"
      /></pre>
    </div>
    <div class="docs-code-example__pane">
      <figcaption>Output</figcaption>
      <pre class="docs-code-example__pre"><code
        class="hljs language-markdown"
        v-html="highlightedOutput"
      /></pre>
    </div>
  </figure>
</template>
