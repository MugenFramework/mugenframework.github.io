'use client'

import Link from 'next/link'
import { navigation } from '@/lib/nav'

interface Crumb {
  label: string
  href?: string
}

function normDocHref(h: string) {
  return h.replace(/\/$/, '')
}

function findPageTitle(href: string): { section: string; page: string } | null {
  const target = normDocHref(href)
  for (const section of navigation) {
    for (const item of section.items ?? []) {
      if (item.href && normDocHref(item.href) === target) {
        return { section: section.title, page: item.title }
      }
    }
  }
  return null
}

export function Breadcrumb({ slug }: { slug: string[] }) {
  const href = `/docs/${slug.join('/')}`
  const found = findPageTitle(href)

  const crumbs: Crumb[] = [{ label: 'Docs', href: '/docs/getting-started/installation' }]

  if (found) {
    crumbs.push({ label: found.section })
    crumbs.push({ label: found.page })
  } else {
    // fallback: humanize each slug segment
    slug.forEach((seg, i) => {
      const label = seg
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
      crumbs.push({ label, href: i === slug.length - 1 ? undefined : `/docs/${slug.slice(0, i + 1).join('/')}` })
    })
  }

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex gap-2">
          {i > 0 && <i aria-hidden="true">/</i>}
          {crumb.href ? (
            <Link href={crumb.href}>{crumb.label}</Link>
          ) : (
            <span aria-current={i === crumbs.length - 1 ? 'page' : undefined}>{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
