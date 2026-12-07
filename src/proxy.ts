import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configured, SUPABASE_KEY, SUPABASE_URL, timedFetch } from "@/lib/supabase/env";

export async function proxy(req: NextRequest) {
  const protectedPath = req.nextUrl.pathname.startsWith("/app");
  const toLogin = (query: string) => {
    const url = req.nextUrl.clone();
    url.pathname = "/login"; url.search = query;
    return NextResponse.redirect(url);
  };
  if (!configured) return protectedPath ? toLogin("?error=setup") : NextResponse.next();
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    global: { fetch: timedFetch },
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await sb.auth.getUser();
  if (!user && protectedPath) return toLogin(`?next=${encodeURIComponent(req.nextUrl.pathname + req.nextUrl.search)}`);
  return res;
}

export const config = { matcher: ["/app/:path*", "/login", "/signup", "/reset-password"] };
