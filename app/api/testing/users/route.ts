import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { db } from '@/db'
import { users } from '@/db/schema'

export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'This endpoint is not available in production' },
      { status: 403 },
    )
  }

  if (process.env.E2E_TEST !== '1') {
    return NextResponse.json({ error: 'Start the Playwright test server first.' }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const { username, name, password } = body ?? {}
  if (
    typeof username !== 'string' || !username.trim() ||
    typeof name !== 'string' || !name.trim() ||
    typeof password !== 'string' || !password
  ) {
    return NextResponse.json(
      { error: 'Username, name and password are required.' },
      { status: 400 },
    )
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const [user] = await db.insert(users)
    .values({ username: username.trim(), name: name.trim(), passwordHash })
    .onConflictDoNothing({ target: users.username })
    .returning({ id: users.id, username: users.username, name: users.name })

  if (!user) {
    return NextResponse.json({ error: 'Username already exists.' }, { status: 409 })
  }

  return NextResponse.json(user, { status: 201 })
}
