import CreateConfigurationPage from "@/components/configurationsCot/Configuration/CreateConfigurationPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Configurations.Create"])
    if(!session) redirect("/login")

    return (
        <CreateConfigurationPage session={session}/>
    )
}

export default page