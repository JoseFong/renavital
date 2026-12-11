import { getUserDefaultPage } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const page = await getUserDefaultPage()
  if (!page) redirect("/login")
  redirect(page)
  

  return (
    <div>HomePage</div>
  )
}

export default page