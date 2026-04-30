import { useEffect, useRef, useState } from 'react'

type Heading = { id: string; text: string; level: number }

export function TableOfContents({ contentSelector }: { contentSelector: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>('')
  const headingsRef = useRef<Heading[]>([])

  // Discover headings once when the component mounts (parent passes a `key`
  // tied to the lesson slug, so this effectively reruns per lesson).
  useEffect(() => {
    const root = document.querySelector(contentSelector)
    if (!root) return
    const nodes = Array.from(root.querySelectorAll('h2, h3')) as HTMLHeadingElement[]
    const items: Heading[] = nodes
      .filter((n) => n.id)
      .map((n) => ({
        id: n.id,
        text: n.textContent ?? '',
        level: n.tagName === 'H2' ? 2 : 3,
      }))
    setHeadings(items)
    headingsRef.current = items
    if (items.length > 0) setActiveId(items[0].id)
  }, [contentSelector])

  // Track active heading by scroll position. We pick the last heading whose
  // top edge is above a fixed offset from the viewport top. This naturally
  // handles the last section: when you scroll to the page bottom, the last
  // heading is still the most-recently-passed.
  useEffect(() => {
    function recompute() {
      const items = headingsRef.current
      if (items.length === 0) return
      const offset = 120 // px from top of viewport considered "the line"
      let current = items[0].id
      for (const h of items) {
        const el = document.getElementById(h.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top - offset <= 0) current = h.id
        else break
      }
      // If the page is scrolled to within ~80px of the bottom, force the
      // active to the last heading so it reliably lights up at the end.
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 80
      if (nearBottom) current = items[items.length - 1].id
      setActiveId((prev) => (prev === current ? prev : current))
    }
    recompute()
    window.addEventListener('scroll', recompute, { passive: true })
    window.addEventListener('resize', recompute)
    return () => {
      window.removeEventListener('scroll', recompute)
      window.removeEventListener('resize', recompute)
    }
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav className="thin-scroll text-sm pt-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="mb-3 text-xs uppercase tracking-wider text-fg-subtle font-semibold">
        On this page
      </div>
      <ul className="space-y-1.5 border-l border-border-subtle">
        {headings.map((h) => {
          const isActive = activeId === h.id
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                className={`block py-0.5 leading-snug border-l-2 ${
                  h.level === 3 ? 'pl-7' : 'pl-4'
                } -ml-px transition-colors ${
                  isActive
                    ? 'text-accent border-accent'
                    : 'text-fg-muted hover:text-fg border-transparent'
                }`}
              >
                {h.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
