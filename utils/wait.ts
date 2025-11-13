import { connection } from "next/server"

export async function wait(duration: number, text?: string) {
  // await connection()
  return new Promise((resolve) =>
    setTimeout(() => resolve(text || ""), duration)
  ) as Promise<string>
}
