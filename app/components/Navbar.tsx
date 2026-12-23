'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <nav className='flex flex-wrap items-center gap-x-[clamp(0.75rem,3vw,1.5rem)] gap-y-3 bg-[#202f28] px-[max(var(--spacing-gutter),calc((100%_-_65rem)/2))] py-3 [&_a]:font-semibold [&_a]:text-surface [&_a]:no-underline [&_a:hover]:underline [&_:focus-visible]:outline-[#a7e4c9]'>
      <Link href='/'>Home</Link>
      <Link href='/blogs' aria-label='blogs'>Blogs</Link>
      <Link href='/users'>Users</Link>
      {status === 'authenticated' && (
        <>
          <Link href='/blogs/new'>Create New</Link>
          <div className='ms-auto flex min-w-0 items-center gap-4 text-[0.9375rem] text-[#c8dbd0] max-sm:w-full max-sm:justify-between max-sm:border-t max-sm:border-[#43594d] max-sm:pt-3'>
            <Link href='/me' aria-label='me' className='wrap-anywhere'>{session.user?.name || 'My profile'}</Link>
            <button
              className='button min-h-9.5 rounded-full border-[#89a496] bg-transparent py-1.5 text-surface hover:bg-surface hover:text-ink'
              type='button'
              onClick={() => signOut()}
            >
              Logout
            </button>
          </div>
        </>
      )}
      {status === 'unauthenticated' && (
        <>
          <Link href='/login' aria-label='login'>Login</Link>
          <Link href='/register' aria-label='register'>Register</Link>
        </>
      )}
    </nav>
  )
}
