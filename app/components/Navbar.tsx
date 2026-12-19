'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <nav>
      <Link href='/'>Home</Link>
      <Link href='/blogs'>Blogs</Link>
      <Link href='/users'>Users</Link>
      {status === 'authenticated' && (
        <>
          <Link href='/blogs/new'>Create New</Link>
          <div className='nav-account'>
            <span>{session.user?.name}</span>
            <button type='button' onClick={() => signOut()}>Logout</button>
          </div>
        </>
      )}
      {status === 'unauthenticated' && (
        <>
          <Link href='/login'>Login</Link>
          <Link href='/register'>Register</Link>
        </>
      )}
    </nav>
  )
}
