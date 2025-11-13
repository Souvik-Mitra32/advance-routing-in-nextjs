import { wait } from "@/utils/wait"
import Link from "next/link"

export default async function DashboardLayout({
  children,
  analytics,
  posts,
}: Readonly<{
  children: React.ReactNode
  analytics: React.ReactNode
  posts: React.ReactNode
}>) {
  return (
    <>
      <nav>
        <Link href="/dashboard">Prod</Link>
        <Link href="/dashboard/test">Test</Link>
      </nav>
      <div className="dashboard">
        {children}
        {analytics}
        {posts}
      </div>
    </>
  )
}
