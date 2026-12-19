import Link from 'next/link'

export default function Navbar() {
  return (
    <nav>
      <Link href='/'>Home</Link>
      <Link href='/blogs'>Blogs</Link>
      <Link href='/users'>Users</Link>
    </nav>
  )
}
