'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { sheets } from '@/lib/schematics'
import { IsoSchematic } from './IsoSchematic'
import { schematicNotes } from '@/lib/schematic-notes'

// Every step of every sheet, in reading order: the scroll position picks one.
const STEPS = sheets.flatMap((sheet, s) => sheet.flow.map((_, step) => ({ s, step })))
const STEP_VH = 14

export function Schematics() {
  const [at, setAt] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  const { s, step } = STEPS[at]
  const sheet = sheets[s]
  const notes = schematicNotes[sheet.id]
  const flow = sheet.flow[step]
  const focus = picked ?? flow[flow.length - 1]
  const stepNotes = notes.steps ? Object.values(notes.steps) : null
  const caption = picked ? notes.nodes[picked] : (stepNotes?.[step] ?? notes.nodes[focus])

  // Scrollable distance while the screen stays pinned.
  const span = () => {
    const el = track.current!
    const pin = el.firstElementChild as HTMLElement
    return { top: el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top), length: el.offsetHeight - pin.offsetHeight }
  }

  useEffect(() => {
    const onScroll = () => {
      const { top, length } = span()
      const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(((window.scrollY - top) / length) * STEPS.length)))
      setAt((prev) => {
        if (prev !== next) setPicked(null)
        return next
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jump = (sheetIndex: number, toStep = 0) => {
    const { top, length } = span()
    const index = STEPS.findIndex((x) => x.s === sheetIndex && x.step === toStep)
    setPicked(null)
    window.scrollTo({ top: top + ((index + 0.5) / STEPS.length) * length })
  }

  // Narrow screens scroll the board sideways: keep the active machine in view.
  useEffect(() => {
    const el = stage.current!
    const node = el.querySelector('.is-focus')?.getBoundingClientRect()
    if (node) el.scrollBy({ left: node.left + node.width / 2 - el.getBoundingClientRect().left - el.clientWidth / 2, behavior: 'smooth' })
  }, [sheet, focus])

  return (
    <section className="dark-zone dojo" id="schematics" ref={track} aria-label="Architecture schematics" style={{ height: `${100 + STEPS.length * STEP_VH}vh` }}>
      <div className="dojo__pin">
        <div className="dojo__side">
          <nav className="dojo__rail" aria-label="Schematic sheets">
            {sheets.map((sh, i) => (
              <button key={sh.id} type="button" aria-current={i === s ? 'true' : undefined} onClick={() => jump(i)}>
                <i style={{ transform: `scaleX(${i < s ? 1 : i > s ? 0 : (step + 1) / sh.flow.length})` }} />
                <span>{sh.tab}</span>
              </button>
            ))}
          </nav>

          <div className="dojo__head" key={sheet.id}>
            <h2>{notes.title}</h2>
            <p>
              {notes.body}{' '}
              {notes.href && <Link href={notes.href}>{notes.hrefLabel} →</Link>}
            </p>
          </div>

          <div className="dojo__caption" aria-live="polite" key={`${at}-${picked}`}>
            <h3>{caption.title}</h3>
            <p>
              {caption.body}{' '}
              {caption.href && <Link href={caption.href}>{caption.hrefLabel} →</Link>}
            </p>
            <div className="dojo__steps">
              {sheet.flow.map((_, i) => (
                <button key={i} type="button" aria-label={`Step ${i + 1}`} aria-current={i === step ? 'step' : undefined} onClick={() => jump(s, i)} />
              ))}
            </div>
          </div>
          <a className="dojo__skip" href="#after-schematics">Skip the schematics ↓</a>
        </div>

        <div className="dojo__stage" ref={stage}>
          <IsoSchematic
            key={sheet.id}
            sheet={sheet}
            title={notes.title}
            focus={focus}
            flow={picked ? [picked] : flow}
            onPick={setPicked}
          />
        </div>
      </div>
    </section>
  )
}
