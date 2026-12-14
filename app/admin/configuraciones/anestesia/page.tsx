import AnesthesiaPage from "@/components/configurationsCot/Anesthesia/AnesthesiaPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Anesthesias.Read"])
  if(!session) redirect("/login")

  return (
    <AnesthesiaPage session={session}/>
  )
}

export default page