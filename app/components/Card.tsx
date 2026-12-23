import type { ReactNode } from 'react'

type CardProps = {
  as?: 'div' | 'li' | 'article'
  'data-testid'?: string
  children: ReactNode
}

export default function Card({ as: Tag = 'div', children, ...props }: CardProps) {
  return (
    <Tag {...props} className='card flex flex-col gap-2.5 text-muted [&_h1]:text-ink'>
      {children}
    </Tag>
  )
}
