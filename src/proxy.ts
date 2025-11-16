// src/proxy.ts
import { type NextRequest } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

// MUST export a function called `proxy` or default export.
export async function proxy(request: NextRequest) {
  return updateSession(request)
}

// Same matchers as before
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
