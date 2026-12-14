import UpdateDoctorPage from "@/components/persons/medicos/UpdateDoctorPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Doctors.Update"])
    if(!session) redirect("/login")

    return (
        <UpdateDoctorPage session={session}/>
    )
}

export default page