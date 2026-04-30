import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Cell = { id: number; value: string | number }

type Op =
  | { kind: 'push'; value: string | number }
  | { kind: 'insert'; index: number; value: string | number }
  | { kind: 'delete'; index: number }
  | { kind: 'get'; index: number }

let nextId = 0
function mkCell(value: string | number): Cell {
  return { id: nextId++, value }
}

const INITIAL: Cell[] = [mkCell(7), mkCell(3), mkCell(9), mkCell(2)]

export function ArrayViz({
  initial,
  showComplexity = true,
}: {
  initial?: (string | number)[]
  showComplexity?: boolean
}) {
  const startCells = initial ? initial.map(mkCell) : INITIAL
  const [cells, setCells] = useState<Cell[]>(startCells)
  const [highlight, setHighlight] = useState<number | null>(null)
  const [insertIndex, setInsertIndex] = useState(0)
  const [insertValue, setInsertValue] = useState('5')
  const [getIndex, setGetIndex] = useState(0)
  const [lastOp, setLastOp] = useState<string>('')

  const max = cells.length

  function flashHighlight(i: number) {
    setHighlight(i)
    window.setTimeout(() => setHighlight(null), 900)
  }

  function apply(op: Op) {
    if (op.kind === 'push') {
      setCells((c) => [...c, mkCell(op.value)])
      setLastOp(`push(${op.value})  →  O(1) amortized — no shifting`)
      flashHighlight(max)
      return
    }
    if (op.kind === 'insert') {
      const i = Math.max(0, Math.min(op.index, max))
      setCells((c) => [...c.slice(0, i), mkCell(op.value), ...c.slice(i)])
      const shifted = max - i
      setLastOp(
        `insert(${i}, ${op.value})  →  O(n): shifted ${shifted} cell${shifted === 1 ? '' : 's'} right`,
      )
      flashHighlight(i)
      return
    }
    if (op.kind === 'delete') {
      const i = Math.max(0, Math.min(op.index, max - 1))
      if (max === 0) return
      setCells((c) => [...c.slice(0, i), ...c.slice(i + 1)])
      const shifted = max - 1 - i
      setLastOp(
        `delete(${i})  →  O(n): shifted ${shifted} cell${shifted === 1 ? '' : 's'} left`,
      )
      flashHighlight(i)
      return
    }
    if (op.kind === 'get') {
      const i = Math.max(0, Math.min(op.index, max - 1))
      if (max === 0) return
      flashHighlight(i)
      setLastOp(`get(${i}) = ${cells[i].value}  →  O(1): direct address`)
    }
  }

  function reset() {
    setCells(initial ? initial.map(mkCell) : INITIAL)
    setLastOp('')
    setHighlight(null)
  }

  return (
    <div className="my-8 rounded-md border border-border bg-bg-subtle p-5">
      <div className="text-xs uppercase tracking-wider text-fg-subtle font-semibold mb-3">
        Array — interactive
      </div>

      {/* Cells */}
      <div className="flex items-end gap-1 min-h-[88px] flex-wrap">
        <AnimatePresence initial={false} mode="popLayout">
          {cells.map((cell, i) => (
            <motion.div
              key={cell.id}
              layout
              initial={{ opacity: 0, scale: 0.8, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="flex flex-col items-center"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-md border-2 font-mono text-lg ${
                  highlight === i
                    ? 'border-accent bg-accent/20 text-fg'
                    : 'border-border bg-bg text-fg'
                }`}
              >
                {cell.value}
              </div>
              <div className="mt-1 text-xs text-fg-subtle font-mono">[{i}]</div>
            </motion.div>
          ))}
          {cells.length === 0 && (
            <div className="text-sm text-fg-subtle italic">empty array</div>
          )}
        </AnimatePresence>
      </div>

      {/* Last op narration */}
      <div className="mt-4 h-5 text-sm font-mono text-fg-muted">
        {lastOp && <span>{lastOp}</span>}
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <ControlRow label="Push (append)">
          <button
            className="btn"
            onClick={() => apply({ kind: 'push', value: Math.floor(Math.random() * 90) + 10 })}
          >
            push random
          </button>
        </ControlRow>

        <ControlRow label="Insert at index">
          <input
            type="number"
            min={0}
            max={max}
            value={insertIndex}
            onChange={(e) => setInsertIndex(parseInt(e.target.value || '0', 10))}
            className="num"
          />
          <input
            type="text"
            value={insertValue}
            onChange={(e) => setInsertValue(e.target.value)}
            className="num w-16"
          />
          <button
            className="btn"
            onClick={() =>
              apply({
                kind: 'insert',
                index: insertIndex,
                value: /^\d+$/.test(insertValue) ? parseInt(insertValue, 10) : insertValue,
              })
            }
          >
            insert
          </button>
        </ControlRow>

        <ControlRow label="Delete at index">
          <input
            type="number"
            min={0}
            max={Math.max(0, max - 1)}
            value={getIndex}
            onChange={(e) => setGetIndex(parseInt(e.target.value || '0', 10))}
            className="num"
          />
          <button className="btn" onClick={() => apply({ kind: 'delete', index: getIndex })}>
            delete
          </button>
        </ControlRow>

        <ControlRow label="Get / read">
          <input
            type="number"
            min={0}
            max={Math.max(0, max - 1)}
            value={getIndex}
            onChange={(e) => setGetIndex(parseInt(e.target.value || '0', 10))}
            className="num"
          />
          <button className="btn" onClick={() => apply({ kind: 'get', index: getIndex })}>
            get
          </button>
        </ControlRow>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button className="text-sm text-fg-muted hover:text-fg underline" onClick={reset}>
          Reset
        </button>
        {showComplexity && (
          <span className="text-xs text-fg-subtle">
            access O(1) · push O(1)* · insert/delete O(n)
          </span>
        )}
      </div>

      <style>{`
        .btn { padding: 0.25rem 0.625rem; border: 1px solid rgb(var(--color-border)); border-radius: 0.375rem; font-size: 0.8125rem; background: rgb(var(--color-bg-raised)); color: rgb(var(--color-fg)); }
        .btn:hover { background: rgb(var(--color-bg-subtle)); border-color: rgb(var(--color-accent) / 0.5); }
        .num { width: 4rem; padding: 0.25rem 0.5rem; border: 1px solid rgb(var(--color-border)); border-radius: 0.375rem; background: rgb(var(--color-bg)); color: rgb(var(--color-fg)); font-family: ui-monospace, Menlo, monospace; font-size: 0.8125rem; }
      `}</style>
    </div>
  )
}

function ControlRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-fg-subtle font-mono w-32 shrink-0">{label}</span>
      {children}
    </div>
  )
}
