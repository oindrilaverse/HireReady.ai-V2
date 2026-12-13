import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_ROUTES = [
  "/dashboard",
  "/analyzer",
  "/builder",
  "/cover-letter",
  "/interview",
  "/job-match",
  "/scan-history",
];

const PUBLIC_FAST_BYPASS = [
  "/",
  "/workspace",
  "/interview-arena",
  "/roadmap",
  "/analytics",
  "/pricing",
];

function isValidSupabaseConfig(url?: string, key?: string): url is string {
  if (!url || !key) return false;
  if (key.includes("placeholder") || url.includes("placeholder")) return false;
  return url.startsWith("https://") || url.startsWith("http://");
}

function tryDecodeJwtCookie(request: NextRequest, cookieName: string) {
  const authCookie = request.cookies.getAll().find((c) => c.name.startsWith(cookieName))?.value;
  if (!authCookie) return null;

  try {
    const tokenData = JSON.parse(decodeURIComponent(authCookie));
    const accessToken = Array.isArray(tokenData)
      ? tokenData[0]
      : tokenData?.access_token || tokenData;

    if (typeof accessToken !== "string") return null;
    const payloadPart = accessToken.split(".")[1];
    if (!payloadPart) return null;

    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    if (!payload?.sub) return null;

    return {
      id: payload.sub,
      email: payload.email,
      user_metadata: payload.user_metadata || {},
    };
  } catch {
    return null;
  }
}

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Fast-path: never run Supabase auth round-trips on public routes or API routes
  const isPurelyPublic =
    PUBLIC_FAST_BYPASS.some((r) => pathname === r) || pathname.startsWith("/api/");

  if (isPurelyPublic) {
    return NextResponse.next({ request: { headers: request.headers } });
  }

  const isProtectedRoute = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const isAuthRoute = pathname === "/login" || pathname === "/signup";

  if (!isProtectedRoute && !isAuthRoute) {
    return NextResponse.next({ request: { headers: request.headers } });
  }

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  // Only inspect cookies / Supabase if an sb-* auth cookie exists
  const allCookies = request.cookies.getAll();
  const hasAnySupabaseCookie = allCookies.some((c) => c.name.startsWith("sb-"));

  if (!hasAnySupabaseCookie) {
    if (isProtectedRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
    return response;
  }

  // Fast local JWT decode first (zero network latency)
  let user: { id: string; email?: string; user_metadata?: Record<string, any> } | null =
    tryDecodeJwtCookie(request, "sb-hireready-auth-token");

  // Only call remote Supabase getUser() if local token wasn't decoded AND env vars are valid
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!user && isValidSupabaseConfig(supabaseUrl, supabaseKey)) {
    try {
      const supabase = createServerClient(supabaseUrl, supabaseKey!, {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          set(name: string, value: string, options: CookieOptions) {
            request.cookies.set({ name, value, ...options });
            response = NextResponse.next({ request: { headers: request.headers } });
            response.cookies.set({ name, value, ...options });
          },
          remove(name: string, options: CookieOptions) {
            request.cookies.set({ name, value: "", ...options });
            response = NextResponse.next({ request: { headers: request.headers } });
            response.cookies.set({ name, value: "", ...options });
          },
        },
      });

      const timeoutPromise = new Promise<{ data: { user: null } }>((resolve) =>
        setTimeout(() => resolve({ data: { user: null } }), 3500)
      );
      const { data } = await Promise.race([supabase.auth.getUser(), timeoutPromise]);
      user = data?.user ?? null;
    } catch {
      user = null;
    }
  }

  if (!user && isProtectedRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (user && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return response;
}
