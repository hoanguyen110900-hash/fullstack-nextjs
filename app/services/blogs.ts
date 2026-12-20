import { eq, sql } from 'drizzle-orm'
import { db } from '../../db'
import { blogs, readingList } from '../../db/schema'
import { getCurrentUser } from './sessions'

export async function getBlogs() {
  return db.select().from(blogs).orderBy(blogs.id)
}

export async function addBlog(title: string, author: string, url: string) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: 'Please log in again to create a blog.' }
  }

  title = title.trim()
  author = author.trim()
  url = url.trim()
  if (title.length < 5) {
    return { error: 'Title must be at least 5 characters long.' }
  }
  if (author.length < 5) {
    return { error: 'Author must be at least 5 characters long.' }
  }
  if (!/^https?:\/\/[^\s/\?#]/i.test(url) || !URL.canParse(url)) {
    return { error: 'Enter a valid URL starting with http:// or https://.' }
  }

  // Create both records atomically, even with the HTTP database driver.
  await db.execute(sql`
    WITH created AS (
      INSERT INTO ${blogs} (title, author, url, user_id)
      VALUES (${title}, ${author}, ${url}, ${user.id})
      RETURNING id, user_id
    )
    INSERT INTO ${readingList} (user_id, blog_id)
    SELECT user_id, id FROM created
  `)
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
