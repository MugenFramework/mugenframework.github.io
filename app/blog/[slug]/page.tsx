import { notFound } from 'next/navigation'
import { getBlogPost, getAllBlogSlugs } from '@/lib/blog'
import { MdxContent } from '@/components/MdxContent'
import { Navbar } from '@/components/Navbar'
import { PageHead } from '@/components/PageHead'
import { Footer } from '@/components/Footer'
import { BlogPostHero, type BlogHeroConfig } from '@/components/BlogPostHero'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }))
}

const BLOG_BANNERS: Record<string, BlogHeroConfig> = {
  'linux-elf-bof': {
    src: '/blog/tengu-elf-bof-dots.png',
    alt: 'A Tengu mask before a red moon, drawn in halftone dots',
    badge: 'Tengu',
  },
  'mugen-v0.1-release': {
    src: '/blog/mugen-v0-1-dots.png',
    alt: 'A girl and a boy under cherry blossoms, drawn in halftone dots',
    badge: 'v0.1 release',
    caption: 'First public Mugen release - Tengu, multi-transport C2, operator UI.',
  },
  'mugen-v0.2-release': {
    src: '/blog/mugen-v0-2-dots.png',
    alt: 'A girl resting her chin on her hand in front of her screen, drawn in halftone dots',
    badge: 'v0.2.0 release',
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
      ) : (
        <div style={{ paddingTop: 'var(--navbar-height)' }}>
          <PageHead title={post.title} mark="BLOG">
            <p>{[post.date, post.author].filter(Boolean).join(' · ')}</p>
          </PageHead>
        </div>
      )}
      <main style={{ maxWidth: '52rem', margin: '0 auto', padding: '3rem 1.5rem 6rem' }}>
        <MdxContent source={post.content} />
      </main>
      <Footer />
    </>
  )
}
