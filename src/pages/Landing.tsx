import { Link } from 'react-router-dom'
import { firstLesson, chapters, orderedLessons } from '@/lib/curriculum'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Logo } from '@/components/Logo'
import { ArrayViz } from '@/visualizations/ArrayViz'

export function Landing() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/85 backdrop-blur">
        <div className="mx-auto max-w-6xl flex h-14 items-center justify-between px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <Link
              to="/learn"
              className="text-sm text-fg-muted hover:text-fg transition px-2"
            >
              Curriculum
            </Link>
            <a
              href="https://github.com/suchith83/DSA"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-fg-muted hover:text-fg transition px-2"
            >
              GitHub
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 hero-dotted-bg pointer-events-none" />
        <div className="relative mx-auto max-w-3xl px-6 pt-20 pb-16 lg:pt-28 lg:pb-20">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-fg-subtle mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {orderedLessons.length} lessons · free, no signup
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            Learn DSA the way it
            <br />
            <span className="hero-accent-text">actually clicks.</span>
          </h1>
          <p className="mt-6 text-lg text-fg-muted leading-relaxed max-w-xl">
            A practical Data Structures and Algorithms course for working
            software engineers. Step-through visualizations, runnable Python,
            Java side-by-side. No fluff.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {firstLesson && (
              <Link
                to={`/learn/${firstLesson.slug}`}
                className="rounded-md bg-accent text-white px-5 py-2.5 font-medium hover:bg-accent-muted transition shadow-sm"
              >
                Start learning →
              </Link>
            )}
            <Link
              to="/learn"
              className="rounded-md border border-border px-5 py-2.5 font-medium hover:bg-bg-subtle transition"
            >
              Browse curriculum
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-6 pb-20">
        {/* What's inside */}
        <section className="mt-4">
          <SectionLabel>What's inside</SectionLabel>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Feature
              icon={<IconStep />}
              title="Step-through visualizations"
            >
              See arrays, lists, recursion, and trees animate as you click.
              Memory layout you can poke at, not slides you stare at.
            </Feature>
            <Feature
              icon={<IconRun />}
              title="Runnable Python in the browser"
            >
              Edit the code, hit Run. No setup, no installs. Powered by
              Pyodide running entirely in your browser.
            </Feature>
            <Feature
              icon={<IconToggle />}
              title="Python ↔ Java toggle"
            >
              Every code block flips between the two. Pick whichever language
              you think in. Preference persists.
            </Feature>
            <Feature
              icon={<IconSpark />}
              title="Built for builders, not interviews"
            >
              Pattern recognition, not problem memorization. The vocabulary
              stays with you long after the course.
            </Feature>
          </div>
        </section>

        {/* Live demo of ArrayViz */}
        <section className="mt-20">
          <SectionLabel>Try it now</SectionLabel>
          <p className="mt-2 text-fg-muted text-sm">
            Every visualization in the course feels like this — click around.
            This is the array visualization from{' '}
            <Link
              to="/learn/foundations/05-the-array"
              className="text-accent hover:text-accent-muted underline underline-offset-2"
            >
              Lesson 5
            </Link>
            .
          </p>
          <div className="mt-2">
            <ArrayViz />
          </div>
        </section>

        {/* Curriculum */}
        <section className="mt-20">
          <SectionLabel>Curriculum so far</SectionLabel>
          <ul className="mt-4 divide-y divide-border-subtle border border-border-subtle rounded-md overflow-hidden">
            {chapters.map((c) => (
              <li
                key={c.id}
                className="px-4 py-3 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {c.glyph && (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold bg-bg-subtle text-fg-muted">
                      {c.glyph}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="font-medium truncate">{c.title}</div>
                    <div className="text-sm text-fg-subtle truncate">
                      {c.description ?? `${c.lessons.length} lessons`}
                    </div>
                  </div>
                </div>
                <Link
                  to={`/learn/${c.lessons[0].slug}`}
                  className="text-sm text-accent hover:text-accent-muted shrink-0"
                >
                  Start →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border-subtle">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-fg-subtle flex items-center justify-between flex-wrap gap-2">
          <span>Made for engineers who want to actually understand DSA, not memorize it.</span>
          <span className="font-mono text-xs flex items-center gap-3">
            <span>algo.suchith.space</span>
            <span className="text-fg-subtle/50">·</span>
            <a href="https://suchith.space" className="hover:text-fg transition" target="_blank" rel="noreferrer">by Suchith</a>
          </span>
        </div>
      </footer>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs uppercase tracking-wider text-fg-subtle font-semibold">
      {children}
    </h2>
  )
}

function Feature({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="group rounded-lg border border-border-subtle p-5 transition hover:border-accent/40 hover:bg-bg-subtle/40">
      <div className="text-accent mb-3">{icon}</div>
      <div className="font-semibold mb-1">{title}</div>
      <div className="text-sm text-fg-muted leading-relaxed">{children}</div>
    </div>
  )
}

/* Inline SVG icons — small hand-drawn feel, theme-aware via currentColor */
function IconStep() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="9" width="4" height="6" rx="0.5" />
      <rect x="10" y="9" width="4" height="6" rx="0.5" />
      <rect x="17" y="9" width="4" height="6" rx="0.5" />
      <path d="M5 6 V8" />
      <path d="M19 6 V8" />
    </svg>
  )
}

function IconRun() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="6 4 20 12 6 20" fill="currentColor" fillOpacity="0.15" />
    </svg>
  )
}

function IconToggle() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8 H16 L12 4" />
      <path d="M20 16 H8 L12 20" />
    </svg>
  )
}

function IconSpark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 V8" />
      <path d="M12 16 V21" />
      <path d="M3 12 H8" />
      <path d="M16 12 H21" />
      <path d="M5.5 5.5 L9 9" />
      <path d="M15 15 L18.5 18.5" />
      <path d="M18.5 5.5 L15 9" />
      <path d="M9 15 L5.5 18.5" />
    </svg>
  )
}
