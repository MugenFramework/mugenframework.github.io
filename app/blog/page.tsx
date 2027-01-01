import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { PageHead } from '@/components/PageHead'
import { Footer } from '@/components/Footer'
import { Rows } from '@/components/Rows'
import { getAllBlogSlugs, getBlogPost } from '@/lib/blog'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = getAllBlogSlugs()
    .map((slug) => getBlogPost(slug)!)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--navbar-height)' }}>
        <PageHead title="Blog" mark="BLOG">
          <p>Technical writeups and release notes.</p>
        </PageHead>
        <div className="page">
          <Rows small rows={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, tag: p.date, desc: p.description }))} />
        </div>
      </main>
      <Footer />
    </>
  )
}
