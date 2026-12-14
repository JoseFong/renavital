import UserRolePage from "@/components/users/roles/UserRolePage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["UserRoles.Read"])
    if(!session) redirect("/login?next=/admin/usuarios/roles")

    return (
        <UserRolePage session={session}/>
    )
}

export default page