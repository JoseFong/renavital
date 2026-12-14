import AllCategoriesPage from "@/components/catalogue/Category/AllCategoriesPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Categories.Read"])
  if(!session) redirect("/login")

  return (
    <AllCategoriesPage session={session}/>
  )
}

export default page