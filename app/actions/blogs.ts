'use server'

import { revalidatePath } from 'next/cache'
import { notFound, redirect } from 'next/navigation'
import { addBlog, incrementBlogLikes } from '../services/blogs'

export async function createBlog(_previous: { error: string }, formData: FormData) {
  function field(name: string) {
    const value = formData.get(name)
    return typeof value === 'string' ? value : ''
  }

  const result = await addBlog(field('title'), field('author'), field('url'))
  if (result) return result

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
