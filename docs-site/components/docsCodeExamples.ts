import type { HyogenContext, Loader } from '@b4moss/hyogen-md/client'

export type DocsCodeExampleDefinition = {
  template: string
  context?: HyogenContext
  files?: Record<string, string>
}

export const docsCodeExamples: Record<string, DocsCodeExampleDefinition> = {
  // Home / overview
  expressions: {
    template: 'Hello {{ name }}!\n\nTheme: {{ isNight ? "Dark" : "Light" }}',
    context: { name: 'Aki', isNight: true },
  },
  'hg-blocks': {
    template: '<!--@hg\nconst greeting = "Hello"\n@endhg-->\n\n{{ greeting }}, hyogen.md!',
  },
  includes: {
    template: '<!--@hg\ninclude ./partials/greeting.md\n@endhg-->',
    context: { name: 'Aki' },
    files: {
      '/partials/greeting.md': '# Welcome\n\nHello {{ name }}!',
    },
  },
  'control-flow': {
    template: `<!--@hg
const isNight = true
@endhg-->
<!--@hg
if isNight
@endhg-->
The moon is shining.
<!--@hg
else
@endhg-->
The sun is shining.
<!--@hg
endif
@endhg-->`,
  },

  // Expressions
  'expr-hello': {
    template: 'Hello {{ name }}!',
    context: { name: 'Aki' },
  },
  'expr-member': {
    template: '{{ user.name }}\n{{ user.city }}',
    context: {
      user: { name: 'Aki', city: 'Osaka' },
    },
  },
  'expr-pipe': {
    template: '{{ title | "Untitled" }}\n{{ count | 0 }}',
    context: { title: '', count: undefined },
  },
  'expr-ternary': {
    template: '{{ isNight ? "Dark" : "Light" }}',
    context: { isNight: true },
  },
  'expr-component': {
    template: `<!--@hg
component ./city-item.md as cityItem
@endhg-->

{{ cityItem({ city: "Osaka", population: 2825000 }) }}`,
    files: {
      '/city-item.md':
        '---\nprops:\n  city:\n    type: string\n  population:\n    type: number\n---\n\nName: {{ city }} / Population: {{ population.toLocaleString("en-US") }}',
    },
  },
  'expr-ja-demo': {
    template: `<!--@hg
const isNight = false
@endhg-->

# Light Status

- {{ isNight ? "Dark" : "Shine" }}`,
  },
  'expr-ja-vars': {
    template: `# Hello {{ name }}

- {{ object.animal }} is {{ object.state }}
- {{ color | "transparent" }}`,
    context: {
      name: 'Aki',
      object: { animal: 'cat', state: 'sleeping' },
      color: '',
    },
  },
  'expr-ja-pipe': {
    template: '{{ title | "hardcoded title" }}',
    context: { title: '' },
  },

  // Hyogen blocks
  'hg-standard': {
    template: `<!--
@hg
const greeting = "hello"
@endhg
-->

{{ greeting }}`,
  },
  'hg-compact': {
    template: `<!--@hg
const x = 1
@endhg-->

Value: {{ x }}`,
  },
  'hg-oneline': {
    template: '<!--@hg /* one-line block */ const n = 2 @endhg-->\n\n{{ n }}',
  },
  'hg-short-include': {
    template: '<!--@@\ninclude ./partials/header.md\n@@-->',
    files: {
      '/partials/header.md': '# Header\n\nIncluded via @@',
    },
  },
  'hg-short-oneline': {
    template: '<!--@@ include ./partials/footer.md @@-->',
    files: {
      '/partials/footer.md': 'Footer line',
    },
  },
  'hg-comments': {
    template: `<!--
@hg
const ready = true
// line comment
/* block comment */
@endhg
-->

Ready: {{ ready }}`,
  },
  'hg-ja-include': {
    template: `<!--
@hg
include ./components/description.md
@endhg
-->`,
    files: {
      '/components/description.md': 'Description from include.',
    },
  },
  'hg-ja-short': {
    template: `<!--@@
include ./components/description.md
@@-->`,
    files: {
      '/components/description.md': 'Description from include.',
    },
  },
  'hg-ja-title': {
    template: `<!--@hg
const title = "Hello"
@endhg-->

# {{ title }}`,
  },
  'hg-ja-oneline-comment': {
    template: '<!--@hg /* ブロックコメントなら同一行でも OK */ const ok = true @endhg-->\n\n{{ ok }}',
  },
  'hg-ja-short-oneline': {
    template: '<!--@@ /* ワンライナー */ const ok = 1 @@-->\n\n{{ ok }}',
  },

  // Includes
  'inc-basic': {
    template: `<!--
@hg
include ./partials/description.md
@endhg
-->`,
    files: {
      '/partials/description.md': 'Inlined description.',
    },
  },
  'inc-component': {
    template: `<!--
@hg
component city-item.md as cityItem
@endhg
-->

- {{ cityItem({ city: "Osaka", population: 2825000 }) }}
- {{ cityItem({ city: "Kobe", population: 1490000 }) }}`,
    files: {
      '/city-item.md':
        '---\nprops:\n  city:\n    type: string\n  population:\n    type: number\n---\n\nName: {{ city }} / Population: {{ population.toLocaleString("en-US") }}',
    },
  },
  'inc-component-file': {
    template: `---
props:
  city:
    type: string
  population:
    type: number
---

Name: {{ city }} / Population: {{ population.toLocaleString('en-US') }}`,
    context: { city: 'Osaka', population: 2825000 },
  },
  'inc-each': {
    template: `<!--
@hg
component city-item.md as cityItem
@endhg
-->
<!--
@hg
const cities = [{ name: "Osaka", population: 2825000 }, { name: "Kobe", population: 1490000 }]
@endhg
-->

<!--
@hg
each item in cities
@endhg
-->
- {{ cityItem({ city: item.name, population: item.population }) }}
<!--
@hg
endeach
@endhg
-->`,
    files: {
      '/city-item.md':
        '---\nprops:\n  city:\n    type: string\n  population:\n    type: number\n---\n\nName: {{ city }} / Population: {{ population.toLocaleString("en-US") }}',
    },
  },
  'inc-extend': {
    template: `<!--
@hg
extend layout.md
const title = "My Page"
@endhg
-->

<!--
@hg
block contents
@endhg
-->

Overridden body.

<!--
@hg
endblock
@endhg
-->`,
    files: {
      '/layout.md': `# {{ title }}

<!--
@hg
block contents
@endhg
-->

Default body text.

<!--
@hg
endblock
@endhg
-->`,
    },
  },
  'inc-ja-basic': {
    template: `<!--
@hg
include ./components/description.md
@endhg
-->`,
    files: {
      '/components/description.md': '説明テキストです。',
    },
  },
  'inc-ja-register': {
    template: `<!--@hg
component city-item.md as cityItem
@endhg-->

- {{ cityItem({ city: "Osaka", population: 2825000 }) }}`,
    files: {
      '/city-item.md':
        '---\nprops:\n  city:\n    type: string\n  population:\n    type: number\n---\n\nName: {{ city }} / Population: {{ population.toLocaleString("ja-JP") }}',
    },
  },
  'inc-ja-component-file': {
    template: `---
props:
  city:
    type: string
  population:
    type: number
---

Name: {{ city }} / Population: {{ population.toLocaleString('ja-JP') }}`,
    context: { city: 'Osaka', population: 2825000 },
  },
  'inc-ja-each': {
    template: `<!--@hg
component city-item.md as cityItem
@endhg-->
<!--@hg
const cities = [{ name: "Osaka", population: 2825000 }, { name: "Kobe", population: 1490000 }]
@endhg-->

<!--@hg
each item in cities
@endhg-->
- {{ cityItem({ city: item.name, population: item.population }) }}
<!--@hg
endeach
@endhg-->`,
    files: {
      '/city-item.md':
        '---\nprops:\n  city:\n    type: string\n  population:\n    type: number\n---\n\nName: {{ city }} / Population: {{ population.toLocaleString("ja-JP") }}',
    },
  },
  'inc-ja-extend': {
    template: `<!--
@hg
extend layout.md
const title = "My Page"
const description = "A sample page"
@endhg
-->

<!--
@hg
block contents
@endhg-->

Custom page content.

<!--
@hg
endblock
@endhg
-->`,
    files: {
      '/layout.md': `# {{ title }}

{{ description }}

<!--
@hg
block contents
@endhg-->

Default contents here.

<!--
@hg
endblock
@endhg
-->

---

Copyright example LLC.`,
    },
  },

  // Control flow
  'cf-if-else': {
    template: `<!--
@hg
const isNight = true
@endhg
-->

<!--
@hg
if isNight
@endhg
-->
I can see the full moon.
<!--
@hg
else
@endhg
-->
I can see the shiny sun.
<!--
@hg
endif
@endhg
-->`,
  },
  'cf-else-if': {
    template: `<!--
@hg
const score = 75
@endhg
-->
<!--
@hg
if score >= 90
@endhg
-->
Grade A.
<!--
@hg
else if score >= 60
@endhg
-->
Grade B.
<!--
@hg
else
@endhg
-->
Grade C.
<!--
@hg
endif
@endhg
-->`,
  },
  'cf-each': {
    template: `<!--
@hg
const fruits = ["apple", "banana", "orange"]
@endhg
-->

<!--
@hg
each item in fruits
@endhg
-->
- {{ item }}
<!--
@hg
endeach
@endhg
-->`,
  },
  'cf-each-objects': {
    template: `<!--
@hg
const data = [
  { key: "a", value: 1 },
  { key: "b", value: 2 },
]
@endhg
-->

<!--
@hg
each item in data
@endhg
-->

- {{ item.key }} is {{ item.value }}

<!--
@hg
endeach
@endhg
-->`,
  },
  'cf-for': {
    template: `<!--
@hg
let total = 0
for (let i = 0; i < 3; i++) {
  total = total + i
}
@endhg
-->

Total: {{ total }}`,
  },
  'cf-ternary': {
    template: '{{ isNight ? "Dark" : "Light" }}',
    context: { isNight: false },
  },
  'cf-ja-if': {
    template: `<!--
@hg
const isNight = true
@endhg
-->

# Light Status

Night is {{ isNight }}.
<!--
@hg
if isNight
@endhg-->
I can see the full moon.
<!--
@hg
else
@endhg-->
I can see the shiny sun.
<!--
@hg
endif
@endhg
-->`,
  },
  'cf-ja-each': {
    template: `<!--
@hg
const data = ["apple", "banana", "orange"]
@endhg
-->

# Fruits

<!--
@hg
each item in data
@endhg
-->
- {{ item }}
<!--
@hg
endeach
@endhg
-->`,
  },
}

export function createDocsExampleLoader(files: Record<string, string> = {}): Loader {
  return async (path) => {
    const normalized = path.replaceAll('\\', '/')
    const entry = Object.entries(files).find(
      ([fixturePath]) => normalized === fixturePath || normalized.endsWith(fixturePath),
    )
    if (!entry) throw new Error(`Docs example fixture not found: ${path}`)
    return entry[1]
  }
}

export function resolveDocsCodeExample(
  preset: string | undefined,
  inline: Partial<DocsCodeExampleDefinition>,
): DocsCodeExampleDefinition {
  const fromPreset = preset ? docsCodeExamples[preset] : undefined
  if (preset && !fromPreset) {
    throw new Error(`Unknown docs code example: ${preset}`)
  }
  const template = inline.template ?? fromPreset?.template
  if (!template) {
    throw new Error('Docs code example requires preset or template')
  }
  return {
    template,
    context: inline.context ?? fromPreset?.context,
    files: inline.files ?? fromPreset?.files,
  }
}
