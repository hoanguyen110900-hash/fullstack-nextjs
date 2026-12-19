import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getUsersWithBlogs } from '../../services/users'

type UserPageProps = {
  params: Promise<{ username: string }>
}

export default function UserPage({ params }: UserPageProps) {
  return (
    <main>
      <Link className='blog-detail-back' href='/users'>
        Back to users
      </Link>
      <Suspense fallback={<p>Loading user…</p>}>
        <UserDetails params={params} />
      </Suspense>
    </main>
  )
}

async function UserDetails({ params }: UserPageProps) {
  const { username } = await params
  const user = await getUsersWithBlogs(username)
  if (!user) notFound()

  const { blogs } = user

  return (
    <>
      <header className='page-heading'>
        <div>
          <h1>{user.name}</h1>
          <p>@{user.username}</p>
        </div>
      </header>
      <h2>Blogs</h2>
      {blogs.length === 0 ? (
        <p>This user has no blogs yet.</p>
      ) : (
        <ul className='blog-grid user-list'>
          {blogs.map((blog) => (
            <li key={blog.id} className='blog'>
              <h2>
                <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
              </h2>
              <p>Likes: {blog.likes}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
