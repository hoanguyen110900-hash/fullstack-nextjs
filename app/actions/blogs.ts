'use server'

import { revalidatePath } from 'next/cache'
import { notFound, redirect } from 'next/navigation'
import { getCurrentUser } from '../services/sessions'
import { markEntryAsRead, saveToReadingList } from '../services/readingList'
import { addBlog, getBlogById, incrementBlogLikes } from '../services/blogs'

export async function createBlog(
  _previous: { error: string; success: boolean },
  formData: FormData,
) {
  function field(name: string) {
    const value = formData.get(name)
    return typeof value === 'string' ? value : ''
  }

  const result = await addBlog(field('title'), field('author'), field('url'))
  if (result) return { error: result.error, success: false }

  revalidatePath('/blogs')
  revalidatePath('/me')
  return { error: '', success: true }
}

export async function likeBlog(formData: FormData) {
  const id = formData.get('id')
  if (
    typeof id !== 'string' ||
    !/^[1-9]\d*$/.test(id) ||
    !(await incrementBlogLikes(Number(id)))
  ) {
    notFound()
  }

  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}

export async function addToReadingList(blogId: number) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const blog = await getBlogById(blogId)
  if (!blog) notFound()
  if (blog.userId !== user.id) {
    await saveToReadingList(user.id, blog.id)
  }

  revalidatePath(`/blogs/${blog.id}`)
  revalidatePath('/me')
}

export async function markBlogAsRead(blogId: number) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  if (!Number.isInteger(blogId) || blogId < 1 || blogId > 2_147_483_647) notFound()

  await markEntryAsRead(user.id, blogId)
  revalidatePath('/me')
}
