import Link from 'next/link'

export default function Home() {
  return (
    <main className='home'>
      <h1>Blog Application</h1>
      <p>Welcome to the Next.js blog application!</p>
      <Link className='button' href='/blogs'>Browse blogs</Link>
    </main>
  )
}
