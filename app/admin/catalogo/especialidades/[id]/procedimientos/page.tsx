import SpecialtyManageMedicalProcedures from "@/components/persons/specialties/SpecialtyManageMedicalProcedures"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Specialties.ManageMedicalProcedures"])
    if(!session) redirect("/login")

    return (
        <SpecialtyManageMedicalProcedures session={session}/>
    )
}

export default page