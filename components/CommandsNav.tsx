'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface CommandGroup {
  title: string
  href: string
}

const demonGroups: CommandGroup[] = [
  { title: 'File System',    href: '/docs/agents/demon/commands/filesystem' },
  { title: 'Execution',      href: '/docs/agents/demon/commands/execution' },
  { title: 'Processes',      href: '/docs/agents/demon/commands/processes' },
  { title: 'Tokens',         href: '/docs/agents/demon/commands/tokens' },
  { title: 'Network Recon',  href: '/docs/agents/demon/commands/network-recon' },
  { title: 'Kerberos',       href: '/docs/agents/demon/commands/kerberos' },
  { title: 'Jobs',           href: '/docs/agents/demon/commands/jobs' },
  { title: 'Pivoting',       href: '/docs/agents/demon/commands/pivoting' },
  { title: 'Config',         href: '/docs/agents/demon/commands/config' },
]

const tenguGroups: CommandGroup[] = [
  { title: 'Identity',       href: '/docs/agents/tengu/commands/identity' },
  { title: 'File System',    href: '/docs/agents/tengu/commands/filesystem' },
  { title: 'Processes',      href: '/docs/agents/tengu/commands/processes' },
  { title: 'Execution',      href: '/docs/agents/tengu/commands/execution' },
  { title: 'Network Recon',  href: '/docs/agents/tengu/commands/network-recon' },
  { title: 'Credentials',    href: '/docs/agents/tengu/commands/credentials' },
  { title: 'Persistence',    href: '/docs/agents/tengu/commands/persistence' },
  { title: 'Privesc',        href: '/docs/agents/tengu/commands/privesc' },
  { title: 'Pivoting',       href: '/docs/agents/tengu/commands/pivoting' },
]

export function CommandsNav({ agent }: { agent: 'demon' | 'tengu' }) {
  const pathname = usePathname()
  const normalized = pathname.replace(/\/$/, '')
  const groups = agent === 'demon' ? demonGroups : tenguGroups
  const backHref = `/docs/agents/${agent}`

  return (
    <div className="cmds">
      <Link href={backHref}>← {agent === 'demon' ? 'Demon' : 'Tengu'}</Link>
      <div>
        {groups.map((g) => (
          <Link key={g.href} href={g.href} className="btn" aria-current={normalized === g.href.replace(/\/$/, '') ? 'page' : undefined}>
            {g.title}
          </Link>
        ))}
      </div>
    </div>
  )
}
