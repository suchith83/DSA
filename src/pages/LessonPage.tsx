import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { DocsLayout } from '@/components/DocsLayout'
import { TableOfContents } from '@/components/TableOfContents'
import { chapters, getLesson, getNeighbors } from '@/lib/curriculum'

export function LessonPage() {
  const params = useParams()
  // The slug param captures the rest of the URL, e.g. "foundations/05-the-array"
  const slug = params['*'] ?? ''
  const lesson = getLesson(slug)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!lesson) {
    return <Navigate to="/learn" replace />
  }

  const { Component } = lesson
  const { prev, next } = getNeighbors(slug)

  return (
    <DocsLayout rightRail={<TableOfContents contentSelector="#lesson-content" key={slug} />}>
      <article id="lesson-content" className="prose-lesson max-w-4xl">
        <ChapterPill chapter={lesson.chapter} title={lesson.chapterTitle} />
        <Component />
      </article>

      <nav className="max-w-4xl mt-16 pt-6 border-t border-border-subtle flex items-center justify-between gap-4">
        {prev ? (
          <Link
            to={`/learn/${prev.slug}`}
            className="group flex-1 rounded-md border border-border-subtle p-3 hover:bg-bg-subtle"
          >
            <div className="text-xs text-fg-subtle">← Previous</div>
            <div className="text-sm font-medium group-hover:text-accent">{prev.title}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {next ? (
          <Link
            to={`/learn/${next.slug}`}
            className="group flex-1 rounded-md border border-border-subtle p-3 hover:bg-bg-subtle text-right"
          >
            <div className="text-xs text-fg-subtle">Next →</div>
            <div className="text-sm font-medium group-hover:text-accent">{next.title}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </nav>
    </DocsLayout>
  )
}

function ChapterPill({ chapter, title }: { chapter: string; title: string }) {
  const c = chapters.find((ch) => ch.id === chapter)
  return (
    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-subtle/60 px-2.5 py-1 text-xs text-fg-muted">
      {c?.glyph && (
        <span className="font-mono font-semibold text-fg-subtle">{c.glyph}</span>
      )}
      <span className="uppercase tracking-wider font-semibold">{title}</span>
    </div>
  )
}
