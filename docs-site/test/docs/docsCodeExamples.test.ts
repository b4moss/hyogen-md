import { describe, expect, it } from 'vitest'
import { renderClient } from '@b4moss/hyogen-md/client'
import {
  createDocsExampleLoader,
  docsCodeExamples,
} from '../../components/docsCodeExamples'

describe('docsCodeExamples presets', () => {
  for (const [preset, definition] of Object.entries(docsCodeExamples)) {
    it(`renders ${preset}`, async () => {
      const result = await renderClient(definition.template, definition.context, {
        path: '/example.md',
        root: '/',
        loader: createDocsExampleLoader(definition.files),
      })
      expect(typeof result.markdown).toBe('string')
    })
  }
})
