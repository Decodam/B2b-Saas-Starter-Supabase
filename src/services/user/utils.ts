"use server";

import { createSupaServer } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

import type {
  FullUser,
  Profile,
  Membership,
  OrgRole,
  Organization,
  OrgProduct,
} from "@/types/supa.types";

export async function getUser(
  opts: { doNotRedirectToOnboarding?: boolean } = {}
): Promise<FullUser> {
  const { doNotRedirectToOnboarding = false } = opts;

  const supabase = await createSupaServer();

  // 1) AUTH USER
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  // 2) PROFILE
  const { data: rawProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  // onboarding redirect
  if (rawProfile && rawProfile.onboarded === false && !doNotRedirectToOnboarding) {
    redirect("/onboarding");
  }

  // 3) ORG MEMBERSHIP + ORG
  const { data: orgMember } = await supabase
    .from("organization_members")
    .select("role, organizations:org_id(*)")
    .eq("user_id", user.id)
    .maybeSingle<Membership>();

  // ---------------------------
  // 4) Avatar Signed URL
  // ---------------------------
  const stripPath = (url: string | null, bucket: string): string | null => {
    if (!url) return null;
    const marker = `/${bucket}/`;
    const idx = url.indexOf(marker);
    return idx >= 0 ? url.slice(idx + marker.length) : url;
  };

  let avatar_signed_url: string | null = null;

  if (rawProfile?.avatar_url) {
    const objectPath = stripPath(rawProfile.avatar_url, "avatars");
    if (objectPath) {
      const { data } = await supabase.storage
        .from("avatars")
        .createSignedUrl(objectPath, 3600);
      avatar_signed_url = data?.signedUrl ?? null;
    }
  }

  // ---------------------------
  // 5) ORG Logo Signed URL + Products
  // ---------------------------
  let orgWithEnhancements: Organization | null = null;

  if (orgMember?.organizations) {
    const org = orgMember.organizations;

    // logo signed URL
    let logo_signed_url: string | null = null;
    if (org.org_logo_url) {
      const objectPath = stripPath(org.org_logo_url, "org-logos");
      if (objectPath) {
        const { data } = await supabase.storage
          .from("org-logos")
          .createSignedUrl(objectPath, 3600);
        logo_signed_url = data?.signedUrl ?? null;
      }
    }

    // PRODUCTS
    const { data: products } = await supabase
      .from("products")
      .select("*")
      .eq("org_id", org.id)
      .returns<OrgProduct[]>();

    orgWithEnhancements = {
      ...org,
      logo_signed_url,
      products: products ?? [],
    };
  }

  // ---------------------------
  // 6) Final shaped result
  // ---------------------------
  const profile: Profile | null = rawProfile
    ? {
      ...rawProfile,
      email: user.email ?? null,
      avatar_signed_url,
    }
    : null;

  return {
    user: {
      id: user.id,
      email: user.email ?? undefined,
    },
    profile,
    org: orgWithEnhancements,
    membership: orgMember ?? null,
    role: (orgMember?.role as OrgRole) ?? null,
    onboarded: rawProfile?.onboarded ?? false,
  };
}

// ---------------------------
// LOGOUT
// ---------------------------
export async function logout() {
  const supabase = await createSupaServer();
  await supabase.auth.signOut();
  redirect("/auth");
}
