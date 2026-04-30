import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrayCanvas, type ArrayCanvasState } from '@/visualizations/ArrayCanvas'
import { HashMapCanvas, type HashMapCanvasState } from '@/visualizations/HashMapCanvas'
import { highlight } from '@/lib/highlighter'
import { useCodeLangPref, type CodeLang } from '@/lib/codeLangPref'

export type StepperVizMode = 'ArrayCanvas' | 'HashMapCanvas' | 'ArrayAndHashMap' | 'none'

/**
 * State shape depends on the chosen `viz`:
 *  - "ArrayCanvas"      → ArrayCanvasState
 *  - "HashMapCanvas"    → HashMapCanvasState
 *  - "ArrayAndHashMap"  → { array: ArrayCanvasState, map: HashMapCanvasState }
 *  - "none"             → ignored
 */
export type StepperState = ArrayCanvasState | HashMapCanvasState | {
  array: ArrayCanvasState
  map: HashMapCanvasState
}

export type StepperStep = {
  /** 1-indexed line number to highlight as "current". */
  line: number
  /** Additional lines to faintly highlight (e.g., the body of the loop being entered). */
  secondaryLines?: number[]
  /** State object passed to the visualization component. Shape depends on `viz`. */
  state: StepperState
  /** Plain-language explanation of what this step does. */
  narration?: string
}

type Props = {
  python: string
  java?: string
  /** Which visualization renders the state. */
  viz?: StepperVizMode
  /** Steps for the Python version. If `javaSteps` is omitted, the same steps are reused for Java. */
  steps: StepperStep[]
  javaSteps?: StepperStep[]
  /** Optional title above the stepper. */
  title?: string
  /** Auto-play interval in ms. Default 1100. */
  playInterval?: number
}

export function CodeStepper({
  python,
  java,
  viz = 'ArrayCanvas',
  steps,
  javaSteps,
  title,
  playInterval = 1100,
}: Props) {
  const [pref, setPref] = useCodeLangPref()
  const lang: CodeLang = java ? pref : 'python'
  const code = lang === 'python' ? python : (java ?? python)
  const stepList = lang === 'python' ? steps : (javaSteps ?? steps)
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const clamped = Math.min(idx, stepList.length - 1)
  const step = stepList[clamped]

  // Reset when language changes (line numbers may not align across languages).
  useEffect(() => {
    setIdx(0)
    setPlaying(false)
  }, [lang])

  // Auto-play
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => {
      setIdx((i) => {
        if (i >= stepList.length - 1) {
          setPlaying(false)
          return i
        }
        return i + 1
      })
    }, playInterval)
    return () => window.clearInterval(t)
  }, [playing, stepList.length, playInterval])

  // Keyboard nav (only when this stepper has focus within)
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!rootRef.current?.contains(document.activeElement)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setIdx((i) => Math.min(i + 1, stepList.length - 1))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setIdx((i) => Math.max(i - 1, 0))
      } else if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stepList.length])

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      className="my-8 rounded-lg border border-border bg-bg-subtle/40 overflow-hidden focus:outline-none focus:ring-2 focus:ring-accent/40"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-3">
          {title && <span className="font-semibold text-sm">{title}</span>}
          <span className="text-xs text-fg-subtle font-mono">
            Step {clamped + 1} / {stepList.length}
          </span>
        </div>
        {java && (
          <div className="flex">
            <LangTab active={pref === 'python'} onClick={() => setPref('python')}>
              Python
            </LangTab>
            <LangTab active={pref === 'java'} onClick={() => setPref('java')}>
              Java
            </LangTab>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-0">
        {/* Code panel */}
        <div className="border-b lg:border-b-0 lg:border-r border-border">
          <CodePanel code={code} language={lang} step={step} />
        </div>

        {/* Viz panel */}
        <div className="p-4 space-y-3">
          {viz === 'ArrayCanvas' && (
            <ArrayCanvas state={step.state as ArrayCanvasState} />
          )}
          {viz === 'HashMapCanvas' && (
            <HashMapCanvas state={step.state as HashMapCanvasState} />
          )}
          {viz === 'ArrayAndHashMap' && (
            <>
              <ArrayCanvas
                state={(step.state as { array: ArrayCanvasState; map: HashMapCanvasState }).array}
              />
              <HashMapCanvas
                state={(step.state as { array: ArrayCanvasState; map: HashMapCanvasState }).map}
              />
            </>
          )}
        </div>
      </div>

      {/* Narration + controls */}
      <div className="border-t border-border px-4 py-3 space-y-3 bg-bg/30">
        <div className="min-h-[2.5em] text-sm text-fg leading-relaxed">
          {step.narration ? (
            step.narration
          ) : (
            <span className="text-fg-subtle italic">no narration for this step</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-bg-subtle disabled:opacity-50"
            onClick={() => setIdx((i) => Math.max(i - 1, 0))}
            disabled={clamped === 0}
            aria-label="Previous step"
          >
            ← Prev
          </button>
          <button
            className="rounded-md bg-accent text-white px-3 py-1.5 text-sm font-medium hover:bg-accent-muted disabled:opacity-50"
            onClick={() => setIdx((i) => Math.min(i + 1, stepList.length - 1))}
            disabled={clamped >= stepList.length - 1}
            aria-label="Next step"
          >
            Next →
          </button>
          <button
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-bg-subtle"
            onClick={() => {
              if (clamped >= stepList.length - 1) setIdx(0)
              setPlaying((p) => !p)
            }}
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? 'Pause' : clamped >= stepList.length - 1 ? 'Replay' : 'Play'}
          </button>
          <button
            className="ml-auto text-xs text-fg-subtle hover:text-fg underline"
            onClick={() => {
              setIdx(0)
              setPlaying(false)
            }}
          >
            Reset
          </button>
        </div>
        <div className="text-[11px] text-fg-subtle keyboard-tip">
          Tip: focus this block, then use ← → to step and space to play/pause.
        </div>
      </div>
    </div>
  )
}

function LangTab({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-xs font-medium rounded ${
        active ? 'bg-bg text-fg' : 'text-fg-muted hover:text-fg'
      }`}
    >
      {children}
    </button>
  )
}

/**
 * Renders a code block with one line highlighted as "active" and optionally
 * other lines marked as secondary. Uses Shiki HTML and overlays line markers
 * using the `code-line-N` data attribute via a regex-injected wrapping span.
 */
function CodePanel({
  code,
  language,
  step,
}: {
  code: string
  language: CodeLang
  step: StepperStep
}) {
  const [html, setHtml] = useState<{ dark: string; light: string } | null>(null)

  useEffect(() => {
    let cancelled = false
    highlight(code, language).then((res) => {
      if (!cancelled) setHtml(res)
    })
    return () => {
      cancelled = true
    }
  }, [code, language])

  // Inject inline style spans that highlight the active line + any secondary lines.
  // Shiki renders each line as `<span class="line">…</span>`. We post-process by
  // walking lines once they're rendered and toggling classes via index.
  const lineClasses = useMemo(() => {
    const map = new Map<number, string>()
    if (step.secondaryLines) {
      for (const ln of step.secondaryLines) {
        if (ln !== step.line) map.set(ln, 'codestep-line-secondary')
      }
    }
    map.set(step.line, 'codestep-line-active')
    return map
  }, [step])

  const containerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    const lines = root.querySelectorAll<HTMLElement>('.shiki .line')
    lines.forEach((el, idx) => {
      const ln = idx + 1
      el.classList.remove('codestep-line-active', 'codestep-line-secondary')
      const cls = lineClasses.get(ln)
      if (cls) el.classList.add(cls)
      // Make the line a block so the highlight spans full width
      el.style.display = 'block'
      el.style.width = '100%'
      el.style.paddingInline = '0.5rem'
    })
  }, [html, lineClasses])

  return (
    <div ref={containerRef} className="shiki-block text-[13px]">
      {html ? (
        <>
          <div
            className="hidden dark:block"
            dangerouslySetInnerHTML={{ __html: html.dark }}
          />
          <div
            className="block dark:hidden"
            dangerouslySetInnerHTML={{ __html: html.light }}
          />
        </>
      ) : (
        <pre className="m-0 p-4 overflow-x-auto">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
