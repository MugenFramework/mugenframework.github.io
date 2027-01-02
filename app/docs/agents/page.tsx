import Image from 'next/image'
import { DocsLayout } from '@/components/DocsLayout'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agents',
  description: 'Choose the right Mugen agent for your target environment.',
}

const demonFeatures = [
  'Reflective DLL / EXE / Service',
  'BOF execution via CoffeeLdr',
  '.NET assembly execution',
  'Sleep obfuscation (Ekko, Zilean, Foliage)',
  'Indirect syscalls + AMSI/ETW bypass',
  'Token steal & impersonation',
  'Kerberos operations',
  'SMB named pipe + TCP pivot',
]

const tenguFeatures = [
  'Single ELF64, no dependencies',
  'ELF BOF inline-execute',
  'memfd in-memory execution',
  'XOR sleep obfuscation',
  'Credential harvesting',
  'Keylogger (X11 / /dev/input)',
  'Persistence (cron, systemd, bash)',
  'SOCKS5 + reverse port forward',
]

const agents = [
  {
    name: 'Demon', mask: '/demon.svg', os: 'Windows · C + ASM', href: '/docs/agents/demon', features: demonFeatures,
    description: 'The default Windows implant. Full-featured post-exploitation toolkit targeting x64 Windows 7 and later, forked from Havoc and extended with additional evasion capabilities.',
  },
  {
    name: 'Tengu', mask: '/tengu.svg', os: 'Linux · C', href: '/docs/agents/tengu', features: tenguFeatures,
    description: 'A lightweight Linux implant that ships as a single ELF64 binary with zero runtime dependencies. Covers the full post-exploitation lifecycle on Linux targets.',
  },
]

export default function AgentsPage() {
  return (
    <DocsLayout>
      <PageHead title="Choose your agent" mark="AGENTS">
        <p>
          Mugen ships two agents built for different environments. Pick the one that matches your target,
          they share the same C2 infrastructure and operator workflow.
        </p>
      </PageHead>
      <div className="agents">
        {agents.map((a) => (
          <section key={a.name} className="agent">
            <Image src={a.mask} alt="" width={240} height={280} loading="eager" className="agent__mask" />
            <div>
              <h2>{a.name}</h2>
              <small>{a.os}</small>
            </div>
            <p>{a.description}</p>
            <ul>
              {a.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <Link href={a.href} className="btn btn--solid">{a.name} docs →</Link>
          </section>
        ))}
      </div>
    </DocsLayout>
  )
}
