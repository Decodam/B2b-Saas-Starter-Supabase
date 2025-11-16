"use server";

import { createSupaServer } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

import type {
  FullUser,
  Profile,
  Membership,
  OrgRole,
  Organization,
} from "@/types/supa.types";

export async function getUser(
  opts: { doNotRedirectToOnboarding?: boolean } = {}
): Promise<FullUser> {
  const { doNotRedirectToOnboarding = false } = opts;
  const supabase = await createSupaServer();

  // ====================================================
  // 1) AUTH USER — MUST EXIST
  // ====================================================
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  const authUser = {
    id: user.id,
    email: user.email!,
  };

  // ====================================================
  // 2) PROFILE
  // ====================================================
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  // attach email to profile
  if (profile) {
    profile.email = user.email ?? undefined;

    // signed avatar URL
    if (profile.avatar_url) {
      const { data: signed } = await supabase.storage
        .from("avatars")
        .createSignedUrl(profile.avatar_url, 60 * 60); // valid for 1h

      profile.avatar_signed_url = signed?.signedUrl ?? null;
    }
  }

  // onboarding redirect
  if (profile && profile.onboarded === false && !doNotRedirectToOnboarding) {
    redirect("/onboarding");
  }

  // ====================================================
  // 3) ORG MEMBERSHIP
  // ====================================================
  const { data: orgMember } = await supabase
    .from("organization_members")
    .select("role, organizations:org_id(*)")
    .eq("user_id", user.id)
    .maybeSingle<Membership>();

  let org: Organization | null = null;
  let role: OrgRole = null;

  if (orgMember) {
    org = orgMember.organizations;
    role = orgMember.role;

    // add signed org logo URL
    if (org?.org_logo_url) {
      const { data: signedLogo } = await supabase.storage
        .from("org-logos")
        .createSignedUrl(org.org_logo_url, 60 * 60);

      org.org_logo_signed_url = signedLogo?.signedUrl ?? null;
    }
  }

  console.log(profile, orgMember);

  // ====================================================
  // 4) FINAL RETURN
  // ====================================================
  return {
    user: authUser,
    profile: profile ?? null,
    org,
    membership: orgMember ?? null,
    role,
    onboarded: profile?.onboarded ?? false,
  };
}
