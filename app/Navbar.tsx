"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";

const Navbar = () => {
  const { status, data: session } = useSession();
  if (status === "loading") return;

  return (
    <nav className="navbar shadow-md bg-base-50 p-5 mb-5">
      <div className="navbar-start gap-5">
        {status === "unauthenticated" && (
          <Link href="/" className="btn btn-wide btn-soft">
            Home
          </Link>
        )}
        <Link href="/users" className="btn btn-soft">
          Users
        </Link>
      </div>
      <div className="navbar-center">
        {status === "authenticated" && (
          <>
            <Link
              href="/"
              className="btn btn-ghost sm:btn-sm md:btn-md lg:btn-lg xl:btn-wide"
            >
              {session.user?.name}
            </Link>
            <Link href="/api/auth/signout" className="btn btn-error">
              Logout
            </Link>
          </>
        )}
      </div>
      <div className="navbar-end">
        {status === "unauthenticated" && (
          <Link href="/api/auth/signin" className="btn btn-block">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
