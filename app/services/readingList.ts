import { and, desc, eq } from 'drizzle-orm'
import { db } from '@/db'
import { blogs, readingList } from '@/db/schema'

export function getReadingList(userId: number) {
  return db
    .select({
      blogId: blogs.id,
      title: blogs.title,
      author: blogs.author,
      read: readingList.read,
    })
    .from(readingList)
    .innerJoin(blogs, eq(blogs.id, readingList.blogId))
    .where(eq(readingList.userId, userId))
    .orderBy(desc(readingList.id))
}

export async function isOnReadingList(userId: number, blogId: number) {
  const entry = await db.query.readingList.findFirst({
    columns: { id: true },
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  })
  return Boolean(entry)
}

export async function saveToReadingList(userId: number, blogId: number) {
  await db.insert(readingList).values({ userId, blogId }).onConflictDoNothing()
}

export async function markEntryAsRead(userId: number, blogId: number) {
  await db.update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)))
}
