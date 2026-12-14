import Link from 'next/link'
import { Suspense } from 'react'
import { getBlogs } from '../services/blogs'

export default function BlogsPage({ searchParams }) {
  return (
    <main>
      <h1>Blogs</h1>

      <Suspense fallback={<p>Loading blogs…</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

async function BlogList({ searchParams }) {
  const { filter } = await searchParams
  const term = (Array.isArray(filter) ? filter[0] : filter) ?? ''
  const query = term.trim().toLowerCase()
  const blogs = getBlogs()
    .filter((blog) => blog.title.toLowerCase().includes(query))
    .sort((a, b) => b.likes - a.likes)

  return (
    <>
      <form action='/blogs' method='get'>
        <label>
          Search by title{' '}
          <input type='search' name='filter' defaultValue={term} />
        </label>{' '}
        <button type='submit'>Search</button>
      </form>

      {blogs.length === 0 && <p>No blogs match your search.</p>}

      {blogs.map((blog) => (
        <div key={blog.id} className='blog'>
          <h2>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </h2>
          <p>Author: {blog.author}</p>

          {blog.url && (
            <p>
              URL: <a href={blog.url}>{blog.url}</a>
            </p>
          )}

          <p>Likes: {blog.likes}</p>
        </div>
      ))}
    </>
  )
}
