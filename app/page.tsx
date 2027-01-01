import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Schematics } from '@/components/Schematics'
import { CodeBlock } from '@/components/CodeBlock'
import { Footer } from '@/components/Footer'
import { Rows } from '@/components/Rows'
import { getAllBlogSlugs, getBlogPost } from '@/lib/blog'
import './home.css'

const features = [
  { title: 'Demon', tag: 'Windows x64', desc: 'Reflective DLL / EXE / Service. Sleep obf, indirect syscalls, BOF.', href: '/docs/agents/demon' },
  { title: 'Tengu', tag: 'Linux ELF64', desc: 'HTTP/DNS/DoH/TCP. Sleep XOR, memfd, ELF BOF loader.', href: '/docs/agents/tengu' },
  { title: 'Python API', tag: 'Modules', desc: 'Custom modules in Python. Access sessions, loot, and task queue.', href: '/docs/python-api/overview' },
  { title: 'Pivoting', tag: 'Relay', desc: 'SMB pipe, TCP pivot, SOCKS5, reverse port forwarding.', href: '/docs/operator/pivoting' },
]

export default function Home() {
  const posts = getAllBlogSlugs()
    .map((slug) => getBlogPost(slug)!)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, 3)

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--navbar-height)' }}>

        <div className="dark-zone home-dark">
          <section className="top">
            <div className="top__mark" aria-hidden="true">
              <span>MUGEN</span>
              <img src="/logomugen-hero.png" alt="" />
            </div>
            <h1 className="h-display">Open-source command and control.</h1>
            <p className="top__lede">
              Mugen is a fork of Havoc (GPL-3.0), extended with the Tengu Linux agent, a Python module API, and additional post-exploitation tooling.
            </p>
            <div className="top__actions">
              <Link href="/docs/agents" className="btn btn--outline">Choose agent</Link>
              <Link href="/docs/getting-started/installation" className="btn btn--solid">Get started</Link>
              <a href="#schematics" className="btn">Schematics</a>
              <a href="https://github.com/MugenFramework/Mugen" target="_blank" rel="noopener" className="btn">GitHub</a>
            </div>
            <p className="top__release">
              <a href="https://github.com/MugenFramework/Mugen/releases/tag/My-Dress-Up-Darling-v0.2.0" target="_blank" rel="noopener">v0.2.0 My Dress-Up Darling</a>
              <Link href="/blog/mugen-v0.2-release">Release notes</Link>
            </p>
          </section>
        </div>

        <section className="home-wrap">
          <Rows rows={features} />
        </section>

        <Schematics />

        <section className="home-wrap" id="after-schematics">
          <h2 className="h-page">From the blog</h2>
          <Rows small rows={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, tag: p.date }))} />
        </section>

        <div className="dark-zone home-dark">
          <section className="home-wrap install">
            <div>
              <h2 className="h-page">Build it from source.</h2>
              <p>Three commands, then start the teamserver and connect the client.</p>
              <Link href="/docs/getting-started/installation" className="btn btn--solid">Requirements and first run</Link>
            </div>
            <CodeBlock data-language="bash">{`git clone https://github.com/MugenFramework/Mugen
cd Mugen
make

./mugen server --profile profiles/mugen.yaotl
./mugen client`}</CodeBlock>
          </section>
        </div>
        <Footer />
      </main>
    </>
  )
}
