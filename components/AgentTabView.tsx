'use client'

import { useState } from 'react'

export interface AgentSection {
  title: string
  content: React.ReactNode
}

export function AgentTabView({ sections }: { sections: AgentSection[] }) {
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="tabs" role="tablist">
        {sections.map((s, i) => (
          <button key={s.title} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)}>
            {s.title}
          </button>
        ))}
      </div>
      {sections.map((s, i) => (
        <div key={s.title} role="tabpanel" hidden={active !== i}>
          {s.content}
        </div>
      ))}
    </div>
  )
}
