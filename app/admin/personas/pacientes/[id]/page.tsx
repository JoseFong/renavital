import SpecificPatientPage from "@/components/persons/patients/SpecificPatientPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Users.Read"])
    if(!session) redirect("/login")

    return (
        <SpecificPatientPage session={session}/>
    )
}

export default page