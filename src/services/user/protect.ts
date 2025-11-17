"use server";

import { getUser } from "@/services/user/utils";

import type { OrgRole, FullUser } from "@/types/supa.types";

export type ProtectOptions = {
  deny?: OrgRole[];        // roles NOT allowed on this route
  allowWaitlist?: boolean; // default false → waitlist gets redirected
};

export async function protect(
  opts: ProtectOptions = {}
): Promise<FullUser & { restricted: boolean }> {
  const { deny = [], allowWaitlist = false } = opts;

  const user = await getUser();   // always authenticated
  const role = user.role;

  // --- WAITLIST REDIRECT ---
  if (role === "ORG_WAIT" && !allowWaitlist) {
    return {
      ...user,
      restricted: true,
      __redirect__: "/onboarding/waitlist",
    };
  }

  // --- ADMIN OVERRIDE ---
  if (role === "ORG_ADMIN") {
    return { ...user, restricted: false };
  }

  // --- DENY LIST ---
  const isDenied = role ? deny.includes(role) : false;

  console.log("DEBUG: ", user)

  return { ...user, restricted: isDenied };
}
