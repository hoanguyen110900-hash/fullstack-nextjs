import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'

const components: MDXComponents = { a: Link, Link }

export function useMDXComponents(): MDXComponents {
  return components
}
