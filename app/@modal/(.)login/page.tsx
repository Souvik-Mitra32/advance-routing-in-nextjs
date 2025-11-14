"use client"

import { LoginForm } from "@/components/LoginForm"
import { CustomModal } from "@/components/Modal"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()

  return (
    <CustomModal open onClose={() => router.back()}>
      <LoginForm />
    </CustomModal>
  )
}
