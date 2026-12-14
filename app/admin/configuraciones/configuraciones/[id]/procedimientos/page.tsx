import ConfigurationManageMedicalProcedures from "@/components/configurationsCot/Configuration/ManageMedicalProcedures"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Configurations.ManageMedicalProcedures"])
    if(!session) redirect("/login")

    return (
        <ConfigurationManageMedicalProcedures session={session}/>
    )
}

export default page