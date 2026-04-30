import type { ComponentProps } from 'react'
import { CodeBlock } from '@/components/CodeBlock'
import { RunnablePython } from '@/components/RunnablePython'
import { CodeStepper } from '@/components/CodeStepper'
import { ArrayViz } from '@/visualizations/ArrayViz'
import { ArrayCanvas } from '@/visualizations/ArrayCanvas'
import { HashMapCanvas } from '@/visualizations/HashMapCanvas'
import { Callout } from '@/components/Callout'

function PreBlock(props: ComponentProps<'pre'>) {
  // MDX wraps fenced code blocks in <pre><code className="language-xxx">…</code></pre>
  // We unwrap and route to CodeBlock when language is recognized.
  const child = props.children as React.ReactElement<{ className?: string; children?: string }> | undefined
  const className = child?.props?.className ?? ''
  const langMatch = className.match(/language-(\w+)/)
  if (langMatch) {
    const code = (child?.props?.children ?? '').toString().replace(/\n$/, '')
    return <CodeBlock language={langMatch[1]} code={code} />
  }
  return <pre {...props} />
}

export const mdxComponents = {
  pre: PreBlock,
  // MDX exposes custom components via props on each lesson; these globals
  // make them available without per-lesson imports.
  CodeBlock,
  RunnablePython,
  CodeStepper,
  ArrayViz,
  ArrayCanvas,
  HashMapCanvas,
  Callout,
}
