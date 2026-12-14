import PatientsPage from "@/components/persons/patients/PatientsPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Patients.Read"])
  if(!session) redirect("/login")
  
  return (
    <PatientsPage session={session}/>
  )
}

export default page