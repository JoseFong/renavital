import MedicalProcedureManageSpecialties from "@/components/catalogue/MedicalProcedures/MedicalProcedureManageSpecialties"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["MedicalProcedures.ManageSpecialties"])
    if(!session) redirect("/login")

    return (
        <MedicalProcedureManageSpecialties session={session}/>
    )
}

export default page