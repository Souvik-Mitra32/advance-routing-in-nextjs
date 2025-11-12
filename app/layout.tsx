import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Route Groups",
  description: "Testing route groups in nextjs",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <nav>
          <ul style={{ listStyle: "none", padding: "0" }}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/test/signup">Signup</Link>
            </li>
            <li>
              <Link href="/test/login">Login</Link>
            </li>
            <li>
              <Link href="/test/about">About</Link>
            </li>
            <li>
              <Link href="/team">Team</Link>
            </li>
            <li>
              <Link href="/posts">Posts</Link>
            </li>
            <li>
              <Link href="/todos">Todos</Link>
            </li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  )
}
