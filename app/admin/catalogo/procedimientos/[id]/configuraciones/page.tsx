import MedicalProcedureManageConfigurations from "@/components/catalogue/MedicalProcedures/MedicalProcedureMangeConfigurations"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["MedicalProcedures.ManageConfigurations"])
    if(!session) redirect("/login")

    return (
        <MedicalProcedureManageConfigurations session={session}/>
    )
}

export default page