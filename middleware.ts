import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

import { ROLE_OWNER } from "@/lib/roles";

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const isDevelopment = process.env.NODE_ENV === "development";

function securityHeaders(response: NextResponse) {
  const scriptSrc = ["script-src 'self' 'unsafe-inline'", isDevelopment ? "'unsafe-eval'" : ""]
    .filter(Boolean)
    .join(" ");
  const connectSrc = ["connect-src 'self'", isDevelopment ? "ws:" : ""].filter(Boolean).join(" ");

  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      connectSrc,
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join("; ")
  );
  return response;
}

function getClientKey(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || request.headers.get("x-real-ip") || "unknown";
}

function rateLimit(request: NextRequest) {
  const key = `${getClientKey(request)}:${request.nextUrl.pathname}`;
  const now = Date.now();
  const windowMs = 60_000;
  const limit = request.nextUrl.pathname.startsWith("/api/admin") ? 60 : 180;
  const bucket = rateLimitStore.get(key);

  if (!bucket || bucket.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  bucket.count += 1;

  if (bucket.count > limit) {
    return securityHeaders(
      NextResponse.json(
        { error: "Too many requests" },
        {
          status: 429
        }
      )
    );
  }

  return null;
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const allowedOrigins = new Set([
    request.nextUrl.origin,
    process.env.NEXTAUTH_URL,
    process.env.NEXT_PUBLIC_SITE_URL
  ].filter(Boolean));

  return allowedOrigins.has(origin);
}

function plainStatus(status: 401 | 403, message: string) {
  return securityHeaders(
    new NextResponse(message, {
      status,
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    })
  );
}

export async function middleware(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const { pathname } = request.nextUrl;
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminApi = pathname.startsWith("/api/admin/");
  const isAuthApi = pathname.startsWith("/api/auth/");

  if (pathname.startsWith("/api/") && !isAdminApi && !isAuthApi) {
    return securityHeaders(NextResponse.json({ error: "Forbidden" }, { status: 403 }));
  }

  if ((isAdminPage || isAdminApi) && unsafeMethods.has(request.method) && !isSameOrigin(request)) {
    return securityHeaders(NextResponse.json({ error: "CSRF protection" }, { status: 403 }));
  }

  if (isAdminPage || isAdminApi) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

    if (!token) {
      return isAdminApi
        ? securityHeaders(NextResponse.json({ error: "Unauthorized" }, { status: 401 }))
        : plainStatus(401, "Unauthorized");
    }

    if (token.role !== ROLE_OWNER) {
      return isAdminApi
        ? securityHeaders(NextResponse.json({ error: "Forbidden" }, { status: 403 }))
        : plainStatus(403, "Forbidden");
    }
  }

  return securityHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"]
};
