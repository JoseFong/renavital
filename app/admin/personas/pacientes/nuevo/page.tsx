import NewPatientPage from "@/components/persons/patients/NewPatientPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Patients.Create"])
    if(!session) redirect("/login")

    return (
        <NewPatientPage session={session}/>
    )
}

export default page