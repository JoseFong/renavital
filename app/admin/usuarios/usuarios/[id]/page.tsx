import SpecificUserPage from "@/components/users/users/SpecificUserPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Users.Read"])
    if(!session) redirect("/login")

    return (
        <SpecificUserPage session={session}/>
    )
}

export default page