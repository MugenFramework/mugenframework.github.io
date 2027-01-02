'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'

// Click an image to see it full screen. The native dialog brings Escape and focus handling.
export function Zoom({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className="zoom" onClick={() => setOpen(true)} aria-label={`Enlarge image: ${alt}`}>
        {children}
        <span className="zoom__tag" aria-hidden="true">拡大 Enlarge</span>
      </button>
      {/* portal: markdown images sit inside a <p>, which cannot contain a dialog */}
      {open && createPortal(
        <dialog className="lightbox" ref={(d) => { if (d && !d.open) { d.showModal(); d.scrollTo(0, 0) } }} onClose={() => setOpen(false)} onClick={(e) => e.currentTarget.close()} aria-label={alt}>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-size view, natural dimensions unknown */}
          <img src={src} alt={alt} />
          <span className="lightbox__slash" aria-hidden="true" />
          <span className="lightbox__bar">
            <span>{alt}</span>
            <button type="button" className="btn">閉じる Close</button>
          </span>
        </dialog>,
        document.body,
      )}
    </>
  )
}
