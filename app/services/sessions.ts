import { auth } from '@/auth'
import { eq } from 'drizzle-orm'
import { db } from '../../db'
import { users } from '../../db/schema'

export const getCurrentUser = async () => {
  const session = await auth()
  if (!session?.user?.email) {
    return null
  }

  return db.query.users.findFirst({
    columns: { id: true, name: true, username: true, token: true },
    where: eq(users.username, session.user.email),
  })
}
