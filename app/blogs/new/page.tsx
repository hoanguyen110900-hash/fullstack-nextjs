import { connection } from 'next/server'
import { Suspense } from 'react'
import { createBlog } from '../../actions/blogs'
import { getUsers } from '../../services/users'

const NewBlog = () => {
  return (
    <main className='blog-create'>
      <h1>Create a new blog</h1>
      <Suspense fallback={<p>Loading users…</p>}>
        <BlogForm />
      </Suspense>
    </main>
  )
}

async function BlogForm() {
  await connection()
  const users = await getUsers()

  if (users.length === 0) {
    return <p>Create a user before adding a blog.</p>
  }

  return (
    <form className='blog-form' action={createBlog}>
      <label>
        User
        <select name='userId' required defaultValue=''>
          <option value='' disabled>Select a user</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>{user.username}</option>
          ))}
        </select>
      </label>
      <div>
        <label>
          Title
          <input type='text' name='title' required />
        </label>
      </div>
      <div>
        <label>
          Author
          <input type='text' name='author' required />
        </label>
      </div>
      <div>
        <label>
          URL
          <input type='url' name='url' />
        </label>
      </div>
      <button type='submit'>Create</button>
    </form>
  )
}

export default NewBlog
