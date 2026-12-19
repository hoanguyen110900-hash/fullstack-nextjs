import { eq, sql } from 'drizzle-orm'
import { db } from '../../db'
import { blogs, users } from '../../db/schema'

export async function getBlogs() {
  return db.select().from(blogs).orderBy(blogs.id)
}

export async function addBlog(title: string, author: string, url: string, userId: number) {
  const [user] = await db.select({ id: users.id }).from(users).where(eq(users.id, userId)).limit(1)
  if (!user) throw new Error('Select an existing user.')

  await db.insert(blogs).values({ title, author, url, userId })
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
