import UpdateProductPage from "@/components/catalogue/Products/UpdateProductPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
    const session = await getUserSession(["Products.Update"])
    if(!session) redirect("/login")

    return (
        <UpdateProductPage session={session}/>
    )
}

export default page