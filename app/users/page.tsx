import Link from "next/link";
import UsersTable from "./UsersTable";


interface Props {
  searchParams: { sortOrder: string };
}
const usersPage =  async ({ searchParams }: Props) => {
  const {sortOrder} = await searchParams;
  return (
    <>
      <h1>Users</h1>
      <Link href="/users/new" className="btn my-4">New User</Link>
      <UsersTable sortOrder={sortOrder} />
    </>
  );
};

export default usersPage;
