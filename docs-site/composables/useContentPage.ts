const RESERVED_SEGMENTS = new Set(['playground'])

const SKIP_EXTENSIONS = /\.(?:webmanifest|js|map|ico|png|svg|json|txt|xml)$/i

/** Paths under `/ja` — used to keep EN/JA docs sequences separate for surround. */
const JA_PATH = /^\/ja(\/|$)/

export function isDocsContentSlug(slugParts: string[]): boolean {
  if (!slugParts.length) return false
  const joined = slugParts.join('/')
  if (RESERVED_SEGMENTS.has(slugParts[0]!)) return false
  if (SKIP_EXTENSIONS.test(joined)) return false
  if (slugParts.some((part) => part.includes('.'))) return false
  return true
}

/**
 * Map URL slug segments to Nuxt Content `_path`.
 * Numbered prefixes in filenames (`2.install.md`) are stripped from `_path`
 * by Content’s path-meta transformer, so callers keep using unprefixed slugs.
 */
export function slugToContentPath(slugParts: string[], locale: 'en' | 'ja'): string | null {
  if (!isDocsContentSlug(slugParts)) return null
  const suffix = `/${slugParts.join('/')}`
  return locale === 'ja' ? `/ja${suffix}` : suffix
}

export type DocsSurroundPage = {
  _path?: string
  title?: string
}

/** Previous/next among docs for one locale, ordered by numbered `_stem`. */
export function fetchDocsSurround(path: string, locale: 'en' | 'ja') {
  const query =
    locale === 'ja'
      ? queryContent('/ja')
      : queryContent().where({ _path: { $not: JA_PATH } })

  return query
    .where({ _partial: false })
    .only(['_path', 'title'])
    .findSurround(path) as Promise<[DocsSurroundPage | null, DocsSurroundPage | null]>
}
