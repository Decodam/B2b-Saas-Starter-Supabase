import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { CustomSidebarTrigger } from "@/components/ui/custom-sidebar-trigger";
import CustomBackButton from "@/components/ui/custom-back-button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";
import { NavUser } from "@/components/sidebar/nav-user";
import { OrgRole, Profile } from "@/types/supa.types";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

function formatRole(role?: string | null): string {
  if (!role) return "visitor";

  const map: Record<string, string> = {
    ORG_ADMIN: "admin",
    ORG_DEV: "developer",
    ORG_USER: "member",
    ORG_WAIT: "pending",
  };

  return map[role] || "visitor";
}

export default async function Dashboard({
  children,
  root = false,
  user,
  role,
  breadcrumbs = [],
}: {
  children: React.ReactNode;
  root?: boolean;
  user?: Profile;
  role?: OrgRole;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const filteredUser = {
    name: user?.firstname || "User",
    email: user?.email || "visitor",
    role: formatRole(role),
    avatar: user?.avatar_signed_url || null,
  };

  return (
    <SidebarProvider>
      <AppSidebar role={role} variant="floating" />
      <SidebarInset
        style={{ height: "calc(100svh - 16px)" }}
        className="flex flex-col overflow-hidden"
      >
        <header className="sticky md:mx-4 top-0 z-10 flex h-16 shrink-0 justify-between items-center gap-2 border-b bg-background px-4">
          <div className="flex flex-1 items-center gap-2">
            <CustomSidebarTrigger />
            {!root && <CustomBackButton />}
            <div className="h-6 mx-2 border-l border" />
            {/* Desktop breadcrumb */}
            <Breadcrumb className="hidden md:flex">
              <BreadcrumbList>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      {item.href ? (
                        <BreadcrumbLink
                          className="text-base font-medium"
                          href={item.href}
                        >
                          {item.label}
                        </BreadcrumbLink>
                      ) : (
                        <BreadcrumbPage className="text-base font-medium">
                          {item.label}
                        </BreadcrumbPage>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>

            {/* Mobile breadcrumb → ONLY last one */}
            <div className="md:hidden text-base font-medium truncate">
              {breadcrumbs.length > 0
                ? breadcrumbs[breadcrumbs.length - 1].label
                : ""}
            </div>
          </div>
          <div className="md:hidden flex">
            <NavUser user={filteredUser} />
          </div>
          <div className="hidden md:flex">
            <NavUser user={filteredUser} showDetails />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
