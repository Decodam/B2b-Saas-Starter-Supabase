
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

  // -----------------------------------
  // 1) AUTH USER
  // -----------------------------------
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  // -----------------------------------
  // 2) PROFILE
  // -----------------------------------
  const { data: rawProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (rawProfile && rawProfile.onboarded === false && !doNotRedirectToOnboarding) {
    redirect("/onboarding");
  }

  // -----------------------------------
  // 3) ORG MEMBERSHIP
  // -----------------------------------
  const { data: orgMember } = await supabase
    .from("organization_members")
    .select("role, organizations:org_id(*)")
    .eq("user_id", user.id)
    .maybeSingle<Membership>();

  // -----------------------------------
  // Helpers
  // -----------------------------------
  const stripPath = (url: string | null, bucket: string) => {
    if (!url) return null;
    const marker = `/${bucket}/`;
    const idx = url.indexOf(marker);
    return idx >= 0 ? url.slice(idx + marker.length) : url;
  };

  // -----------------------------------
  // 4) Avatar Signed URL
  // -----------------------------------
  let avatar_signed_url = null;

  if (rawProfile?.avatar_url) {
    const objectPath = stripPath(rawProfile.avatar_url, "avatars");
    if (objectPath) {
      const { data } = await supabase.storage
        .from("avatars")
        .createSignedUrl(objectPath, 3600);
      avatar_signed_url = data?.signedUrl ?? null;
    }
  }

  // -----------------------------------
  // 5) ORG Enhancements (Logo + Products)
  // -----------------------------------
  let orgWithEnhancements: Organization | null = null;
  let activeProduct: OrgProduct | null = null;

  if (orgMember?.organizations) {
    const org = orgMember.organizations;

    // --- Logo signed URL ---
    let logo_signed_url = null;
    if (org.org_logo_url) {
      const obj = stripPath(org.org_logo_url, "org-logos");
      if (obj) {
        const { data } = await supabase.storage
          .from("org-logos")
          .createSignedUrl(obj, 3600);
        logo_signed_url = data?.signedUrl ?? null;
      }
    }

    // --- Fetch Products ---
    const { data: products } = await supabase
      .from("products")
      .select("*")
      .eq("org_id", org.id)
      .returns<OrgProduct[]>();

    const productsList = products ?? [];

    // Find user's active product
    if (rawProfile?.active_product_id) {
      activeProduct = productsList.find(
        (p) => p.id === rawProfile.active_product_id
      ) ?? null;
    }

    // fallback if activeProduct missing
    if (!activeProduct && productsList.length > 0) {
      activeProduct = productsList[0];
    }

    orgWithEnhancements = {
      ...org,
      logo_signed_url,
      products: productsList,
    };
  }

  // -----------------------------------
  // 6) Final profile shape
  // -----------------------------------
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

    // new:
    activeProduct,
  } as FullUser;
}


// ---------------------------
// LOGOUT
// ---------------------------
export async function logout() {
  const supabase = await createSupaServer();
  await supabase.auth.signOut();
  redirect("/auth");
}
