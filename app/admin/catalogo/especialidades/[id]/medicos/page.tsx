import SpecialtyManageDoctors from "@/components/persons/specialties/SpecialtyManageDoctors"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Specialties.ManageDoctors"])
    if(!session) redirect("/login")

    return (
        <SpecialtyManageDoctors session={session}/>
    )
}

export default page