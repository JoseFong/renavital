import UserRoleManageUsers from "@/components/users/roles/ManageUsers"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["UserRoles.ManageUsers"])
    if(!session) redirect("/login")

    return (
        <UserRoleManageUsers session={session}/>
    )
}

export default page