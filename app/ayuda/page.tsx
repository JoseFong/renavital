import HelpPage from "@/components/Help/HelpPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["General"])
    if(!session) redirect("/login")

    return (
        <HelpPage session={session}/>
    )
}

export default page