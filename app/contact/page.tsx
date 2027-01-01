import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { PageHead } from '@/components/PageHead'
import { Footer } from '@/components/Footer'
import { Rows } from '@/components/Rows'

export const metadata: Metadata = { title: 'Contact' }

const links = [
  { title: 'GitHub', href: 'https://github.com/MugenFramework/Mugen', desc: 'Source code, issues, pull requests' },
  { title: 'Organization', href: 'https://github.com/MugenFramework', desc: 'All repositories: Mugen, Modules, havoc-py, Talon, Karasu' },
  { title: 'Twitter / X', href: 'https://x.com/0xbbuddha', desc: 'Follow @0xbbuddha for updates' },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--navbar-height)' }}>
        <PageHead title="Contact" mark="CONTACT">
          <p>For bug reports, feature requests, or questions, open an issue on GitHub.</p>
        </PageHead>
        <div className="page">
          <Rows rows={links} />
        </div>
      </main>
      <Footer />
    </>
  )
}
