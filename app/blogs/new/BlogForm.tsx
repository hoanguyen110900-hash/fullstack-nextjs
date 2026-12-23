'use client'

import { FormCard, FormError, SubmitButton } from '@/app/components/Form'
import { useActionState, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useNotification } from '../../components/NotificationContext'
import { createBlog } from '../../actions/blogs'

export default function BlogForm() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [state, formAction, pending] = useActionState(
    async (previous: { error: string; success: boolean }, formData: FormData) => {
      const result = await createBlog(previous, formData)
      if (result.success) {
        showNotification('Blog created')
        router.push('/blogs')
      }
      return result
    },
    { error: '', success: false },
  )
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  return (
    <FormCard action={formAction} noValidate>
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
      <FormError message={state.error} />
      <SubmitButton data-testid='create-blog-button' disabled={pending || state.success}>
        {pending ? 'Creating…' : 'Create'}
      </SubmitButton>
    </FormCard>
  )
}
