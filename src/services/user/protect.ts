"use server";

import { notFound } from "next/navigation";
import { getUser } from "@/services/user/utils";

import type { OrgRole, FullUser } from "@/types/supa.types";

export type ProtectOptions = {
  deny?: OrgRole[];          // roles NOT allowed
  allowWaitlist?: boolean;   // skip waitlist redirect
  prodId?: string | null;    // ⭐ product id in URL
};

export async function protect(
  opts: ProtectOptions = {}
): Promise<FullUser & { restricted: boolean; __redirect__?: string }> {

  const { deny = [], allowWaitlist = false, prodId } = opts;

  const user = await getUser();
  const role = user.role;

  // ---------------------
  // WAITLIST HANDLING
  // ---------------------
  if (role === "ORG_WAIT" && !allowWaitlist) {
    return {
      ...user,
      restricted: true,
      __redirect__: "/onboarding/waitlist",
    };
  }

  // ---------------------
  // ADMIN ALWAYS ALLOWED
  // ---------------------
  if (role === "ORG_ADMIN") {
    // still validate productId if provided
    if (prodId) validateProductOr404(user, prodId);
    return { ...user, restricted: false };
  }

  // ---------------------
  // ROLE DENY LIST
  // ---------------------
  const isDenied = role ? deny.includes(role) : false;

  // ---------------------
  // PRODUCT CHECK (⭐ YOU WANTED THIS)
  // ---------------------
  if (prodId) {
    validateProductOr404(user, prodId);
  }

  return { ...user, restricted: isDenied };
}

// helper fn so logic stays clean
function validateProductOr404(user: FullUser, prodId: string) {
  const products = user.org?.products ?? [];

  const valid = products.some((p) => p.id === prodId);

  if (!valid) {
    // throws Next.js 404 page automatically
    notFound();
  }
}
