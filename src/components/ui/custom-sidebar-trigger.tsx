"use client"

import { useSidebar } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Menu, Sidebar } from "lucide-react"
export function CustomSidebarTrigger() {
  const { toggleSidebar } = useSidebar()

  return <Button variant={"ghost"} size={"icon"} onClick={toggleSidebar}>
    <Menu className="md:hidden flex" />
    <Sidebar className="hidden md:flex" />
  </Button>
}