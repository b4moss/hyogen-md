import { describe, expect, it } from 'vitest'
import { highlightDocsCode } from '../../components/highlightDocsCode'

describe('highlightDocsCode', () => {
  it('decorates mustache expressions in hg templates', () => {
    const html = highlightDocsCode('Hello {{ name }}!', 'hg')
    expect(html).toContain('hljs-hg-mustache')
    expect(html).toContain('{{ name }}')
  })

  it('decorates @hg directive tokens', () => {
    const html = highlightDocsCode('<!--@hg\nconst x = 1\n@endhg-->\n\n{{ x }}', 'hg')
    expect(html).toContain('hljs-hg-directive')
    expect(html).toContain('hljs-hg-mustache')
  })

  it('highlights markdown output with hljs classes', () => {
    const html = highlightDocsCode('# Title\n\n- item', 'markdown')
    expect(html).toContain('hljs-')
  })
})
