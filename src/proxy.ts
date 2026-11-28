import { NextResponse, type NextRequest } from "next/server";
import {
  isProtectedRoute,
  sanitizeReturnTo,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/routes";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProtectedRoute(pathname)) {
    return NextResponse.next();
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value?.trim();

  if (!sessionToken) {
    const requestedPath = `${pathname}${search}`;
    const safeReturnTo = sanitizeReturnTo(requestedPath);
    const loginUrl = new URL("/login", request.url);

    if (safeReturnTo) {
      loginUrl.searchParams.set("returnTo", safeReturnTo);
    }

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/user/:path*", "/dashboard/:path*"],
};
