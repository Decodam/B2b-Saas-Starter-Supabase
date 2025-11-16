"use server";

import { createSupaServer } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function getUser() {
  const supabase = await createSupaServer();

  // 1) AUTH USER
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If user doesn't exist → force redirect to auth
  if (!user) {
    redirect("/auth");
  }

  // 2) PROFILE
  const { data: profile, error: profileErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileErr) {
    console.error("PROFILE ERROR:", profileErr);
  }

  // If user exists but NOT onboarded → force onboarding
  if (profile && profile.onboarded === false) {
    redirect("/onboarding");
  }

  // 3) ORG MEMBERSHIP (may not exist)
  const { data: orgMember, error: memberErr } = await supabase
    .from("organization_members")
    .select("role, organizations:org_id(*)")
    .eq("user_id", user.id)
    .maybeSingle();

  if (memberErr) {
    console.error("ORG MEMBER ERROR:", memberErr);
  }

  const result = {
    user,
    profile,
    org: orgMember?.organizations ?? null,
    membership: orgMember ?? null,
    role: orgMember?.role ?? null,
    onboarded: profile?.onboarded ?? false,
  };

  console.log("DEBUG:", result);

  return result;
}
