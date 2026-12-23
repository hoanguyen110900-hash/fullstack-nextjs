import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { db } from '@/db'
import { blogs, readingList, users } from '@/db/schema'

export async function DELETE() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'This endpoint is not available in production' },
      { status: 403 },
    )
  }

  if (process.env.E2E_TEST !== '1') {
    return NextResponse.json({ error: 'Start the Playwright test server first.' }, { status: 403 })
  }

  await db.execute(sql`TRUNCATE TABLE ${readingList}, ${blogs}, ${users} RESTART IDENTITY`)
  return new NextResponse(null, { status: 204 })
}
