import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/users"],
};
