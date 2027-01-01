import Link from 'next/link'

export type Row = { href: string; title: string; tag?: string; desc?: string }

/** Full-width link list, the site's replacement for cards. External links open in a new tab. */
export function Rows({ rows, small }: { rows: Row[]; small?: boolean }) {
  return (
    <div className={small ? 'rows rows--small' : 'rows'}>
      {rows.map((r) => (
        <Link key={r.href} href={r.href} className="row" {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <span className="row__title">{r.title}</span>
          <span className="row__tag">{r.tag}</span>
          <span className="row__desc">{r.desc}</span>
          <span className="row__arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  )
}
