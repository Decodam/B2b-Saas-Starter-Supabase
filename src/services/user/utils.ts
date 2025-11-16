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

  // 1) AUTH USER
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  // 2) PROFILE
  const { data: rawProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  // redirect to onboarding when needed (unless explicitly disabled)
  if (rawProfile && rawProfile.onboarded === false && !doNotRedirectToOnboarding) {
    redirect("/onboarding");
  }

  // 3) ORG MEMBERSHIP
  const { data: orgMember } = await supabase
    .from("organization_members")
    .select("role, organizations:org_id(*)")
    .eq("user_id", user.id)
    .maybeSingle<Membership>();

  // ---------------------------
  // 4) Generate signed URLs
  // ---------------------------

  // helper to normalize path from URL or raw path
  const stripBucketPrefix = (value: string | null, bucket: string): string | null => {
    if (!value) return null;

    // if it's a full URL, grab the part after /{bucket}/
    const marker = `/${bucket}/`;
    const idx = value.indexOf(marker);

    if (idx !== -1) {
      return value.slice(idx + marker.length);
    }

    // otherwise assume it's already an object path
    return value;
  };

  // avatar signed URL
  let avatar_signed_url: string | null = null;

  if (rawProfile?.avatar_url) {
    const objectPath = stripBucketPrefix(rawProfile.avatar_url, "avatars");
    if (objectPath) {
      const { data: signedAvatar, error: avatarErr } =
        await supabase.storage.from("avatars").createSignedUrl(objectPath, 60 * 60); // 1 hour

      if (!avatarErr) {
        avatar_signed_url = signedAvatar?.signedUrl ?? null;
      } else {
        console.error("Avatar signed URL error:", avatarErr);
      }
    }
  }

  // org logo signed URL
  let orgWithSigned: Organization | null = null;

  if (orgMember?.organizations) {
    const org = orgMember.organizations;

    let logo_signed_url: string | null = null;

    if (org.org_logo_url) {
      const objectPath = stripBucketPrefix(org.org_logo_url, "org-logos");
      if (objectPath) {
        const { data: signedLogo, error: logoErr } =
          await supabase.storage.from("org-logos").createSignedUrl(
            objectPath,
            60 * 60
          );

        if (!logoErr) {
          logo_signed_url = signedLogo?.signedUrl ?? null;
        } else {
          console.error("Org logo signed URL error:", logoErr);
        }
      }
    }

    orgWithSigned = {
      ...org,
      logo_signed_url,
    };
  }

  // ---------------------------
  // 5) Final shaped result
  // ---------------------------

  const profile: Profile | null = rawProfile
    ? {
        ...rawProfile,
        email: user.email ?? null,
        avatar_signed_url,
      }
    : null;

  const result: FullUser = {
    user: {
      id: user.id,
      email: user.email ?? undefined,
    },
    profile,
    org: orgWithSigned,
    membership: orgMember ?? null,
    role: (orgMember?.role as OrgRole) ?? null,
    onboarded: rawProfile?.onboarded ?? false,
  };

  return result;
}


export async function logout() {
  const supabase = await createSupaServer();

  // invalidate session
  await supabase.auth.signOut();

  redirect("/auth");
}
