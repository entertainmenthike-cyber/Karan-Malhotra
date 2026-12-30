import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { payload } from '@/lib/data'

export async function GET(req: Request) {
  const path = new URL(req.url).searchParams.get('path') || '/'
  // Only paths on this site, so the link cannot be used to send people elsewhere.
  if (!/^\/(?![\\/])[^\\]*$/.test(path)) return new Response('Not a page on this site.', { status: 400 })
  const { user } = await (await payload()).auth({ headers: req.headers })
  if (!user) return new Response('Sign in to the dashboard to preview.', { status: 403 })
  ;(await draftMode()).enable()
  redirect(path.replace(/^\/+/, '/'))
}
