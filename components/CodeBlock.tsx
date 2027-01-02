'use client'

import { useState, useRef } from 'react'

export function CodeBlock({ children, style, ...props }: React.HTMLAttributes<HTMLPreElement> & { 'data-language'?: string }) {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLPreElement>(null)
  const lang = props['data-language']

  function copy() {
    const text = ref.current?.innerText ?? ''
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className="dark-zone code">
      <pre ref={ref} {...props} style={style}>
        {children}
      </pre>
      {lang && <span className="code__lang">{lang}</span>}
      <button type="button" onClick={copy} className="btn">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
