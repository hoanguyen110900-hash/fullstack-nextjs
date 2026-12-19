import Link from 'next/link'
import { connection } from 'next/server'
import { Suspense } from 'react'
import { getUsers } from '../services/users'

export default function UsersPage() {
  return (
    <main>
      <header className='page-heading'>
        <h1>Users</h1>
      </header>
      <Suspense fallback={<p>Loading users…</p>}>
        <UserList />
      </Suspense>
    </main>
  )
}

async function UserList() {
  await connection()
  const users = await getUsers()

  if (users.length === 0) {
    return <p>No users have been created yet.</p>
  }

  return (
    <ul className='blog-grid user-list'>
      {users.map((user) => (
        <li key={user.id} className='blog'>
          <h2><Link href={`/users/${encodeURIComponent(user.username)}`}>{user.name}</Link></h2>
          <p>@{user.username}</p>
        </li>
      ))}
    </ul>
  )
}
