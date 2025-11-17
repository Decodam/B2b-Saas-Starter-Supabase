"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";

import { NavMain } from "@/components/sidebar/nav-main";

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
  BarChart3,
  ShieldCheck,
} from "lucide-react";

import Link from "next/link";
import { ProductSwitcher } from "@/components/sidebar/product-switcher";
import { OrgProduct, OrgRole } from "@/types/supa.types";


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
      { title: "Billing Management", url: "/billing", icon: CreditCard },
      { title: "Team Access", url: "/team", icon: ShieldCheck },
      { title: "Organization Settings", url: "/settings", icon: Settings },
    ],
  },

  // 🛠️ Developers Only
  {
    sectionTitle: "Developer Console",
    roles: ["ORG_ADMIN", "ORG_DEV"],
    sectionLinks: [
      { title: "API Keys", url: "/api-keys", icon: KeyRound },
      { title: "Usage & Health", url: "/usage", icon: BarChart3 },
      { title: "Integration Guide", url: "/integration", icon: Code },
    ],
  },
];

export const products = [
  {
    name: "Acme Inc",
    id: "Enterprise",
  },
  {
    name: "Acme Corp.",
    id: "Startup",
  },
  {
    name: "Evil Corp.",
    id: "Free",
  },
];

export function AppSidebar({
  role = "ORG_ADMIN",
  products,
  ...props
}: React.ComponentProps<typeof Sidebar> & { role?: OrgRole; products: OrgProduct[] }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <ProductSwitcher products={products} />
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
          insights powered by{" "}
          <Link href={"/"} className="font-semibold">
            anagon.ai
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
