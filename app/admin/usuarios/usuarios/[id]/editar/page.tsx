import UpdateUserPage from "@/components/users/users/UpdateUserPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Users.Update"])
    if(!session) redirect("/login")

    return (
        <UpdateUserPage session={session}/>
    )
}

export default page