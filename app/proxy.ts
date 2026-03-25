import { NextResponse } from "next/server";
import { auth } from "./auth";

export default auth((req) => {
  const { auth, nextUrl } = req;
  const isLoggedIn = auth?.user;

  if (!isLoggedIn) {
    // Redirect unauthenticated users to login page
    return NextResponse.redirect(new URL("/api/auth/signin", nextUrl));
  }
});

export const config = {
  matcher: ["/users"], // Protect all routes except static assets/api routes
};
