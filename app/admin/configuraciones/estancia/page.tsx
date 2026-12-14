import StayPage from "@/components/configurationsCot/Stays/StayPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Stays.Read"])
  if(!session) redirect("/login")

  return (
    <StayPage session={session}/>
  )
}

export default page