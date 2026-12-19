'use server'

import { redirect } from 'next/navigation'
import bcrypt from 'bcryptjs'
import { db } from '../../db'
import { users } from '../../db/schema'

export const registerUser = async (
  _previous: { error: string },
  formData: FormData,
) => {
  const rawUsername = formData.get('username')
  const username = typeof rawUsername === 'string' ? rawUsername.trim() : ''
  const password = formData.get('password')
  const passwordConfirm = formData.get('passwordConfirm')

  if (username.length < 4) {
    return { error: 'Username must be at least 4 characters long.' }
  }
  if (typeof password !== 'string' || password.length < 4) {
    return { error: 'Password must be at least 4 characters long.' }
  }
  if (passwordConfirm !== password) {
    return { error: 'Passwords do not match.' }
  }

  const rawName = formData.get('name')
  const name = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : username
  const passwordHash = await bcrypt.hash(password, 10)
  const [created] = await db.insert(users)
    .values({ username, name, passwordHash })
    .onConflictDoNothing({ target: users.username })
    .returning({ id: users.id })

  if (!created) {
    return { error: 'That username is already taken.' }
  }

  redirect('/login')
}
