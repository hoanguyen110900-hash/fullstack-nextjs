import Card from '@/app/components/Card'
import { SubmitButton } from '@/app/components/Form'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getCurrentUser } from '../../services/sessions'
import { isOnReadingList } from '../../services/readingList'
import { addToReadingList, likeBlog } from '../../actions/blogs'
import { getBlogById } from '../../services/blogs'

type BlogDetailProps = {
  params: Promise<{ id: string }>
}

export default function BlogPage({ params }: BlogDetailProps) {
  return (
    <main className='max-w-[50rem]'>
      <Link className='mb-4 inline-block' href='/blogs'>
        Back to blogs
      </Link>
      <Suspense fallback={<p>Loading blog…</p>}>
        <BlogDetails params={params} />
      </Suspense>
    </main>
  )
}

async function BlogDetails({ params }: BlogDetailProps) {
  const { id } = await params

  if (!/^[1-9]\d*$/.test(id)) {
    notFound()
  }

  const [blog, user] = await Promise.all([getBlogById(Number(id)), getCurrentUser()])
  if (!blog) {
    notFound()
  }

  const canSave = user && user.id !== blog.userId
  const saved = canSave && await isOnReadingList(user.id, blog.id)

  return (
    <Card as='article' data-testid='blog-detail'>
      <h1 data-testid='blog-title'>{blog.title}</h1>
      <p data-testid='blog-author'>Author: {blog.author}</p>
      {blog.url && (
        <p>
          URL: <a href={blog.url}>{blog.url}</a>
        </p>
      )}
      <p className='mt-2 border-t border-line pt-3 font-semibold text-ink'>Likes: {blog.likes}</p>
      <form action={likeBlog}>
        <input type='hidden' name='id' value={blog.id} />
        <SubmitButton>Like</SubmitButton>
      </form>
      {canSave && (
        saved ? (
          <Link href='/me'>View in my reading list</Link>
        ) : (
          <form action={addToReadingList.bind(null, blog.id)}>
            <SubmitButton data-testid='add-to-reading-list-button'>Add to reading list</SubmitButton>
          </form>
        )
      )}
    </Card>
  )
}
