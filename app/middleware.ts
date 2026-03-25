import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  NextResponse.redirect(new URL("/sample", request.url));
}

export const config = { matcher: ["/users"] };
