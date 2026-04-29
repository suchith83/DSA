import { Link } from 'react-router-dom'
import { DocsLayout } from '@/components/DocsLayout'
import { chapters } from '@/lib/curriculum'

export function LearnIndex() {
  return (
    <DocsLayout>
      <article className="prose-lesson max-w-3xl">
        <h1>Curriculum</h1>
        <p className="text-fg-muted">
          Lessons are written to be read in order. Each chapter builds vocabulary the next
          one will assume.
        </p>

        {chapters.map((c) => (
          <section key={c.id} className="mt-10">
            <h2>{c.title}</h2>
            {c.description && <p className="text-fg-muted">{c.description}</p>}
            <ol className="mt-4 space-y-1">
              {c.lessons.map((l, i) => (
                <li key={l.slug}>
                  <span className="text-fg-subtle font-mono mr-2">{i + 1}.</span>
                  <Link to={`/learn/${l.slug}`}>{l.title}</Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </article>
    </DocsLayout>
  )
}
