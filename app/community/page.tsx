import Image from 'next/image'
import { Navbar } from '@/components/Navbar'
import { PageHead } from '@/components/PageHead'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Community',
  description: 'The people behind Mugen and how to get involved.',
}

const maintainers = [
  {
    login: '0xbbuddha',
    name: '0xbbuddha',
    role: 'Author & maintainer',
    bio: 'Development of the Mugen framework: teamserver, client, Demon, Tengu, and operator tooling. Framework repos are published under the MugenFramework GitHub organization.',
    github: 'https://github.com/0xbbuddha',
    website: 'https://0xbbuddha.fr',
    twitter: 'https://x.com/0xbbuddha',
  },
]

export default function CommunityPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--navbar-height)' }}>
        <PageHead title="The people behind Mugen" mark="COMMUNITY">
          <p>
            Mugen is an open-source C2 framework built for red teamers.
            It started as a fork of Havoc and has since grown into its own project,
            with the Tengu Linux agent, a Python module API, and a focus on clean operator experience.
            Source code and modules live on{' '}
            <a href="https://github.com/MugenFramework">GitHub @MugenFramework</a>
            . Contributions from the community are welcome.
          </p>
        </PageHead>

        <div className="page">
          <h2 className="h-page">Maintainers</h2>
          {maintainers.map((m) => (
            <article key={m.login} className="maintainer">
              <Image src={`https://github.com/${m.login}.png?size=240`} alt={m.name} width={120} height={120} />
              <div>
                <h3>{m.name}</h3>
                <small>{m.role}</small>
                <p>{m.bio}</p>
                <div className="page__actions">
                  {[['GitHub', m.github], ['Website', m.website], ['X', m.twitter]].map(([label, href]) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn">{label}</a>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <h2 className="h-page">Discord</h2>
          <p>
            There is no Discord server at the moment. If the project gets enough traction, one might be created - or not.
            GitHub Issues remains the primary place for questions and bug reports.
          </p>

          <h2 className="h-page">Contributing</h2>
          <p>
            Contributions are welcome - bug reports, feature requests, documentation improvements,
            or new capabilities. Read the contributing guide before opening a pull request to understand
            the code style, commit conventions, and what kinds of changes are in scope.
          </p>
          <div className="page__actions">
            <a href="https://github.com/MugenFramework/Mugen/blob/main/CONTRIBUTING.MD" target="_blank" rel="noopener noreferrer" className="btn btn--solid">Read CONTRIBUTING.md →</a>
            <a href="https://github.com/MugenFramework/Mugen/issues" target="_blank" rel="noopener noreferrer" className="btn">Open an issue →</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
