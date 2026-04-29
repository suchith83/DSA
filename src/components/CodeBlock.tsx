import { useEffect, useRef, useState } from 'react'
import { highlight } from '@/lib/highlighter'
import { useCodeLangPref, type CodeLang } from '@/lib/codeLangPref'

type SingleProps = {
  language: string
  code: string
  filename?: string
  python?: never
  java?: never
}

type DualProps = {
  language?: never
  code?: never
  filename?: string
  python: string
  java: string
}

type Props = SingleProps | DualProps

export function CodeBlock(props: Props) {
  const isDual = 'python' in props && 'java' in props
  const [pref, setPref] = useCodeLangPref()

  if (isDual) {
    const lang: CodeLang = pref
    const code = lang === 'python' ? props.python! : props.java!
    return (
      <div className="my-6 rounded-md border border-border overflow-hidden bg-bg-subtle">
        <div className="flex items-center justify-between border-b border-border px-2 py-1">
          <div className="flex">
            <TabButton active={pref === 'python'} onClick={() => setPref('python')}>
              Python
            </TabButton>
            <TabButton active={pref === 'java'} onClick={() => setPref('java')}>
              Java
            </TabButton>
          </div>
          <div className="flex items-center gap-2">
            {props.filename && (
              <span className="text-xs text-fg-subtle font-mono">{props.filename}</span>
            )}
            <CopyButton text={code} />
          </div>
        </div>
        <Highlighted code={code} language={lang} />
      </div>
    )
  }

  const { language, code, filename } = props as SingleProps
  return (
    <div className="my-6 rounded-md border border-border overflow-hidden bg-bg-subtle">
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5 text-xs">
        <span className="text-fg-subtle font-mono">{filename ?? language}</span>
        <CopyButton text={code} />
      </div>
      <Highlighted code={code} language={language} />
    </div>
  )
}

function TabButton({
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

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      className="text-xs text-fg-subtle hover:text-fg px-2 py-0.5 rounded"
      aria-label="Copy code"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function Highlighted({ code, language }: { code: string; language: string }) {
  const ref = useRef<HTMLDivElement>(null)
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

  // Render dark + light variants; CSS toggles which is visible.
  return (
    <div ref={ref} className="shiki-block">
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
        <pre className="m-0 p-4 overflow-x-auto text-sm">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
