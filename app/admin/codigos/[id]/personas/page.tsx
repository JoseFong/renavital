import CodeManagePersons from "@/components/codes/CodeManagePersons"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Codes.ManagePersons"])
    if(!session) redirect("/login") 

    return (
        <CodeManagePersons session={session}/>
    )
}

export default page