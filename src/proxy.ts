import { type NextRequest, NextResponse } from 'next/server'

/** Every page has one address, and it ends in a slash. */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  if (pathname.endsWith('/')) return NextResponse.next()
  // Built from the raw path: Next would tidy the slash away again.
  return new NextResponse(null, { status: 308, headers: { Location: `${req.nextUrl.origin}${pathname.replace(/^\/+/, '/')}/${search}` } })
}

// Files, the dashboard and the APIs are left alone.
export const config = { matcher: ['/((?!admin(?:/|$)|api/|next/|_next/|a/|.*\\.[^/]+$).+)'] }
