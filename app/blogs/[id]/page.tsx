import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { likeBlog } from '../../actions/blogs'
import { getBlogById } from '../../services/blogs'

type BlogDetailProps = {
  params: Promise<{ id: string }>
}

export default function BlogPage({ params }: BlogDetailProps) {
  return (
    <main className='blog-detail'>
      <Link className='blog-detail-back' href='/blogs'>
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

  const blog = await getBlogById(Number(id))
  if (!blog) {
    notFound()
  }

  return (
    <article className='blog'>
      <h1>{blog.title}</h1>
      <p>Author: {blog.author}</p>
      {blog.url && (
        <p>
          URL: <a href={blog.url}>{blog.url}</a>
        </p>
      )}
      <p className='blog-detail-likes'>Likes: {blog.likes}</p>
      <form action={likeBlog}>
        <input type='hidden' name='id' value={blog.id} />
        <button type='submit'>Like</button>
      </form>
    </article>
  )
}
