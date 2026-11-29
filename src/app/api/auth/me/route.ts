import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { SESSION_COOKIE_NAME } from "@/lib/auth/permissions";

export async function GET() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    const response = NextResponse.json(
      { message: "Not authenticated." },
      { status: 401 }
    );
    response.cookies.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return response;
  }

  return NextResponse.json(
    { user: currentUser },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
