import Link from 'next/link'
import { Suspense } from 'react'
import { getBlogs } from '../services/blogs'

type BlogSearchProps = {
  searchParams: Promise<{ filter?: string | string[] }>
}

export default function BlogsPage({ searchParams }: BlogSearchProps) {
  return (
    <main>
      <header className='page-heading'>
        <h1>Blogs</h1>
        <Link className='button' href='/blogs/new'>Create a blog</Link>
      </header>

      <Suspense fallback={<p>Loading blogs…</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

async function BlogList({ searchParams }: BlogSearchProps) {
  const { filter } = await searchParams
  const term = (Array.isArray(filter) ? filter[0] : filter) ?? ''
  const query = term.trim().toLowerCase()
  const blogs = (await getBlogs())
    .filter((blog) => blog.title.toLowerCase().includes(query))
    .sort((a, b) => b.likes - a.likes)

  return (
    <>
      <form className='search-form' action='/blogs' method='get'>
        <label>
          Search by title
          <input type='search' name='filter' defaultValue={term} />
        </label>
        <button type='submit'>Search</button>
      </form>

      {blogs.length === 0 && (
        <p>{query ? 'No blogs match your search.' : 'No blogs have been created yet.'}</p>
      )}

      <div className='blog-grid'>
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

            <p className='blog-likes'>Likes: {blog.likes}</p>
          </div>
        ))}
      </div>
    </>
  )
}
