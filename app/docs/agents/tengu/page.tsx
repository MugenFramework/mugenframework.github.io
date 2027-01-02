import Image from 'next/image'
import { DocsLayout } from '@/components/DocsLayout'
import { MdxContent } from '@/components/MdxContent'
import { AgentTabView } from '@/components/AgentTabView'
import { getDoc } from '@/lib/content'
import { PageHead } from '@/components/PageHead'
import { Rows } from '@/components/Rows'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tengu',
  description: 'Tengu Linux agent documentation - commands, C2 profiles and OPSEC guidance.',
}

const commandGroups = [
  { title: 'Identity',       href: '/docs/agents/tengu/commands/identity',      desc: 'whoami, id, env, pwd' },
  { title: 'File System',    href: '/docs/agents/tengu/commands/filesystem',    desc: 'ls, cd, pwd, cat, download, upload, mkdir, rm, cp, chmod' },
  { title: 'Processes',      href: '/docs/agents/tengu/commands/processes',     desc: 'ps, kill' },
  { title: 'Execution',      href: '/docs/agents/tengu/commands/execution',     desc: 'shell, memfd, inline-execute, screenshot' },
  { title: 'Network Recon',  href: '/docs/agents/tengu/commands/network-recon', desc: 'netstat, arp, route, ifconfig, portscan' },
  { title: 'Credentials',    href: '/docs/agents/tengu/commands/credentials',   desc: 'harvest, procdump, keylog' },
  { title: 'Persistence',    href: '/docs/agents/tengu/commands/persistence',   desc: 'persist cron/systemd/bash' },
  { title: 'Privesc',        href: '/docs/agents/tengu/commands/privesc',       desc: 'privesc (SUID, sudo, writable PATH, capabilities)' },
  { title: 'Pivoting',       href: '/docs/agents/tengu/commands/pivoting',      desc: 'socks5 start/stop, rportfwd add/list/rm, pivot tcp listen' },
]

const CommandsOverview = () => <Rows small rows={commandGroups} />

export default async function TenguPage() {
  const tabs = [
    { title: 'Overview',    slug: ['agents', 'tengu'] },
    { title: 'C2 Profiles', slug: ['agents', 'tengu', 'c2-profiles'] },
    { title: 'OPSEC',       slug: ['agents', 'tengu', 'opsec'] },
  ]

  const sections = [
    ...tabs.map((t) => ({
      title: t.title,
      content: <MdxContent source={getDoc(t.slug)?.content ?? ''} />,
    })),
  ]

  sections.splice(1, 0, {
    title: 'Commands',
    content: <CommandsOverview />,
  })

  return (
    <DocsLayout>
      <PageHead title="Tengu" mark="TENGU">
        <p>Agent for Linux.</p>
        <Image src="/tengu.svg" alt="" width={240} height={280} loading="eager" className="head__mask" />
      </PageHead>
      <div className="doc">
        <div className="doc__main">
          <AgentTabView sections={sections} />
        </div>
      </div>
    </DocsLayout>
  )
}
