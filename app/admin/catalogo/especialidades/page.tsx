import SpecialtiesPage from "@/components/persons/specialties/SpecialtiesPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Specialties.Read"])
    if(!session) redirect("/login")

    return (
        <SpecialtiesPage session={session}/>
    )
}

export default page