import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/auth/permissions";
import { getApiBaseUrl } from "@/lib/types/auth";

interface ProxyRouteContext {
  params: Promise<{ path: string[] }>;
}

async function forwardToBackend(
  request: NextRequest,
  context: ProxyRouteContext
): Promise<NextResponse> {
  const { path } = await context.params;
  if (!path || path.length === 0 || path[0] !== "v1") {
    return NextResponse.json(
      { message: "Invalid API path." },
      { status: 400 }
    );
  }

  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value?.trim();

  // FastAPI collection endpoints (2 segments: /v1/<resource>/) expect a trailing slash
  const joinedPath = path.join("/");
  const backendPath =
    path.length === 2 ? `/api/${joinedPath}/` : `/api/${joinedPath}`;
  const targetUrl = `${getApiBaseUrl()}${backendPath}${request.nextUrl.search}`;

  const forwardHeaders: Record<string, string> = {
    Accept: "application/json",
  };

  if (sessionToken) {
    forwardHeaders.Authorization = `Bearer ${sessionToken}`;
  }

  const guestSessionId = request.headers.get("x-session-id")?.trim();
  if (guestSessionId) {
    forwardHeaders["X-Session-Id"] = guestSessionId;
  }

  let requestBody: string | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    const rawBody = await request.text();
    if (rawBody.length > 0) {
      requestBody = rawBody;
      forwardHeaders["Content-Type"] =
        request.headers.get("content-type") ?? "application/json";
    }
  }

  try {
    const backendResponse = await fetch(targetUrl, {
      method: request.method,
      headers: forwardHeaders,
      body: requestBody,
      cache: "no-store",
    });

    if (backendResponse.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const responseText = await backendResponse.text();
    const contentType =
      backendResponse.headers.get("content-type") ?? "application/json";

    return new NextResponse(responseText, {
      status: backendResponse.status,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Backend API service is unavailable." },
      { status: 503 }
    );
  }
}

export async function GET(request: NextRequest, context: ProxyRouteContext) {
  return forwardToBackend(request, context);
}

export async function POST(request: NextRequest, context: ProxyRouteContext) {
  return forwardToBackend(request, context);
}

export async function PUT(request: NextRequest, context: ProxyRouteContext) {
  return forwardToBackend(request, context);
}

export async function PATCH(request: NextRequest, context: ProxyRouteContext) {
  return forwardToBackend(request, context);
}

export async function DELETE(request: NextRequest, context: ProxyRouteContext) {
  return forwardToBackend(request, context);
}
