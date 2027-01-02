import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypePrettyCode from 'rehype-pretty-code'
import { Zoom } from './Zoom'
import { CodeBlock } from './CodeBlock'
import { slugify } from '@/lib/headings'

function getTextId(children: React.ReactNode, seen: Record<string, number>): string {
  const text = (function extract(node: React.ReactNode): string {
    if (typeof node === 'string') return node
    if (Array.isArray(node)) return node.map(extract).join('')
    if (node && typeof node === 'object' && 'props' in node)
      return extract((node.props as { children?: React.ReactNode }).children)
    return ''
  })(children)
  const base = slugify(text)
  const count = seen[base] ?? 0
  seen[base] = count + 1
  return count === 0 ? base : `${base}-${count}`
}

const baseComponents = {
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => <CodeBlock {...props} />,
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="table">
      <table {...props} />
    </div>
  ),
  img: ({ alt, src, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const url = String(src)
    const icon = url.endsWith('.svg')
    // Markdown images carry no dimensions: 0 plus auto sizing keeps their natural size
    const image = <Image {...props} src={url} alt={alt ?? ''} width={0} height={0} style={{ width: icon ? '72px' : 'auto', height: 'auto' }} />
    return <span className="figure">{icon ? image : <Zoom src={url} alt={alt ?? ''}>{image}</Zoom>}</span>
  },
}

const rehypePrettyCodeOptions = {
  theme: 'github-dark-dimmed',
  keepBackground: false,
}

export async function MdxContent({ source }: { source: string }) {
  // Per-render seen map: ensures duplicate heading texts get unique ids (setup, setup-1, ...)
  const seen: Record<string, number> = {}

  const components = {
    ...baseComponents,
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2 {...props} id={getTextId(children, seen)}>{children}</h2>
    ),
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3 {...props} id={getTextId(children, seen)}>{children}</h3>
    ),
  }

  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            format: 'md',
            remarkPlugins: [remarkGfm],
            rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions]],
          },
        }}
      />
    </div>
  )
}
