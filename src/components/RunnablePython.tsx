import { lazy, Suspense, useState } from 'react'
import { CodeBlock } from './CodeBlock'
import { runPython } from '@/lib/pyodide'

const MonacoEditor = lazy(() =>
  import('@monaco-editor/react').then((m) => ({ default: m.default })),
)

type Props = {
  /** Initial Python code. */
  python: string
  /** Optional Java equivalent (display only — Java cannot run in browser). */
  java?: string
  filename?: string
}

type RunResult = { stdout: string; stderr: string; error?: string }

export function RunnablePython({ python, java, filename }: Props) {
  const [code, setCode] = useState(python)
  const [editing, setEditing] = useState(false)
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)

  async function onRun() {
    setRunning(true)
    setResult(null)
    try {
      const r = await runPython(code)
      setResult(r)
    } catch (e) {
      setResult({ stdout: '', stderr: '', error: e instanceof Error ? e.message : String(e) })
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="my-6">
      {/* If java provided, render the standard dual CodeBlock for the read-only view */}
      {!editing &&
        (java ? (
          <CodeBlock python={code} java={java} filename={filename} />
        ) : (
          <CodeBlock language="python" code={code} filename={filename} />
        ))}

      {editing && (
        <div className="rounded-md border border-border overflow-hidden">
          <div className="bg-bg-subtle border-b border-border px-3 py-1.5 text-xs flex items-center justify-between">
            <span className="text-fg-subtle font-mono">{filename ?? 'edit.py'}</span>
            <span className="text-fg-subtle">Editing</span>
          </div>
          <Suspense
            fallback={<div className="p-4 text-sm text-fg-muted">Loading editor…</div>}
          >
            <MonacoEditor
              height="240px"
              language="python"
              theme="vs-dark"
              value={code}
              onChange={(v) => setCode(v ?? '')}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                scrollBeyondLastLine: false,
                tabSize: 4,
              }}
            />
          </Suspense>
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          onClick={onRun}
          disabled={running}
          className="rounded-md bg-accent text-white px-3 py-1.5 text-sm font-medium hover:bg-accent-muted disabled:opacity-60"
        >
          {running ? 'Running…' : 'Run Python'}
        </button>
        <button
          onClick={() => setEditing((v) => !v)}
          className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-bg-subtle"
        >
          {editing ? 'Done editing' : 'Edit'}
        </button>
        {editing && (
          <button
            onClick={() => {
              setCode(python)
              setResult(null)
            }}
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-bg-subtle"
          >
            Reset
          </button>
        )}
        <span className="text-xs text-fg-subtle">
          First run downloads Python (~6MB), then cached.
        </span>
      </div>

      {result && (
        <div className="mt-3 rounded-md border border-border bg-bg-subtle p-3 text-sm font-mono whitespace-pre-wrap">
          {result.stdout && <div className="text-fg">{result.stdout}</div>}
          {result.stderr && <div className="text-yellow-400">{result.stderr}</div>}
          {result.error && <div className="text-red-400">{result.error}</div>}
          {!result.stdout && !result.stderr && !result.error && (
            <div className="text-fg-subtle">(no output)</div>
          )}
        </div>
      )}
    </div>
  )
}
