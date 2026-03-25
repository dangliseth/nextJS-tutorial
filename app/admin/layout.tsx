import { ReactNode } from "react"

interface Props {
    children: ReactNode;
}

const AdminLayout = ({children}: Props) => {
  return (
    <div className="flex justify-around mt-5">
        <aside className="bg-amber-300 p-5 text-black">
            Admin Page
        </aside>
        <main>
            {children}
        </main>
    </div>
  )
}

export default AdminLayout