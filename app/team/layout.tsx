"use client"

import Link from "next/link"
import { useEffect } from "react"

export default function TeamPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  useEffect(() => {
    console.log("Layout")
  }, [])
  return (
    <>
      <nav>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li>
            <Link href="/team/1">Team One</Link>
          </li>
          <li>
            <Link href="/team/2">Team Two</Link>
          </li>
        </ul>
      </nav>
      {children}
    </>
  )
}
