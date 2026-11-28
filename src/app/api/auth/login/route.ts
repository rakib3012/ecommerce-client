import { NextResponse, type NextRequest } from "next/server";
import { getApiBaseUrl, type User } from "@/lib/types/auth";
import { normalizeUserRole } from "@/lib/auth/permissions";
import { SESSION_COOKIE_NAME } from "@/lib/auth/routes";

interface FastApiLoginResponse {
  access_token?: string;
  refresh_token?: string;
  token_type?: string;
  user?: User;
  detail?: string | Array<{ msg?: string }>;
  message?: string;
}

export async function POST(request: NextRequest) {
  let body: { email?: unknown; password?: unknown };

  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (typeof body.email !== "string" || typeof body.password !== "string") {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 }
    );
  }

  try {
    const backendResponse = await fetch(
      `${getApiBaseUrl()}/api/v1/users/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: body.email,
          password: body.password,
        }),
        cache: "no-store",
      }
    );

    const data = (await backendResponse
      .json()
      .catch(() => null)) as FastApiLoginResponse | null;

    if (!backendResponse.ok || !data?.access_token || !data?.user) {
      const detailMessage = Array.isArray(data?.detail)
        ? data.detail[0]?.msg
        : data?.detail;

      return NextResponse.json(
        {
          message:
            detailMessage ||
            data?.message ||
            "Login failed. Please check your credentials.",
        },
        { status: backendResponse.status || 401 }
      );
    }

    const normalizedRole = normalizeUserRole(data.user.role);
    if (!normalizedRole || !data.user.is_active) {
      return NextResponse.json(
        { message: "Account is inactive or not authorized." },
        { status: 403 }
      );
    }

    const safeUser = {
      id: data.user.id,
      first_name: data.user.first_name,
      last_name: data.user.last_name,
      email: data.user.email,
      mobile: data.user.mobile,
      role: normalizedRole,
      is_active: data.user.is_active,
      is_verified: data.user.is_verified,
    };

    const response = NextResponse.json({ user: safeUser }, { status: 200 });

    response.cookies.set(SESSION_COOKIE_NAME, data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    // Clear any legacy JS-readable auth cookies
    response.cookies.set("token", "", { path: "/", maxAge: 0 });
    response.cookies.set("role", "", { path: "/", maxAge: 0 });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Authentication service is unavailable." },
      { status: 503 }
    );
  }
}
