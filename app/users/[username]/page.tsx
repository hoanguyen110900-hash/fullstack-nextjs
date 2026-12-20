import Card from '@/app/components/Card'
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
      <header className='mb-6'>
        <div>
          <h1>{user.name}</h1>
          <p>@{user.username}</p>
        </div>
      </header>
      <h2 className='mb-3'>Blogs</h2>
      {blogs.length === 0 ? (
        <p>This user has no blogs yet.</p>
      ) : (
        <ul className='card-grid'>
          {blogs.map((blog) => (
            <Card as='li' key={blog.id}>
              <h2>
                <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
              </h2>
              <p>Likes: {blog.likes}</p>
            </Card>
          ))}
        </ul>
      )}
    </>
  )
}
