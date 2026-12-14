import UpdatePatientPage from "@/components/persons/patients/UpdatePatientPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Patients.Update"])
    if(!session) redirect("/login")

    return (
        <UpdatePatientPage session={session}/>
    )
}

export default page