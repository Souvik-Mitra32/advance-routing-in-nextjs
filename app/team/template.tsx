"use client"

import { ReactNode, useEffect } from "react"

export default function TeamTemplate({ children }: { children: ReactNode }) {
  useEffect(() => {
    console.log("Template")
  }, [])
  return (
    <>
      <h1>Teamplate</h1>
      {children}
    </>
  )
}
