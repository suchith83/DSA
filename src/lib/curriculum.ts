import type { ComponentType } from 'react'

// Eagerly import all .mdx lessons. Vite resolves these at build time.
const modules = import.meta.glob<{ default: ComponentType; frontmatter?: Record<string, unknown> }>(
  '../content/**/*.mdx',
  { eager: true },
)

export type Lesson = {
  slug: string // e.g. "foundations/01-what-is-a-computer"
  title: string
  chapter: string
  chapterTitle: string
  order: number
  Component: ComponentType
  /** Optional one-level nested sub-lessons (e.g., a problem set under a topic). */
  subLessons?: Lesson[]
}

export type Chapter = {
  id: string
  title: string
  description?: string
  /** Single character or short emoji-style marker rendered before the chapter title. */
  glyph?: string
  lessons: Lesson[]
}

const CHAPTER_TITLES: Record<string, string> = {
  foundations: 'Foundations',
  arrays: 'Arrays',
  'linked-lists': 'Linked Lists',
}

const CHAPTER_DESCRIPTIONS: Record<string, string> = {
  foundations: 'Start here. Computers, software, and why DSA matters.',
  arrays: 'The most important data structure to truly understand. Patterns that show up everywhere.',
}

const CHAPTER_GLYPHS: Record<string, string> = {
  foundations: '0',
  arrays: '1',
  'linked-lists': '2',
}

const CHAPTER_ORDER = ['foundations', 'arrays', 'linked-lists']

function parseModulePath(filePath: string): { chapter: string; file: string } {
  // filePath like "../content/foundations/01-what-is-a-computer.mdx"
  const match = filePath.match(/\.\.\/content\/([^/]+)\/(.+)\.mdx$/)
  if (!match) throw new Error(`Unexpected MDX path: ${filePath}`)
  return { chapter: match[1], file: match[2] }
}

function buildLessons(): Lesson[] {
  const lessons: Lesson[] = []
  for (const [path, mod] of Object.entries(modules)) {
    const { chapter, file } = parseModulePath(path)
    const fm = mod.frontmatter ?? {}
    const orderMatch = file.match(/^(\d+)/)
    const order = orderMatch ? parseInt(orderMatch[1], 10) : 999
    lessons.push({
      slug: `${chapter}/${file}`,
      title: (fm.title as string) ?? file,
      chapter,
      chapterTitle: CHAPTER_TITLES[chapter] ?? chapter,
      order,
      Component: mod.default,
    })
  }
  return lessons
}

const allLessons = buildLessons()

export const chapters: Chapter[] = CHAPTER_ORDER.flatMap((id) => {
  const chapterLessons = allLessons
    .filter((l) => l.chapter === id)
    .sort((a, b) => a.order - b.order)
  if (chapterLessons.length === 0) return []
  const chapter: Chapter = {
    id,
    title: CHAPTER_TITLES[id] ?? id,
    description: CHAPTER_DESCRIPTIONS[id],
    glyph: CHAPTER_GLYPHS[id],
    lessons: chapterLessons,
  }
  return [chapter]
})

export const lessonsBySlug: Record<string, Lesson> = Object.fromEntries(
  allLessons.map((l) => [l.slug, l]),
)

export const orderedLessons: Lesson[] = chapters.flatMap((c) => c.lessons)

export function getLesson(slug: string): Lesson | undefined {
  return lessonsBySlug[slug]
}

export function getNeighbors(slug: string): { prev?: Lesson; next?: Lesson } {
  const idx = orderedLessons.findIndex((l) => l.slug === slug)
  if (idx === -1) return {}
  return {
    prev: idx > 0 ? orderedLessons[idx - 1] : undefined,
    next: idx < orderedLessons.length - 1 ? orderedLessons[idx + 1] : undefined,
  }
}

export const firstLesson = orderedLessons[0]
