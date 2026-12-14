import CreateUserPage from "@/components/users/users/CreateUserPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Users.Create"])
    if(!session) redirect("/login")

    return (
        <CreateUserPage session={session}/>
    )
}

export default page