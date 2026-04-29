import type { ReactNode } from 'react'

type CalloutKind = 'info' | 'warn' | 'tip' | 'note'

const styles: Record<CalloutKind, { border: string; bg: string; label: string; emoji: string }> = {
  info: { border: 'border-accent/40', bg: 'bg-accent/5', label: 'Info', emoji: 'i' },
  warn: { border: 'border-yellow-500/40', bg: 'bg-yellow-500/5', label: 'Heads up', emoji: '!' },
  tip: { border: 'border-emerald-500/40', bg: 'bg-emerald-500/5', label: 'Tip', emoji: '+' },
  note: { border: 'border-fg-muted/40', bg: 'bg-bg-subtle', label: 'Note', emoji: '·' },
}

export function Callout({
  kind = 'info',
  title,
  children,
}: {
  kind?: CalloutKind
  title?: string
  children: ReactNode
}) {
  const s = styles[kind]
  return (
    <div className={`my-6 rounded-md border ${s.border} ${s.bg} p-4`}>
      <div className="flex items-start gap-3">
        <span className="font-mono text-sm text-fg-muted mt-0.5">[{s.emoji}]</span>
        <div className="flex-1">
          {title && <div className="font-semibold mb-1">{title}</div>}
          <div className="text-sm text-fg-muted [&>p]:m-0">{children}</div>
        </div>
      </div>
    </div>
  )
}
