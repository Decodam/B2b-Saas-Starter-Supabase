"use client";

import * as React from "react";
import { ChevronsUpDown, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { OrgProduct } from "@/types/supa.types";
import { setActiveProduct } from "@/services/user/product";
import { AddProductDialog } from "@/components/sidebar/add-product-dialog";
import { toast } from "sonner";   // ⭐ toast support

export function ProductSwitcher({
  products,
  activeId,
}: {
  products: OrgProduct[];
  activeId: string | null;
}) {
  const { isMobile } = useSidebar();
  const firstProduct = products[0] ?? null;

  const [activeProduct, setActiveProductLocal] = React.useState<OrgProduct | null>(null);
  const [openDialog, setOpenDialog] = React.useState(false);

  // ----------------------------------------------------
  // INITIAL ACTIVE PRODUCT DECISION
  // ----------------------------------------------------
  React.useEffect(() => {
    if (!firstProduct) return;

    if (!activeId) {
      setActiveProduct(firstProduct.id);
      setActiveProductLocal(firstProduct);
      return;
    }

    const match = products.find((p) => p.id === activeId);
    setActiveProductLocal(match ?? firstProduct);
  }, [activeId, firstProduct, products]);

  // ----------------------------------------------------
  // ⭐ KEYBOARD SHORTCUTS → Cmd+1, Cmd+2, Cmd+3, ...
  // ----------------------------------------------------
  React.useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      // ⌘ + number
      if (!e.metaKey) return;

      const n = Number(e.key);
      if (!n || n < 1 || n > products.length) return;

      const product = products[n - 1];
      if (!product) return;

      // server + local update
      setActiveProduct(product.id);
      setActiveProductLocal(product);

      toast.success(`Switched to ${product.product_name}`);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [products]);

  // ----------------------------------------------------
  // UI WHEN NO PRODUCTS EXIST
  // ----------------------------------------------------
  if (!firstProduct) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" className="justify-start" onClick={() => setOpenDialog(true)}>
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarFallback>
                <Plus className="h-4 w-4 opacity-70" />
              </AvatarFallback>
            </Avatar>
            <span className="ml-3">Add your first product</span>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <AddProductDialog open={openDialog} setOpen={setOpenDialog} />
      </SidebarMenu>
    );
  }

  // ----------------------------------------------------
  // NORMAL SWITCHER
  // ----------------------------------------------------
  const getInitial = (name: string) => name.trim().charAt(0).toUpperCase();

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    {getInitial(activeProduct?.product_name ?? "")}
                  </AvatarFallback>
                </Avatar>

                <div className="grid flex-1 text-left text-sm">
                  <span className="truncate font-medium">{activeProduct?.product_name}</span>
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
                  onClick={async () => {
                    await setActiveProduct(product.id);
                    setActiveProductLocal(product);
                    toast.success(`Switched to ${product.product_name}`);
                  }}
                  className="gap-2 p-2"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarFallback>{getInitial(product.product_name)}</AvatarFallback>
                  </Avatar>

                  {product.product_name}
                  <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator />

              <DropdownMenuItem className="gap-2 p-2" onClick={() => setOpenDialog(true)}>
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback>
                    <Plus className="h-4 w-4 opacity-70" />
                  </AvatarFallback>
                </Avatar>
                <div className="text-muted-foreground font-medium">Add product</div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      <AddProductDialog open={openDialog} setOpen={setOpenDialog} />
    </>
  );
}
