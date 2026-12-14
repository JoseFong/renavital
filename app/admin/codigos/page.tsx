import CodesPage from "@/components/codes/CodesPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Codes.Read"])
    if(!session) redirect("/login")

    return (
        <CodesPage session={session}/>
    )
}

export default page