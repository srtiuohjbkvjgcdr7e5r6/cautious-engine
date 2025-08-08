import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // Authentication is disabled for testing
  // Simply allow all requests to pass through
  return NextResponse.next()

  // Original authentication logic (commented out)
  /*
  // Get the pathname of the request
  const path = request.nextUrl.pathname

  // Define public paths that don't require authentication
  const isPublicPath =
    path === "/" ||
    path === "/auth/signin" ||
    path === "/auth/signup" ||
    path === "/auth/forgot-password" ||
    path === "/pricing"

  // Get the token from the cookies
  const token = request.cookies.get("codebed_user")?.value

  // If the path requires authentication and there's no token, redirect to sign in
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/auth/signin", request.url))
  }

  // If the user is authenticated and trying to access auth pages, redirect to dashboard
  if (token && (path === "/auth/signin" || path === "/auth/signup")) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
  */
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/billing/:path*",
    "/editor/:path*",
    "/auth/:path*",
  ],
}
