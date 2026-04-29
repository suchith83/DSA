// Lazy Pyodide loader. Single instance per page session.
// Pyodide is loaded from the official CDN — no npm install needed, smaller bundle.

const PYODIDE_VERSION = '0.26.2'
const CDN_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideAPI>
  }
}

export type PyodideAPI = {
  runPythonAsync: (code: string) => Promise<unknown>
  setStdout: (opts: { batched: (s: string) => void }) => void
  setStderr: (opts: { batched: (s: string) => void }) => void
}

let pyodidePromise: Promise<PyodideAPI> | null = null

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null
    if (existing) {
      if (existing.dataset.loaded === 'true') return resolve()
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('script load failed')))
      return
    }
    const s = document.createElement('script')
    s.src = src
    s.async = true
    s.onload = () => {
      s.dataset.loaded = 'true'
      resolve()
    }
    s.onerror = () => reject(new Error('script load failed'))
    document.head.appendChild(s)
  })
}

export function loadPyodide(): Promise<PyodideAPI> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await injectScript(`${CDN_BASE}pyodide.js`)
      if (!window.loadPyodide) throw new Error('Pyodide failed to load')
      return window.loadPyodide({ indexURL: CDN_BASE })
    })()
  }
  return pyodidePromise
}

export async function runPython(code: string): Promise<{ stdout: string; stderr: string; error?: string }> {
  const py = await loadPyodide()
  let stdout = ''
  let stderr = ''
  py.setStdout({ batched: (s) => (stdout += s + '\n') })
  py.setStderr({ batched: (s) => (stderr += s + '\n') })
  try {
    await py.runPythonAsync(code)
    return { stdout, stderr }
  } catch (e) {
    return { stdout, stderr, error: e instanceof Error ? e.message : String(e) }
  }
}
