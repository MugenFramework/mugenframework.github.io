'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { navigation, NavItem } from '@/lib/nav'

const withSlash = (href?: string) => (href ? (href.endsWith('/') ? href : `${href}/`) : '#')

function SidebarLink({ child, path }: { child: NavItem; path: string }) {
  const is = (href?: string) => path === href?.replace(/\/$/, '')
  const [open, setOpen] = useState(child.children?.some((c) => is(c.href)) ?? false)

  return (
    <div>
      <div className="side__row">
        <Link href={withSlash(child.href)} aria-current={is(child.href) ? 'page' : undefined}>{child.title}</Link>
        {child.children && (
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={`Toggle ${child.title}`}>
            {open ? '▴' : '▾'}
          </button>
        )}
      </div>
      {open && (
        <div className="side__sub">
          {child.children?.map((sub) => (
            <Link key={sub.href} href={withSlash(sub.href)} aria-current={is(sub.href) ? 'page' : undefined}>{sub.title}</Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function Sidebar({ open, onClose }: { open?: boolean; onClose?: () => void }) {
  const path = usePathname().replace(/\/$/, '')

  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-[39] bg-black/60 lg:hidden" />}
      <aside className={`dark-zone side ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {navigation.map((group) => (
          <div key={group.title} className="side__group">
            <p className="side__title">{group.title}</p>
            {group.items?.map((child) => (
              <SidebarLink key={child.href} child={child} path={path} />
            ))}
          </div>
        ))}
      </aside>
    </>
  )
}
