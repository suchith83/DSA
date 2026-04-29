import { NavLink, useLocation } from 'react-router-dom'
import { chapters } from '@/lib/curriculum'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()

  return (
    <nav className="thin-scroll h-full overflow-y-auto py-6 pr-3 text-sm">
      <NavLink
        to="/"
        onClick={onNavigate}
        className={({ isActive }) =>
          `block px-3 py-1.5 rounded-md ${
            isActive ? 'text-accent bg-accent/10' : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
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
            isActive ? 'text-accent bg-accent/10' : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
          }`
        }
        end
      >
        Curriculum overview
      </NavLink>

      <div className="mt-6 space-y-6">
        {chapters.map((chapter) => (
          <div key={chapter.id}>
            <div className="px-3 mb-2 text-xs uppercase tracking-wider text-fg-subtle font-semibold">
              {chapter.title}
            </div>
            <ul className="space-y-0.5">
              {chapter.lessons.map((lesson) => {
                const to = `/learn/${lesson.slug}`
                const isActive = pathname === to
                return (
                  <li key={lesson.slug}>
                    <NavLink
                      to={to}
                      onClick={onNavigate}
                      className={`block px-3 py-1.5 rounded-md leading-tight ${
                        isActive
                          ? 'text-accent bg-accent/10 border-l-2 border-accent -ml-px pl-[10px]'
                          : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
                      }`}
                    >
                      {lesson.title}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
