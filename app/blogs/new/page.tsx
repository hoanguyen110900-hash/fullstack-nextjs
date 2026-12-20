import { redirect } from 'next/navigation'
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
  if (!user) redirect('/login')

  return <BlogForm />
}

export default NewBlog
