import { getUser } from "@/services/user/utils"
import { redirect } from "next/navigation"
import { setActiveProduct } from "@/services/user/product"

export async function GET() {
  const user = await getUser()

  const products = user.org?.products ?? []
  const active = user.profile?.active_product_id

  // no products = nothing to redirect
  if (products.length === 0) {
    redirect("/onboarding") // or onboarding
  }

  // if no active → set first one
  if (!active) {
    const first = products[0].id
    await setActiveProduct(first)
    redirect(`/${first}/home`)
  }

  // active exists → redirect to it
  redirect(`/${active}/home`)
}
