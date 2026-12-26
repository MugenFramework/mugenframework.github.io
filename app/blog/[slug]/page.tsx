import { notFound } from 'next/navigation'
import { getBlogPost, getAllBlogSlugs } from '@/lib/blog'
import { MdxContent } from '@/components/MdxContent'
import { Navbar } from '@/components/Navbar'
import { BlogPostHero, type BlogHeroConfig } from '@/components/BlogPostHero'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }))
}

const BLOG_BANNERS: Record<string, BlogHeroConfig> = {
  'mugen-v0.1-release': {
    src: '/blog/mugen-v0-1-neon-banner.png',
    alt: 'Mugen v0.1 release art, cyberpunk neon romance theme',
    badge: 'v0.1 release',
    caption: 'First public Mugen release - Tengu, multi-transport C2, operator UI.',
  },
  'mugen-v0.2-release': {
    src: '/blog/mugen-v0-2-cerisiers-banner.png',
    alt: 'Mugen C2 client under neon cherry blossoms',
    badge: 'v0.2.0 release',
    caption: 'Mugen client - session graph and callbacks, sakura theme.',
  },
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  const banner = BLOG_BANNERS[slug]
  const ogImage = banner?.src

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: 'article',
      title: `${post.title} - Mugen`,
      description: post.description,
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: `${post.title} - Mugen`,
      description: post.description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()
  const banner = BLOG_BANNERS[slug]

  return (
    <>
      <Navbar />
      {banner ? (
        <BlogPostHero
          config={banner}
          title={post.title}
          date={post.date}
          author={post.author}
        />
      ) : null}
      <main
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: banner
            ? '1.75rem 2rem 5rem'
            : 'calc(var(--navbar-height) + 3rem) 2rem 5rem',
        }}
      >
        {!banner && (
          <>
            <h1
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '1.4rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--mu-text)',
                margin: 0,
                marginBottom: '0.5rem',
                lineHeight: 1.2,
              }}
            >
              {post.title}
            </h1>
            {post.date && (
              <p
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.6rem',
                  color: 'var(--mu-muted)',
                  marginTop: '0.4rem',
                  marginBottom: '2rem',
                }}
              >
                {post.date}
                {post.author ? ` - ${post.author}` : ''}
              </p>
            )}
          </>
        )}
        <hr
          style={{
            border: 'none',
            borderTop: '1px solid var(--mu-border)',
            marginBottom: '2rem',
            marginTop: banner ? 0 : undefined,
          }}
        />
        <MdxContent source={post.content} />
      </main>
    </>
  )
}