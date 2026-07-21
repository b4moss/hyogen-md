import type { HyogenContext, Loader } from '@b4moss/hyogen-md/client'

export type DocsCodeExampleDefinition = {
  template: string
  context?: HyogenContext
  files?: Record<string, string>
}

export const docsCodeExamples: Record<string, DocsCodeExampleDefinition> = {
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
