import ConfigurationPage from "@/components/configurationsCot/Configuration/ConfigurationPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Configurations.Read"])
    if(!session) redirect("/login")

    return (
        <ConfigurationPage session={session}/>
    )
}

export default page