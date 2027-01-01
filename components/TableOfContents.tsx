'use client'

import { useState, useEffect } from 'react'
import type { Heading } from '@/lib/headings'

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      {
        rootMargin: `-${48 + 16}px 0px -70% 0px`,
        threshold: 0,
      }
    )

    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <aside className="toc">
      <p>On this page</p>
      <nav>
        {headings.map(({ id, text, level }, i) => (
          <a
            key={`${id}-${i}`}
            href={`#${id}`}
            data-level={level}
            aria-current={activeId === id ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              setActiveId(id)
            }}
          >
            {text}
          </a>
        ))}
      </nav>
    </aside>
  )
}
