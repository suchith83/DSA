import { useEffect, useState } from 'react'

type Heading = { id: string; text: string; level: number }

export function TableOfContents({ contentSelector }: { contentSelector: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>('')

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

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          // pick the topmost visible heading
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: [0, 1] },
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [contentSelector])

  if (headings.length === 0) return null

  return (
    <nav className="thin-scroll text-sm pt-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="mb-3 text-xs uppercase tracking-wider text-fg-subtle font-semibold">
        On this page
      </div>
      <ul className="space-y-1.5 border-l border-border">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`block py-0.5 text-fg-muted hover:text-fg transition ${
                h.level === 3 ? 'pl-7' : 'pl-4'
              } -ml-px ${
                activeId === h.id ? 'text-accent border-l-2 border-accent' : ''
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
