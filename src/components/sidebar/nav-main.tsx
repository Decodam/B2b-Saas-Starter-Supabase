"use client";

import { type LucideIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
}

export function NavMain({ title, items }: { title?: string | null; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            // 🧩 smarter matching
            const isRoot = item.url === "/";
            const isActive = isRoot
              ? pathname === "/" // only highlight home if *exactly* "/"
              : pathname?.startsWith(item.url);

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  className={clsx(
                    "transition-colors",
                    isActive
                      ? "font-bold"
                      : "hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Link href={item.url}>
                    {item.icon && (
                      <item.icon className="ml-2 h-4 w-4 shrink-0" />
                    )}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
