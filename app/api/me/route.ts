import { getUserByToken } from '@/app/services/users'

export async function GET(request: Request) {
  const authorization = request.headers.get('authorization') ?? ''
  const token = /^Bearer +([^\s,]+)$/i.exec(authorization)?.[1]
  const user = token ? await getUserByToken(token) : null

  if (!user) {
    return Response.json(
      { error: 'Missing or invalid API token' },
      {
        status: 401,
        headers: { 'WWW-Authenticate': 'Bearer', 'Cache-Control': 'no-store' },
      },
    )
  }

  return Response.json(user, { headers: { 'Cache-Control': 'no-store' } })
}
