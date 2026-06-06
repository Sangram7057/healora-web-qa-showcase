import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const protectedPrefixes = ["/app", "/clinic", "/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!protectedPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  const response = NextResponse.next();

  response.headers.set("x-healora-route-surface", pathname.split("/")[1] || "public");

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/clinic/:path*", "/admin/:path*"]
};
