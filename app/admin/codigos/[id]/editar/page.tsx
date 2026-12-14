import UpdateCodePage from "@/components/codes/UpdateCodePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Codes.Update"])
    if(!session) redirect("/login")

    return (
        <UpdateCodePage session={session}/>
    )
}

export default page