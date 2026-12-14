import CreateDoctorPage from "@/components/persons/medicos/CreateDoctorPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Doctors.Create"])
    if(!session) redirect("/login")

    return (
        <CreateDoctorPage session={session}/>
    )
}

export default page