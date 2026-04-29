import { createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'

let highlighterPromise: Promise<HighlighterCore> | null = null

export function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [
        import('@shikijs/themes/github-dark'),
        import('@shikijs/themes/github-light'),
      ],
      langs: [
        import('@shikijs/langs/python'),
        import('@shikijs/langs/java'),
        import('@shikijs/langs/javascript'),
        import('@shikijs/langs/typescript'),
        import('@shikijs/langs/bash'),
        import('@shikijs/langs/json'),
      ],
      engine: createOnigurumaEngine(import('shiki/wasm')),
    })
  }
  return highlighterPromise
}

export async function highlight(
  code: string,
  lang: string,
): Promise<{ dark: string; light: string }> {
  const hl = await getHighlighter()
  const loaded = hl.getLoadedLanguages() as string[]
  const safe = loaded.includes(lang) ? lang : 'text'
  const dark = hl.codeToHtml(code, { lang: safe, theme: 'github-dark' })
  const light = hl.codeToHtml(code, { lang: safe, theme: 'github-light' })
  return { dark, light }
}
