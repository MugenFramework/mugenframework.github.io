import Image from 'next/image'
export type BlogHeroConfig = {
  src: string
  alt: string
  badge?: string
  caption?: string
}

export function BlogPostHero({
  config,
  title,
  date,
  author,
}: {
  config: BlogHeroConfig
  title: string
  date?: string
  author?: string
}) {
  const byline = [date, author].filter(Boolean).join(' · ')

  return (
    <header className="blog-post-hero">
      <div className="blog-post-hero__frame">
        <Image src={config.src} alt={config.alt} width={1600} height={800} preload className="blog-post-hero__img" />
        <div className="blog-post-hero__shade" aria-hidden />
        <div className="blog-post-hero__overlay">
          {config.badge && <span className="blog-post-hero__badge">{config.badge}</span>}
          <h1 className="blog-post-hero__title">{title}</h1>
          {byline && <p className="blog-post-hero__byline">{byline}</p>}
          {config.caption && <p className="blog-post-hero__caption">{config.caption}</p>}
        </div>
      </div>
    </header>
  )
}