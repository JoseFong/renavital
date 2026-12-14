import ProductsMainPage from "@/components/catalogue/Products/ProductsMainPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Products.Read"])
  if(!session) redirect("/login")

  return (
    <ProductsMainPage session={session}/>
  )
}

export default page