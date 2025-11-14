import type { Metadata } from "next"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Intercepting Routes",
  description: "Testing how intercepting routes work in nextjs",
}

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode
  modal: ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        {modal}
        <div id="modal-container" />
      </body>
    </html>
  )
}
