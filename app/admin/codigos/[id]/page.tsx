import CodePage from "@/components/codes/CodePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Codes.Read"])
    if(!session) redirect("/login")

    return (
        <CodePage session={session}/>
    )
}

export default page