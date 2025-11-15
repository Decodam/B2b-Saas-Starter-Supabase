"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Home } from "lucide-react"
import { Button } from "./button"

interface BackButtonProps {
  variant?: "default" | "home"
}

export default function CustomBackButton({ variant = "default" }: BackButtonProps) {
  const router = useRouter()

  if (variant === "home") {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push("/")}
        aria-label="Go Home"
      >
        <Home />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      onClick={() => router.back()}
      className="gap-1"
      aria-label="Go Back"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back</span>
    </Button>
  )
}
