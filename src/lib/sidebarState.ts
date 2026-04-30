import { useEffect, useState } from 'react'

const KEY = 'sidebar:expanded'

function readExpanded(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object') return parsed as Record<string, boolean>
  } catch {}
  return {}
}

export function useSidebarExpanded(initialOpenIds: string[] = []) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const stored = readExpanded()
    // Apply initialOpenIds only if user has no stored preference for that key
    const next = { ...stored }
    for (const id of initialOpenIds) {
      if (!(id in next)) next[id] = true
    }
    return next
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(expanded))
    } catch {}
  }, [expanded])

  function toggle(id: string) {
    setExpanded((e) => ({ ...e, [id]: !e[id] }))
  }
  function open(id: string) {
    setExpanded((e) => (e[id] ? e : { ...e, [id]: true }))
  }

  return { expanded, toggle, open }
}
