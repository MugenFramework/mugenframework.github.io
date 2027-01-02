import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Schematics } from '@/components/Schematics'
import { Zoom } from '@/components/Zoom'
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

        <div className="home-dark">
          <section className="top">
            <div className="petals" aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                // spread without Math.random, so server and client render the same
                <i key={i} style={{ left: `${(i * 37 + 5) % 100}%`, width: 8 + (i % 4) * 3, animationDuration: `${11 + (i % 5) * 2.5}s`, animationDelay: `${-((i * 53) % 190) / 10}s`, opacity: 0.16 + (i % 3) * 0.09 }} />
              ))}
            </div>
            <div className="top__mark" aria-hidden="true">
              <span>MUGEN</span>
              <Image src="/logomugen-hero.png" alt="" width={409} height={610} preload />
            </div>
            <h1 className="h-display">Open source Havoc, season two.</h1>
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

        <figure className="shot">
          <Zoom src="/screenshots/SMB-Pivot.png" alt="Mugen client: a Tengu session, two Demon sessions linked by an SMB pivot, and the Demon console">
            <Image src="/screenshots/SMB-Pivot.png" loading="eager" width={1918} height={1038} alt="Mugen client: a Tengu session, two Demon sessions linked by an SMB pivot, and the Demon console" />
          </Zoom>
        </figure>

        <section className="home-wrap why">
          <div>
            <h2 className="h-page">Why Mugen exists</h2>
            <p>
              <a href="https://github.com/HavocFramework/Havoc" target="_blank" rel="noopener noreferrer">Havoc</a>, by C5pider and its contributors, gave the community a C2 it could read, learn from and extend. Its authors now build a professional edition.
            </p>
            <p>
              Mugen carries on from the last public GPL-3.0 code, so an open source path stays available. It is an independent community project, not affiliated with the Havoc team, and not meant to compete with their professional work.
            </p>
          </div>
          <dl>
            <dt>Linux, too</dt>
            <dd>Tengu, a new agent written in C, next to the Demon inherited from Havoc.</dd>
            <dt>More ways out</dt>
            <dd>DNS and DNS-over-HTTPS listeners alongside HTTP(S).</dd>
            <dt>Built for a team</dt>
            <dd>Loot, aliases, notes and tasks shared through the teamserver.</dd>
          </dl>
        </section>

        <section className="home-wrap">
          <Rows rows={features} />
        </section>

        <Schematics />

        <section className="home-wrap" id="after-schematics">
          <h2 className="h-page">From the blog</h2>
          <Rows small rows={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, tag: p.date }))} />
        </section>

        <div className="home-dark">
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
