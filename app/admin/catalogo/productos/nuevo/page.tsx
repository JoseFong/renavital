import CreateProductPage from '@/components/catalogue/Products/CreateProductPage'
import { getUserSession } from '@/middleware/session'
import { redirect } from 'next/navigation'

async function page() {
    const session  = await getUserSession(["Products.Create"])
    if(!session) redirect("/login")

    return (
        <CreateProductPage session={session}/>
    )
}

export default page