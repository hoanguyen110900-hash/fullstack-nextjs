import type { ReactNode } from 'react'

type CardProps = {
  as?: 'div' | 'li' | 'article'
  children: ReactNode
}

export default function Card({ as: Tag = 'div', children }: CardProps) {
  return (
    <Tag className='card flex flex-col gap-2.5 text-muted [&_h1]:text-ink'>
      {children}
    </Tag>
  )
}
