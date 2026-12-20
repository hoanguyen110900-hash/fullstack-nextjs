import { desc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { blogs, users } from '../../db/schema'

export async function getUsers() {
  return db
    .select({ id: users.id, name: users.name, username: users.username })
    .from(users)
    .orderBy(users.username)
}

export const getUsersWithBlogs = async (username: string) => {
  if (!username) return undefined

  return db.query.users.findFirst({
    columns: { id: true, name: true, username: true },
    where: eq(users.username, username),
    with: { blogs: { orderBy: [desc(blogs.likes), blogs.id] } },
  })
}

export async function getUserByToken(token: string) {
  return db.query.users.findFirst({
    columns: { id: true, name: true, username: true },
    where: eq(users.token, token),
    with: {
      blogs: true,
    },
  })
}
