'use server'

import { revalidatePath } from 'next/cache'
import { notFound, redirect } from 'next/navigation'
import { addBlog, incrementBlogLikes } from '../services/blogs'

export async function createBlog(formData: FormData) {
  const title = formData.get('title')
  const author = formData.get('author')
  const url = formData.get('url')

  if (typeof title !== 'string' || !title.trim() ||
      typeof author !== 'string' || !author.trim() || typeof url !== 'string') {
    throw new Error('Enter a title and author.')
  }

  const blogUrl = url.trim()
  if (blogUrl) {
    const parsedUrl = URL.parse(blogUrl)
    if (!parsedUrl || !['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Enter a valid HTTP or HTTPS URL.')
    }
  }

  await addBlog(title.trim(), author.trim(), blogUrl)
  revalidatePath('/blogs')
  redirect('/blogs')
}

export async function likeBlog(formData: FormData) {
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[1-9]\d*$/.test(id) || !(await incrementBlogLikes(Number(id)))) {
    notFound()
  }

  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}
