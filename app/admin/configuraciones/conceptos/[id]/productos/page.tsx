import ManageProductsPage from "@/components/catalogue/Category/ManageProducts"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Categories.ManageProducts"])
  if(!session) redirect("/login")

  return (
    <ManageProductsPage session={session}/>
  )
}

export default page