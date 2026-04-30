import { motion } from 'framer-motion'

export type ArrayCanvasState = {
  cells: (string | number)[]
  /** Map of pointer name → cell index. Renders as labeled markers under the cell. */
  pointers?: Record<string, number>
  /** Cell indices to highlight (e.g. currently being compared). */
  highlights?: number[]
  /** Optional title shown above the array. */
  caption?: string
}

const POINTER_COLORS = [
  'rgb(88 166 255)', // accent blue
  'rgb(248 113 113)', // red
  'rgb(74 222 128)', // green
  'rgb(251 191 36)', // amber
  'rgb(244 114 182)', // pink
]

export function ArrayCanvas({ state }: { state: ArrayCanvasState }) {
  const { cells, pointers = {}, highlights = [], caption } = state
  const pointerNames = Object.keys(pointers)

  return (
    <div className="rounded-md border border-border-subtle bg-bg-subtle/50 p-4">
      {caption && (
        <div className="mb-3 text-xs uppercase tracking-wider text-fg-subtle font-semibold">
          {caption}
        </div>
      )}

      <div className="flex items-end gap-1.5 flex-wrap">
        {cells.map((value, i) => (
          <div key={i} className="flex flex-col items-center">
            <motion.div
              layout
              animate={{
                borderColor: highlights.includes(i)
                  ? 'rgb(var(--color-accent))'
                  : 'rgb(var(--color-border))',
                backgroundColor: highlights.includes(i)
                  ? 'rgb(var(--color-accent) / 0.15)'
                  : 'rgb(var(--color-bg))',
              }}
              transition={{ duration: 0.2 }}
              className="flex h-12 w-12 items-center justify-center rounded-md border-2 font-mono text-base text-fg"
            >
              {value}
            </motion.div>
            <div className="mt-1 text-[11px] text-fg-subtle font-mono">[{i}]</div>

            {/* Pointers attached to this cell */}
            <div className="mt-1 flex flex-col gap-0.5 items-center min-h-[1rem]">
              {pointerNames.map((name, idx) => {
                if (pointers[name] !== i) return null
                const color = POINTER_COLORS[idx % POINTER_COLORS.length]
                return (
                  <motion.div
                    key={name}
                    layoutId={`ptr-${name}`}
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold leading-none"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${color} 20%, transparent)`,
                      color,
                      border: `1px solid color-mix(in srgb, ${color} 40%, transparent)`,
                    }}
                  >
                    {name}↑
                  </motion.div>
                )
              })}
            </div>
          </div>
        ))}
        {cells.length === 0 && (
          <div className="text-sm text-fg-subtle italic">empty</div>
        )}
      </div>

      {/* Pointers not attached to any visible cell (e.g., past-the-end) */}
      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono text-fg-muted">
        {pointerNames.map((name, idx) => {
          const v = pointers[name]
          const color = POINTER_COLORS[idx % POINTER_COLORS.length]
          return (
            <span
              key={name}
              className="rounded px-1.5 py-0.5"
              style={{
                color,
                backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
              }}
            >
              {name} = {v}
            </span>
          )
        })}
      </div>
    </div>
  )
}
