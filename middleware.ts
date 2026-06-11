import { NextRequest, NextResponse } from 'next/server'

// Protect /admin routes. For local convenience, set NEXT_PUBLIC_DISABLE_AUTH=true to skip checks.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (!pathname.startsWith('/admin')) return NextResponse.next()

  if (process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true') return NextResponse.next()

  const cookie = req.cookies.get('mehndi_admin')
  if (cookie && cookie.value === '1') return NextResponse.next()

  // Redirect to admin login
  const url = req.nextUrl.clone()
  url.pathname = '/auth/login'
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/admin/:path*'],
}
