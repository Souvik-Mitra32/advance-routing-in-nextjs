import type { Metadata } from "next"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Route Handlers",
  description: "Testing Route handlers in nextjs",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
