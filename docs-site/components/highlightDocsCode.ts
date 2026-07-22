import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import markdown from 'highlight.js/lib/languages/markdown'
import typescript from 'highlight.js/lib/languages/typescript'
import {
  findHyogenDirectiveMarks,
  findMustacheRegions,
} from './playground/editor/findHyogenRegions'

hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('hg', markdown)
hljs.registerLanguage('hyogen', markdown)

export type DocsHighlightLanguage = 'hg' | 'hyogen' | 'markdown' | 'javascript' | 'js' | 'typescript' | 'ts'

type DecoratedRange = {
  from: number
  to: number
  className: string
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function collectHyogenDecorations(source: string): DecoratedRange[] {
  const ranges: DecoratedRange[] = [
    ...findMustacheRegions(source).map((region) => ({
      from: region.from,
      to: region.to,
      className: 'hljs-hg-mustache',
    })),
    ...findHyogenDirectiveMarks(source).map((mark) => ({
      from: mark.from,
      to: mark.to,
      className: 'hljs-hg-directive',
    })),
  ]

  ranges.sort((a, b) => a.from - b.from || b.to - a.to)

  const filtered: DecoratedRange[] = []
  let cursor = 0
  for (const range of ranges) {
    if (range.from < cursor) continue
    filtered.push(range)
    cursor = range.to
  }
  return filtered
}

/** Markdown highlight for plain segments; falls back to escaped text on failure. */
function highlightMarkdownSegment(segment: string): string {
  if (!segment) return ''
  try {
    return hljs.highlight(segment, { language: 'markdown' }).value
  } catch {
    return escapeHtml(segment)
  }
}

/**
 * Markdown base highlight plus playground-like decorations for `{{ }}` and
 * `@hg` / `@endhg` / `@@` directive tokens.
 */
function highlightHyogenTemplate(source: string): string {
  const decorations = collectHyogenDecorations(source)
  if (decorations.length === 0) {
    return highlightMarkdownSegment(source)
  }

  let html = ''
  let cursor = 0
  for (const range of decorations) {
    if (cursor < range.from) {
      html += highlightMarkdownSegment(source.slice(cursor, range.from))
    }
    html += `<span class="${range.className}">${escapeHtml(source.slice(range.from, range.to))}</span>`
    cursor = range.to
  }
  if (cursor < source.length) {
    html += highlightMarkdownSegment(source.slice(cursor))
  }
  return html
}

/** Static highlight for docs examples (Playground uses the same hljs stack). */
export function highlightDocsCode(source: string, language: DocsHighlightLanguage = 'hg'): string {
  if (language === 'hg' || language === 'hyogen') {
    return highlightHyogenTemplate(source)
  }
  const lang = hljs.getLanguage(language) ? language : 'markdown'
  return hljs.highlight(source, { language: lang }).value
}
