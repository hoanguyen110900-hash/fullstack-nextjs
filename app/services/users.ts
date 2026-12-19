import { desc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { blogs, users } from '../../db/schema'

export async function getUsers() {
  return db.select().from(users).orderBy(users.username)
}

export const getUsersWithBlogs = async (username: string) => {
  if (!username) return undefined

  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: { orderBy: [desc(blogs.likes), blogs.id] } },
  })
}
