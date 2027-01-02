import Image from 'next/image'
import { DocsLayout } from '@/components/DocsLayout'
import { MdxContent } from '@/components/MdxContent'
import { AgentTabView } from '@/components/AgentTabView'
import { getDoc } from '@/lib/content'
import { PageHead } from '@/components/PageHead'
import { Rows } from '@/components/Rows'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demon',
  description: 'Demon Windows agent documentation - commands, C2 profiles and OPSEC guidance.',
}

const commandGroups = [
  { title: 'File System',      href: '/docs/agents/demon/commands/filesystem',    desc: 'dir, cd, pwd, cat, download, upload, mkdir, remove, cp, mv' },
  { title: 'Execution',        href: '/docs/agents/demon/commands/execution',     desc: 'shell, powershell, inline-execute, dotnet, shellcode, dll' },
  { title: 'Processes',        href: '/docs/agents/demon/commands/processes',     desc: 'proc list/kill/create/modules/grep/memory, screenshot' },
  { title: 'Tokens',           href: '/docs/agents/demon/commands/tokens',        desc: 'token steal/impersonate/make/find/list/privs/revert/clear' },
  { title: 'Network Recon',    href: '/docs/agents/demon/commands/network-recon', desc: 'net domain/logons/sessions/share/localgroup/group/users' },
  { title: 'Kerberos',         href: '/docs/agents/demon/commands/kerberos',      desc: 'luid, klist, ptt, purge' },
  { title: 'Jobs & Transfers', href: '/docs/agents/demon/commands/jobs',          desc: 'job list/suspend/resume/kill, task list/clear, transfer ...' },
  { title: 'Pivoting',         href: '/docs/agents/demon/commands/pivoting',      desc: 'pivot connect/tcp, socks add/kill, rportfwd add/remove' },
  { title: 'Config',           href: '/docs/agents/demon/commands/config',        desc: 'implant.sleep-obf, memory.alloc, inject.spawn64, ...' },
]

const CommandsOverview = () => <Rows small rows={commandGroups} />

export default async function DemonPage() {
  const tabs = [
    { title: 'Overview',    slug: ['agents', 'demon'] },
    { title: 'C2 Profiles', slug: ['agents', 'demon', 'c2-profiles'] },
    { title: 'OPSEC',       slug: ['agents', 'demon', 'opsec'] },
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
      <PageHead title="Demon" mark="DEMON">
        <p>Agent for Windows.</p>
        <Image src="/demon.svg" alt="" width={240} height={280} loading="eager" className="head__mask" />
      </PageHead>
      <div className="doc">
        <div className="doc__main">
          <AgentTabView sections={sections} />
        </div>
      </div>
    </DocsLayout>
  )
}
