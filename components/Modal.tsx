"use client"

import { ReactNode } from "react"
import { createPortal } from "react-dom"

export function CustomModal({
  children,
  open,
  onClose,
}: {
  children: ReactNode
  open?: boolean
  onClose: () => void
}) {
  const modalContainer = document.getElementById("modal-container")
  if (!modalContainer) return

  return createPortal(
    <dialog open={open} onClose={onClose}>
      {children}
    </dialog>,
    modalContainer
  )
}
