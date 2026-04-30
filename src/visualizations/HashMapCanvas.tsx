import { motion, AnimatePresence } from 'framer-motion'

export type HashMapCanvasState = {
  /** Insertion-ordered list of [key, value] pairs to render. */
  entries: [string | number, string | number][]
  /** Keys to render as recently-changed (background highlight). */
  highlightKeys?: (string | number)[]
  /** Optional title above the map. */
  caption?: string
  /** What's being looked up right now (drawn as a hover pill). */
  lookup?: { key: string | number; found: boolean }
}

export function HashMapCanvas({ state }: { state: HashMapCanvasState }) {
  const { entries, highlightKeys = [], caption, lookup } = state
  return (
    <div className="rounded-md border border-border-subtle bg-bg-subtle/50 p-4">
      {caption && (
        <div className="mb-3 text-xs uppercase tracking-wider text-fg-subtle font-semibold">
          {caption}
        </div>
      )}

      {lookup && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg px-2 py-1 text-xs font-mono">
          <span className="text-fg-subtle">lookup</span>
          <span className="text-fg">{String(lookup.key)}</span>
          <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
              lookup.found
                ? 'bg-emerald-500/15 text-emerald-500'
                : 'bg-red-500/15 text-red-500'
            }`}
          >
            {lookup.found ? 'HIT' : 'MISS'}
          </span>
        </div>
      )}

      <div className="space-y-1">
        <AnimatePresence initial={false} mode="popLayout">
          {entries.map(([k, v]) => {
            const isHot = highlightKeys.includes(k)
            return (
              <motion.div
                key={String(k)}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  backgroundColor: isHot
                    ? 'rgb(var(--color-accent) / 0.15)'
                    : 'rgb(var(--color-bg))',
                  borderColor: isHot
                    ? 'rgb(var(--color-accent))'
                    : 'rgb(var(--color-border))',
                }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm font-mono"
              >
                <span className="text-fg-muted">{String(k)}</span>
                <span className="text-fg-subtle">→</span>
                <span className="text-fg">{String(v)}</span>
              </motion.div>
            )
          })}
        </AnimatePresence>
        {entries.length === 0 && (
          <div className="text-sm text-fg-subtle italic">empty map</div>
        )}
      </div>
    </div>
  )
}
