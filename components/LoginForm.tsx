"use client"

import Form from "next/form"
import { ReactNode } from "react"

export function LoginForm() {
  return (
    <>
      <h1>Login</h1>
      <Form
        action=""
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <FormGroup>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            style={{ padding: ".5rem", borderRadius: ".25rem" }}
          />
        </FormGroup>
        <FormGroup>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            style={{ padding: ".5rem", borderRadius: ".25rem" }}
          />
        </FormGroup>
        <button
          type="submit"
          style={{
            minHeight: "2rem",
            backgroundColor: "darkturquoise",
            color: "white",
            border: "none",
            borderRadius: ".25rem",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </Form>
    </>
  )
}

function FormGroup({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>{children}</div>
  )
}
