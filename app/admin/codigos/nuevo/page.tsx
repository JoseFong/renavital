import CreateCodePage from "@/components/codes/CreateCodePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Codes.Create"])
    if(!session) redirect("/login")

    return (
        <CreateCodePage session={session}/>
    )
}

export default page