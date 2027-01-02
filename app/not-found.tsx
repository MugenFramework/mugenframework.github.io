import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import './home.css'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="lost">
        <Image src="/demon.svg" alt="" width={240} height={280} loading="eager" />
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched by CSS */}
        <img src="/blade.svg" alt="" className="lost__blade" width={1200} height={70} />
        <h1 className="h-page">This page was cut.</h1>
        <p>404. The link is broken, or the page has moved.</p>
        <div className="top__actions">
          <Link href="/" className="btn btn--solid">Back home</Link>
          <Link href="/docs/getting-started/installation" className="btn">Documentation</Link>
        </div>
      </main>
    </>
  )
}
