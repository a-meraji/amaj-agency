import { retired } from "@/lib/content/retired";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/lib/content/database";
import { supabaseConfig } from "@/lib/supabase/config";

function adminResponse(request: NextRequest) {
  const response = NextResponse.next({ request });
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/blogs/")) {
    if (!retired.has(pathname.slice("/blogs/".length))) return NextResponse.next();
    return new NextResponse(
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Article retired | Amaj Agency</title>
      <main style="max-width:36rem;margin:15vh auto;padding:1.5rem;font:1.2rem/1.6 system-ui">
      <h1>This article has been retired.</h1>
      <a href="/blogs">Explore Amaj’s learning platform guides</a></main></html>`,
      { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } },
    );
  }
  let response = adminResponse(request);
  if (!request.cookies.getAll().some(({ name }) => name.startsWith("sb-") && name.includes("-auth-token"))) {
    return response;
  }

  const { url, key } = supabaseConfig();
  const client = createServerClient<Database>(url, key, {
    cookieOptions: { httpOnly: true, secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        const nextResponse = adminResponse(request);
        for (const cookie of response.cookies.getAll()) nextResponse.cookies.set(cookie);
        for (const { name, value, options } of cookiesToSet) nextResponse.cookies.set(name, value, options);
        for (const [name, value] of Object.entries(headers)) nextResponse.headers.set(name, value);
        nextResponse.headers.set("Cache-Control", "private, no-store");
        response = nextResponse;
      },
    },
  });
  await client.auth.getClaims();
  return response;
}

export const config = { matcher: ["/admin/:path*", "/blogs/:slug"] };
