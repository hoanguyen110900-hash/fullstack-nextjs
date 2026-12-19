'use client'

import { useActionState, useState } from 'react'
import { createBlog } from '../../actions/blogs'

export default function BlogForm() {
  const [state, formAction, pending] = useActionState(createBlog, { error: '' })
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  return (
    <form className='form-card' action={formAction} noValidate>
      <label>
        Title
        <input name='title' required minLength={5} value={title}
          onChange={event => setTitle(event.target.value)} />
      </label>
      <label>
        Author
        <input name='author' required minLength={5} value={author}
          onChange={event => setAuthor(event.target.value)} />
      </label>
      <label>
        URL
        <input type='url' name='url' required pattern='[Hh][Tt][Tt][Pp][Ss]?://.+'
          title='Start with http:// or https://' value={url}
          onChange={event => setUrl(event.target.value)} />
      </label>
      {state.error && <p className='form-error' role='alert'>{state.error}</p>}
      <button type='submit' disabled={pending}>{pending ? 'Creating…' : 'Create'}</button>
    </form>
  )
}
