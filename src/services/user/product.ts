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
