import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Templates",
  description: "Testing how templates work in nextjs",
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
              <Link href="/team">Team</Link>
            </li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  )
}
