import { Link } from 'react-router-dom'
import { firstLesson, chapters } from '@/lib/curriculum'
import { ThemeToggle } from '@/components/ThemeToggle'

export function Landing() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl flex h-14 items-center justify-between px-6">
          <Link to="/" className="font-mono font-bold text-accent text-lg">
            [DSA]
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/learn" className="text-sm text-fg-muted hover:text-fg">
              Curriculum
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
          Learn DSA the way it
          <br />
          <span className="text-accent">actually clicks.</span>
        </h1>
        <p className="mt-6 text-lg text-fg-muted leading-relaxed">
          A practical Data Structures and Algorithms course for working software engineers.
          Step-through visualizations, runnable Python, Java side-by-side. No fluff.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {firstLesson && (
            <Link
              to={`/learn/${firstLesson.slug}`}
              className="rounded-md bg-accent text-white px-5 py-2.5 font-medium hover:bg-accent-muted"
            >
              Start learning →
            </Link>
          )}
          <Link
            to="/learn"
            className="rounded-md border border-border px-5 py-2.5 font-medium hover:bg-bg-subtle"
          >
            Browse curriculum
          </Link>
        </div>

        <section className="mt-20">
          <h2 className="text-xs uppercase tracking-wider text-fg-subtle font-semibold mb-4">
            What's inside
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Feature title="Step-through visualizations">
              See arrays, lists, recursion, and trees animate as you click. Memory layout you
              can poke at, not slides you stare at.
            </Feature>
            <Feature title="Runnable Python in the browser">
              Edit the code, hit Run. No setup, no installs. Powered by Pyodide.
            </Feature>
            <Feature title="Python ↔ Java toggle">
              Every code block flips between the two. Pick whichever language you think in.
            </Feature>
            <Feature title="Built for builders, not interviews">
              Pattern recognition, not problem memorization. The vocabulary stays with you.
            </Feature>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-xs uppercase tracking-wider text-fg-subtle font-semibold mb-4">
            Curriculum so far
          </h2>
          <ul className="divide-y divide-border-subtle border border-border-subtle rounded-md overflow-hidden">
            {chapters.map((c) => (
              <li key={c.id} className="px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-fg-subtle">
                    {c.description ?? `${c.lessons.length} lessons`}
                  </div>
                </div>
                <Link
                  to={`/learn/${c.lessons[0].slug}`}
                  className="text-sm text-accent hover:text-accent-muted"
                >
                  Start →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border mt-20">
        <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-fg-subtle">
          A custom course site, built with Vite + React + MDX.
        </div>
      </footer>
    </div>
  )
}

function Feature({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border-subtle p-4">
      <div className="font-semibold mb-1">{title}</div>
      <div className="text-sm text-fg-muted">{children}</div>
    </div>
  )
}
