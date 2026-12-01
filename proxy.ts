import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const password = process.env.DRAFTS_PASSWORD
  const auth = request.headers.get('authorization')
  if (password && auth === 'Basic ' + btoa('drafts:' + password)) {
    const response = NextResponse.next()
    response.headers.set('Cache-Control', 'private, no-store')
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }
  return new NextResponse('Drafts are private. Sign in with username drafts.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Writing drafts", charset="UTF-8"', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' }
  })
}

export const config = {
  matcher: ['/blog/why-ai-wont-solve-writing/:path*', '/writing/why-ai-wont-solve-writing/:path*', '/blog/drafts/:path*', '/blog/riemann-hypothesis/:path*', '/blog/riemann-hypothesis-part-2/:path*', '/writing/riemann-hypothesis/:path*', '/writing/riemann-hypothesis-part-2/:path*']
}
