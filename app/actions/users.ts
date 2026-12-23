'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { getCurrentUser } from '../services/sessions'
import { redirect } from 'next/navigation'
import bcrypt from 'bcryptjs'
import { db } from '../../db'
import { users } from '../../db/schema'

export async function generateToken() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  await db.update(users)
    .set({ token: crypto.randomUUID() })
    .where(eq(users.id, user.id))

  revalidatePath('/me')
}

export const registerUser = async (
  _previous: { error: string; field: string },
  formData: FormData,
) => {
  const rawUsername = formData.get('username')
  const username = typeof rawUsername === 'string' ? rawUsername.trim() : ''
  const password = formData.get('password')
  const passwordConfirm = formData.get('passwordConfirm')

  if (username.length < 4) {
    return { field: 'username', error: 'Username must be at least 4 characters long.' }
  }
  if (typeof password !== 'string' || password.length < 4) {
    return { field: 'password', error: 'Password must be at least 4 characters long.' }
  }
  if (passwordConfirm !== password) {
    return { field: 'passwordConfirm', error: 'Passwords do not match.' }
  }

  const rawName = formData.get('name')
  const name = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : username
  const passwordHash = await bcrypt.hash(password, 10)
  const [created] = await db.insert(users)
    .values({ username, name, passwordHash })
    .onConflictDoNothing({ target: users.username })
    .returning({ id: users.id })

  if (!created) {
    return { field: 'username', error: 'That username is already taken.' }
  }

  redirect('/login')
}
