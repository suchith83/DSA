import { useEffect, useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { chapters } from '@/lib/curriculum'
import { useSidebarExpanded } from '@/lib/sidebarState'

function Chevron({ open }: { open: boolean }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 90 : 0 }}
      transition={{ duration: 0.18 }}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      className="shrink-0 text-fg-subtle"
      aria-hidden
    >
      <path
        d="M4 2 L8 6 L4 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  )
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()

  // Determine which chapter contains the active lesson — auto-open it on mount.
  const activeChapterId = useMemo(() => {
    for (const c of chapters) {
      for (const l of c.lessons) {
        if (pathname === `/learn/${l.slug}`) return c.id
      }
    }
    return null
  }, [pathname])

  const { expanded, toggle, open } = useSidebarExpanded(
    activeChapterId ? [activeChapterId] : [],
  )

  useEffect(() => {
    if (activeChapterId) open(activeChapterId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapterId])

  return (
    <nav className="thin-scroll h-full overflow-y-auto py-6 pr-3 text-sm">
      <NavLink
        to="/"
        onClick={onNavigate}
        className={({ isActive }) =>
          `block px-3 py-1.5 rounded-md ${
            isActive
              ? 'text-accent bg-accent/10'
              : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
          }`
        }
        end
      >
        Home
      </NavLink>
      <NavLink
        to="/learn"
        onClick={onNavigate}
        className={({ isActive }) =>
          `block px-3 py-1.5 rounded-md ${
            isActive
              ? 'text-accent bg-accent/10'
              : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
          }`
        }
        end
      >
        Curriculum overview
      </NavLink>

      <div className="mt-4 space-y-1">
        {chapters.map((chapter) => {
          const isOpen = !!expanded[chapter.id]
          const lessonCount = chapter.lessons.length
          return (
            <div key={chapter.id}>
              <button
                type="button"
                onClick={() => toggle(chapter.id)}
                className="group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-bg-subtle transition"
                aria-expanded={isOpen}
              >
                <Chevron open={isOpen} />
                {chapter.glyph && (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-semibold bg-bg-subtle text-fg-muted group-hover:bg-bg-raised">
                    {chapter.glyph}
                  </span>
                )}
                <span className="flex-1 font-medium text-fg">{chapter.title}</span>
                <span className="text-xs text-fg-subtle font-mono">{lessonCount}</span>
              </button>

              {isOpen && (
                <ul className="mt-0.5 mb-2 space-y-0.5 border-l border-border-subtle ml-[15px] pl-2">
                  {chapter.lessons.map((lesson) => {
                    const to = `/learn/${lesson.slug}`
                    const isActive = pathname === to
                    return (
                      <li key={lesson.slug}>
                        <NavLink
                          to={to}
                          onClick={onNavigate}
                          className={`block rounded-md py-1 px-3 leading-tight text-[13px] transition ${
                            isActive
                              ? 'text-accent bg-accent/10 font-medium'
                              : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
                          }`}
                        >
                          {lesson.title}
                        </NavLink>
                        {lesson.subLessons && lesson.subLessons.length > 0 && (
                          <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-border-subtle pl-2">
                            {lesson.subLessons.map((sub) => {
                              const subTo = `/learn/${sub.slug}`
                              const subActive = pathname === subTo
                              return (
                                <li key={sub.slug}>
                                  <NavLink
                                    to={subTo}
                                    onClick={onNavigate}
                                    className={`block rounded-md py-0.5 px-3 leading-tight text-[12.5px] ${
                                      subActive
                                        ? 'text-accent font-medium'
                                        : 'text-fg-subtle hover:text-fg'
                                    }`}
                                  >
                                    {sub.title}
                                  </NavLink>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )
}
