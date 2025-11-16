import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value }) =>
            supabaseResponse.cookies.set(name, value)
          )
        },
      },
    }
  )

  // DO NOT REMOVE
  const { data } = await supabase.auth.getClaims()
  const user = data?.claims

  // -----------------------------
  // ⭐ PUBLIC ROUTES — NO LOGIN REQUIRED
  // -----------------------------
  const publicRoutes = [
    '/sign-in',
    '/sign-up',
    '/reset',
    '/auth',       // auth callback
  ]

  const isPublic = publicRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  )

  if (isPublic) {
    return supabaseResponse
  }

  // -----------------------------
  // 🚫 BLOCKED ROUTES (not implemented yet)
  // -----------------------------
  const disallowedRoutes = [
    '/onboarding',
    '/wait',
  ]

  if (disallowedRoutes.some((r) => request.nextUrl.pathname.startsWith(r))) {
    const url = request.nextUrl.clone()
    url.pathname = '/sign-in'
    return NextResponse.redirect(url)
  }

  // -----------------------------
  // 🔐 PROTECTED ROUTES
  // requires active session
  // -----------------------------
  if (!user) {
    const url = request.nextUrl.clone()
    url.pathname = '/sign-in'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
