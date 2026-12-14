import ClassificationsManageProducts from "@/components/catalogue/Classifications/ClassificationsManageProducts"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Classifications.ManageProducts"])
  if(!session) redirect("/login")

  return (
    <ClassificationsManageProducts session={session}/>
  )
}

export default page