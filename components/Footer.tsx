import Link from 'next/link'

const links = [
  ['Demon', '/docs/agents/demon'], ['Tengu', '/docs/agents/tengu'], ['Docs', '/docs/getting-started/installation'], ['Blog', '/blog'],
  ['Community', '/community'], ['Contact', '/contact'], ['GitHub', 'https://github.com/MugenFramework/Mugen'], ['Fork of Havoc', 'https://github.com/HavocC2/Havoc'],
]

export function Footer() {
  return (
    <footer className="dark-zone foot">
      <nav aria-label="Footer">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
        <span>GPL-3.0</span>
      </nav>
      <div className="foot__mark" aria-hidden="true">無限 MUGEN</div>
    </footer>
  )
}
