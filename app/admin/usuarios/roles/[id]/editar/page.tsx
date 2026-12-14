import UpdateUserRolePage from "@/components/users/roles/UpdateUserRolePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["UserRoles.Update"])
    if(!session) redirect("/login")

    return (
        <UpdateUserRolePage session={session}/>
    )
}

export default page