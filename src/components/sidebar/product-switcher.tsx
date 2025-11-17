"use client"

import * as React from "react"
import { ChevronsUpDown, Plus } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { OrgProduct } from "@/types/supa.types"

export function ProductSwitcher({ products }: { products: OrgProduct[] }) {
  const { isMobile } = useSidebar()

  // 🛟 SAFE INITIAL STATE (null instead of products[0])
  const [activeProduct, setActiveProduct] = React.useState<OrgProduct | null>(
    products?.[0] ?? null
  )

  // 🔥 If no products → show “Add Product” instead of blowing up
  if (!products || products.length === 0) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" className="justify-start">
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarFallback>
                <Plus className="h-4 w-4 opacity-70" />
              </AvatarFallback>
            </Avatar>
            <span className="ml-3">Add your first product</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }

  // ✨ Extract first letter
  const getInitial = (name: string) => name.trim().charAt(0).toUpperCase()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  {getInitial(activeProduct!.product_name)}
                </AvatarFallback>
              </Avatar>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeProduct!.product_name}
                </span>
                <span className="truncate text-xs">Product</span>
              </div>

              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Products
            </DropdownMenuLabel>

            {products.map((product, index) => (
              <DropdownMenuItem
                key={product.id}
                onClick={() => setActiveProduct(product)}
                className="gap-2 p-2"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg">
                    {getInitial(product.product_name)}
                  </AvatarFallback>
                </Avatar>

                {product.product_name}

                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />

            <DropdownMenuItem className="gap-2 p-2">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback>
                  <Plus className="h-4 w-4 opacity-70" />
                </AvatarFallback>
              </Avatar>
              <div className="text-muted-foreground font-medium">
                Add product
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
