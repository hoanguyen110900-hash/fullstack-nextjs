import Card from '@/app/components/Card'
import { SubmitButton } from '@/app/components/Form'
import Link from 'next/link'
import { Suspense } from 'react'
import { getBlogs } from '../services/blogs'

type BlogSearchProps = {
  searchParams: Promise<{ filter?: string | string[] }>
}

export default function BlogsPage({ searchParams }: BlogSearchProps) {
  return (
    <main>
      <header className='mb-6'>
        <h1>Blogs</h1>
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
      <form className='mb-6 flex flex-wrap items-end gap-3' action='/blogs' method='get'>
        <label className='min-w-0 flex-[1_1_16rem]'>
          Search by title
          <input data-testid='filter-input' type='search' name='filter' defaultValue={term} />
        </label>
        <SubmitButton data-testid='search-button'>Search</SubmitButton>
      </form>

      {blogs.length === 0 && (
        <p>
          {query
            ? 'No blogs match your search.'
            : 'No blogs have been created yet.'}
        </p>
      )}

      <div data-testid='blogs-list' className='card-grid'>
        {blogs.map((blog) => (
          <Card key={blog.id}>
            <h2>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            </h2>
            <p>Author: {blog.author}</p>

            {blog.url && (
              <p>
                URL: <a href={blog.url}>{blog.url}</a>
              </p>
            )}

            <p className='pt-3 font-semibold text-ink'>{blog.likes} {blog.likes === 1 ? 'like' : 'likes'}</p>
          </Card>
        ))}
      </div>
    </>
  )
}
