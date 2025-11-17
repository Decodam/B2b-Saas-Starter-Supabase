import RestrictedPage from "@/components/bits/restricted";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { CustomSidebarTrigger } from "@/components/ui/custom-sidebar-trigger";
import CustomBackButton from "@/components/ui/custom-back-button";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { NavUser } from "@/components/sidebar/nav-user";
import type { FullUser } from "@/types/supa.types";
import { redirect } from "next/navigation";
import React from "react";
import ContactSupport from "../bits/contact-support";

type BreadcrumbItemType = {
  label: string;
  href?: string;
};

function formatRole(role?: string | null): string {
  const map: Record<string, string> = {
    ORG_ADMIN: "admin",
    ORG_DEV: "developer",
    ORG_USER: "member",
    ORG_WAIT: "pending",
  };
  return map[role ?? ""] ?? "visitor";
}

export default function Dashboard({
  children,
  root = false,
  auth,
  breadcrumbs = [],
}: {
  children: React.ReactNode;
  root?: boolean;
  auth: FullUser & { restricted: boolean; __redirect__?: string };
  breadcrumbs?: BreadcrumbItemType[];
}) {
  // handle waitlist redirect
  if (auth.__redirect__) {
    redirect(auth.__redirect__);
  }

  if (formatRole(auth.role) === "visitor") {
    return <ContactSupport />;
  }

  const filteredUser = {
    name: auth.profile?.firstname || "User",
    email: auth.user?.email ?? "visitor",
    role: formatRole(auth.role),
    avatar: auth.profile?.avatar_signed_url || null,
  };

  return (
    <SidebarProvider>
      <AppSidebar
        products={auth.org?.products || []}
        role={auth.role || "ORG_WAIT"}
        activeId={auth.profile?.active_product_id || null}
        variant="floating"
      />
      <SidebarInset
        className="flex flex-col overflow-hidden"
        style={{ height: "calc(100svh - 16px)" }}
      >
        {/* HEADER */}
        <header className="sticky top-0 z-10 flex h-16 shrink-0 justify-between items-center gap-2 border-b bg-background px-4 md:mx-4">
          <div className="flex flex-1 items-center gap-2">
            <CustomSidebarTrigger />

            {!root && <CustomBackButton />}
            <div className="h-6 mx-2 border-l" />

            {/* Desktop Breadcrumb */}
            <Breadcrumb className="hidden md:flex">
              <BreadcrumbList>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      {item.href ? (
                        <BreadcrumbLink
                          href={item.href}
                          className="text-base font-medium"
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

            {/* Mobile breadcrumb */}
            <div className="md:hidden text-base font-medium truncate">
              {breadcrumbs.at(-1)?.label ?? ""}
            </div>
          </div>

          <div className="md:hidden flex">
            <NavUser user={filteredUser} />
          </div>
          <div className="hidden md:flex">
            <NavUser user={filteredUser} showDetails />
          </div>
        </header>

        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-y-auto px-4">
          {auth.restricted ? <RestrictedPage role={auth.role} /> : children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
