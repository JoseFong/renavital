import NewUserRolePage from "@/components/users/roles/NewUserRolePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["UserRoles.Create"])
    if(!session) redirect("/login")

    return (
        <NewUserRolePage session={session}/>
    )
}

export default page