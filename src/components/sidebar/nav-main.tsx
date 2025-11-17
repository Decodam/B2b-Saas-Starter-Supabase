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

export function NavMain({
  title,
  items,
  activeId,
}: {
  title?: string | null;
  items: NavItem[];
  activeId: string | null;
}) {
  const pathname = usePathname();

  // 🔥 function to prepend product scope
  const scoped = (url: string) => {
    if (!activeId) return url; // fallback
    if (url === "/") return `/${activeId}/home`;
    return `/${activeId}${url}`;
  };

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const fullUrl = scoped(item.url);

            // better matching:
            const isActive = pathname?.startsWith(fullUrl);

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
                  <Link href={fullUrl}>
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
