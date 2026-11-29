import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/auth/permissions";

export async function POST() {
  const response = NextResponse.json({ success: true }, { status: 200 });

  const expiredCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };

  response.cookies.set(SESSION_COOKIE_NAME, "", expiredCookieOptions);
  response.cookies.set("refresh_token", "", expiredCookieOptions);
  response.cookies.set("token", "", { path: "/", maxAge: 0 });
  response.cookies.set("role", "", { path: "/", maxAge: 0 });

  return response;
}
