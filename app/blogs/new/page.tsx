import Link from 'next/link'
import { Suspense } from 'react'
import BlogForm from './BlogForm'
import { getCurrentUser } from '../../services/sessions'

const NewBlog = () => {
  return (
    <main className='max-w-[50rem]'>
      <h1>Create a new blog</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <AuthenticatedForm />
      </Suspense>
    </main>
  )
}

async function AuthenticatedForm() {
  const user = await getCurrentUser()
  if (!user) {
    return <p><Link href='/login'>Log in</Link> to create a blog.</p>
  }

  return <BlogForm />
}

export default NewBlog
