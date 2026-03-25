import Image from "next/image";
import Link from "next/link";
import { auth } from "./auth";

export default async function Home() {
  const session = await auth()
  return (
    <>
        {session && <span>{session?.user?.name}</span>}
        <Link href="/users">Go to users page</Link>
        </>
  );
}
