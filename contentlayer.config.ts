import { defineDocumentType, makeSource } from 'contentlayer2/source-files'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

export const Policy = defineDocumentType(() => ({
  name: 'Policy',
  filePathPattern: `policies/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    category: { type: 'string', required: true },
    categoryLabel: { type: 'string', required: true },
    tldr: { type: 'string', required: true },
    lastUpdated: { type: 'date', required: true },
    owner: { type: 'string', required: true },
    tags: { type: 'list', of: { type: 'string' }, required: false },
    sources: { type: 'json', required: false },
    status: {
      type: 'enum',
      options: ['draft', 'review', 'published'],
      required: true,
      default: 'draft',
    },
    featuredStat: { type: 'string', required: false },
    featuredStatLabel: { type: 'string', required: false },
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => doc._raw.sourceFileName.replace(/\.mdx$/, ''),
    },
    categorySlug: {
      type: 'string',
      resolve: (doc) => doc._raw.sourceFileDir.replace('policies/', ''),
    },
    url: {
      type: 'string',
      resolve: (doc) => {
        const categorySlug = doc._raw.sourceFileDir.replace('policies/', '')
        const slug = doc._raw.sourceFileName.replace(/\.mdx$/, '')
        return `/policies/${categorySlug}/${slug}`
      },
    },
  },
}))

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Policy],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeHighlight, rehypeSlug],
  },
})
