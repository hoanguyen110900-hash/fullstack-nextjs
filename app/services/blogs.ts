import { eq, sql } from 'drizzle-orm'
import { db } from '../../db'
import { blogs } from '../../db/schema'

export async function getBlogs() {
  return db.select().from(blogs).orderBy(blogs.id)
}

export async function addBlog(title: string, author: string, url: string) {
  await db.insert(blogs).values({ title, author, url })
}

export async function getBlogById(id: number) {
  if (!isBlogId(id)) return undefined

  const [blog] = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1)
  return blog
}

export async function incrementBlogLikes(id: number) {
  if (!isBlogId(id)) return false

  const [updated] = await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
    .returning({ id: blogs.id })

  return updated !== undefined
}

function isBlogId(id: number) {
  return Number.isInteger(id) && id > 0 && id <= 2_147_483_647
}
