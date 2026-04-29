import { useEffect, useState } from 'react'

const KEY = 'pref:code-lang'
const EVT = 'pref:code-lang-changed'

export type CodeLang = 'python' | 'java'

function read(): CodeLang {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'python' || v === 'java') return v
  } catch {}
  return 'python'
}

export function useCodeLangPref(): [CodeLang, (l: CodeLang) => void] {
  const [lang, setLangState] = useState<CodeLang>(() => read())

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<CodeLang>).detail
      if (detail) setLangState(detail)
    }
    window.addEventListener(EVT, handler)
    return () => window.removeEventListener(EVT, handler)
  }, [])

  const setLang = (l: CodeLang) => {
    try {
      localStorage.setItem(KEY, l)
    } catch {}
    setLangState(l)
    window.dispatchEvent(new CustomEvent<CodeLang>(EVT, { detail: l }))
  }

  return [lang, setLang]
}
