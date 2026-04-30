import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { ThemeToggle } from './ThemeToggle'

export function DocsLayout({
  children,
  rightRail,
}: {
  children: ReactNode
  rightRail?: ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden rounded-md border border-border px-2 py-1 text-sm"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              Menu
            </button>
            <Link to="/" className="font-mono font-bold text-accent text-lg">
              [DSA]
            </Link>
            <span className="hidden sm:inline text-sm text-fg-muted">
              · learn it the way it clicks
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/learn"
              className="hidden sm:inline-block text-sm text-fg-muted hover:text-fg px-2"
            >
              Curriculum
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1480px] gap-6 px-4 lg:px-6">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-60 shrink-0 border-r border-border-subtle h-[calc(100vh-3.5rem)] sticky top-14">
          <Sidebar />
        </aside>

        {/* Mobile sidebar drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40">
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="absolute left-0 top-0 h-full w-72 bg-bg border-r border-border p-4 overflow-y-auto">
              <button
                className="mb-4 rounded-md border border-border px-2 py-1 text-sm"
                onClick={() => setMobileOpen(false)}
              >
                Close
              </button>
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </aside>
          </div>
        )}

        <main className="flex-1 min-w-0 py-8 lg:py-10">{children}</main>

        {rightRail && (
          <aside className="hidden xl:block w-56 shrink-0 sticky top-14 self-start h-[calc(100vh-3.5rem)]">
            {rightRail}
          </aside>
        )}
      </div>
    </div>
  )
}
