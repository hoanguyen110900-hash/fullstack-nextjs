import Link from 'next/link'

export default function Home() {
  return (
    <main className='py-[clamp(3rem,10vw,8rem)]'>
      <h1>Blog Application</h1>
      <p className='my-5 text-lg text-muted'>Welcome to the Next.js blog application!</p>
      <Link className='button' href='/blogs'>Browse blogs</Link>
    </main>
  )
}
