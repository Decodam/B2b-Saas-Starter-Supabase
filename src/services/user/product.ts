"use server";

import { createSupaServer } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function setActiveProduct(productId: string) {
  const supabase = await createSupaServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // update profile
  await supabase
    .from("profiles")
    .update({ active_product_id: productId })
    .eq("id", user.id);

  // refresh UI
  revalidatePath("/", "layout");
}


export async function createProduct(name: string, description: string) {
  const supabase = await createSupaServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // 1) fetch org ID
  const { data: membership } = await supabase
    .from("organization_members")
    .select("org_id")
    .eq("user_id", user.id)
    .single();

  if (!membership) return null;

  // 2) insert product
  const { data, error } = await supabase
    .from("products")
    .insert({
      org_id: membership.org_id,
      product_name: name,
      description: description,
    })
    .select("id")
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  revalidatePath("/", "layout");
  return data.id;
}

