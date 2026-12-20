import Link from 'next/link'
import Card from '@/app/components/Card'
import { getReadingList } from '@/app/services/readingList'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { markBlogAsRead } from '@/app/actions/blogs'
import { generateToken } from '@/app/actions/users'
import { FormCard, SubmitButton } from '@/app/components/Form'
import { getCurrentUser } from '@/app/services/sessions'

export default function MePage() {
  return (
    <main className='max-w-[50rem]'>
      <Suspense fallback={<p>Loading profile…</p>}>
        <Profile />
      </Suspense>
    </main>
  )
}

async function Profile() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const entries = await getReadingList(user.id)

  return (
    <>
      <h1>{user.name}</h1>
      <p className='wrap-anywhere text-muted'>@{user.username}</p>
      <FormCard action={generateToken}>
        <h2>Personal API token</h2>
        {user.token ? (
          <>
            <code className='rounded-lg bg-paper p-3'>{user.token}</code>
            <p>Keep this token private. Generating a new one replaces it immediately.</p>
          </>
        ) : (
          <p>No token has been generated yet.</p>
        )}
        <SubmitButton>{user.token ? 'Generate new token' : 'Generate token'}</SubmitButton>
      </FormCard>
      <section className='mt-8'>
        <h2 className='mb-3'>My reading list</h2>
        <ReadingSection title='Unread' entries={entries.filter(entry => !entry.read)} />
        <ReadingSection title='Read' entries={entries.filter(entry => entry.read)} />
      </section>
    </>
  )
}

type ReadingSectionProps = {
  title: 'Unread' | 'Read'
  entries: Awaited<ReturnType<typeof getReadingList>>
}

function ReadingSection({ title, entries }: ReadingSectionProps) {
  return (
    <section className='mt-6'>
      <h3 className='mb-3 text-lg font-semibold'>{title} ({entries.length})</h3>
      {entries.length === 0 ? (
        title === 'Unread' ? (
          <p>No unread blogs. <Link href='/blogs'>Browse blogs</Link></p>
        ) : (
          <p>You haven’t marked any blogs as read yet.</p>
        )
      ) : (
        <ul className='card-grid'>
          {entries.map(entry => (
            <Card as='li' key={entry.blogId}>
              <h4 className='font-semibold'>
                <Link href={`/blogs/${entry.blogId}`}>{entry.title}</Link>
              </h4>
              <p>{entry.author}</p>
              {!entry.read && (
                <form action={markBlogAsRead.bind(null, entry.blogId)}>
                  <SubmitButton>Mark as read</SubmitButton>
                </form>
              )}
            </Card>
          ))}
        </ul>
      )}
    </section>
  )
}
