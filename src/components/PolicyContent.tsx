'use client'

import { useMDXComponent } from 'next-contentlayer2/hooks'
import { MDX_COMPONENTS } from '@/components/mdx/MDXComponents'

export default function PolicyContent({ code }: { code: string }) {
  const MDXContent = useMDXComponent(code)
  return <MDXContent components={MDX_COMPONENTS as never} />
}
