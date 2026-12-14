import ClassificationsPage from "@/components/catalogue/Classifications/ClassificationsPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Classifications.Read"])
    if(!session) redirect("/login")

    return (
        <ClassificationsPage session={session}/>
    )
}

export default page