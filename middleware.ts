import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isAuthPage = req.nextUrl.pathname.startsWith('/auth/')
  const isPublicFile = req.nextUrl.pathname.startsWith('/_next/') || 
                      req.nextUrl.pathname.startsWith('/api/') ||
                      req.nextUrl.pathname === '/favicon.ico'

  // Public pages that should be accessible without authentication
  const pathname = req.nextUrl.pathname
  const isPublicPage = 
    pathname === '/' ||
    pathname === '/trips' ||
    /^\/post\/[A-Za-z0-9_-]+$/.test(pathname)
  
  // Skip middleware for public files and API routes
  if (isPublicFile) {
    return NextResponse.next()
  }
  
  // Allow access to public pages
  if (isPublicPage) {
    return NextResponse.next()
  }

  // If user is not authenticated and not on auth page, redirect to signin
  if (!req.auth && !isAuthPage) {
    return NextResponse.redirect(new URL('/auth/signin', req.url))
  }
  
  // If user is authenticated and on auth page, redirect to home
  if (req.auth && isAuthPage) {
    return NextResponse.redirect(new URL('/', req.url))
  }
  
  return NextResponse.next()
})

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ]
}