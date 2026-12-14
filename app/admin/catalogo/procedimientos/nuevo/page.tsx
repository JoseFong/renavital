import CreateMedicalProcedurePage from "@/components/catalogue/MedicalProcedures/CreateMedicalProcedurePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["MedicalProcedures.Create"])
    if(!session) redirect("/login")

    return (
        <CreateMedicalProcedurePage session={session}/>
    )
}

export default page