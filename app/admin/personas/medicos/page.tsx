import DoctorsPage from "@/components/persons/medicos/DoctorsPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Doctors.Read"])
  if(!session) redirect("/login")

  return (
    <DoctorsPage session={session}/>
  )
}

export default page