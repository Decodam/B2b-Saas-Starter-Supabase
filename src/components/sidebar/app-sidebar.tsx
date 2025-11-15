"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { NavMain } from "@/components/sidebar/nav-main";
import Logo from "@/components/logo";

import {
  Home,
  Users,
  Globe,
  UserRoundCheck,
  Activity,
  Code,
  MessageCircleDashed,
  Settings,
  CreditCard,
  KeyRound,
  ServerCog,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

import Link from "next/link";

// 🧁 Define roles
export type UserRole = "ORG_USER" | "ORG_ADMIN" | "ORG_DEV";

// 🧩 Shared navData with role-based access
export const navData = [
  {
    sectionTitle: null,
    roles: ["ORG_USER", "ORG_ADMIN"],
    sectionLinks: [
      { title: "Dashboard", url: "/", icon: Home },
      { title: "AI Analytics", url: "/chat", icon: MessageCircleDashed },
    ],
  },

  {
    sectionTitle: "Insight Capturing",
    roles: ["ORG_USER", "ORG_ADMIN"],
    sectionLinks: [
      { title: "Micro Surveys", url: "/surveys", icon: UserRoundCheck },
      { title: "Event Tracker", url: "/analytics", icon: Activity },
    ],
  },

  {
    sectionTitle: "Audience Management",
    roles: ["ORG_USER", "ORG_ADMIN"],
    sectionLinks: [
      { title: "User Segments", url: "/segment", icon: Users },
      { title: "Site Locations", url: "/locations", icon: Globe },
    ],
  },

  // 💼 Admin Only
  {
    sectionTitle: "Admin Panel",
    roles: ["ORG_ADMIN"],
    sectionLinks: [
      { title: "Billing", url: "/billing", icon: CreditCard },
      { title: "Role Management", url: "/roles", icon: ShieldCheck },
      { title: "Workspace Settings", url: "/settings", icon: Settings },
    ],
  },

  // 🛠️ Developers Only
  {
    sectionTitle: "Developer Console",
    roles: ["ORG_ADMIN", "ORG_DEV"],
    sectionLinks: [
      { title: "API Keys", url: "/api-keys", icon: KeyRound },
      { title: "Usage & Logs", url: "/usage", icon: BarChart3 },
      { title: "Integration Guide", url: "/integration", icon: Code },
    ],
  },
];

export function AppSidebar({
  role = "ORG_USER",
  ...props
}: React.ComponentProps<typeof Sidebar> & { role?: UserRole }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-sidebar" asChild>
              <Link href="/">
                <Logo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {navData
          .filter((group) => group.roles.includes(role))
          .map((group) => (
            <NavMain
              key={group.sectionTitle || "root"}
              title={group.sectionTitle}
              items={group.sectionLinks}
            />
          ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="w-full text-center text-xs text-muted-foreground py-4">
          insights powered by <Link href={"/"} className="font-semibold">fussor.ai</Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
