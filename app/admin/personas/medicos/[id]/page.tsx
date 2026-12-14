import SpecificDoctorPage from "@/components/persons/medicos/SpecificDoctorPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Doctors.Read"])
    if(!session) redirect("/login")

    return (
        <SpecificDoctorPage session={session}/>
    )
}

export default page