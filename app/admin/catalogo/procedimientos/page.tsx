import MedicalProceduresPage from "@/components/catalogue/MedicalProcedures/MedicalProceduresPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["MedicalProcedures.Read"])
  if(!session) redirect("/login")
  
  return (
    <MedicalProceduresPage session={session}/>
  )
}

export default page