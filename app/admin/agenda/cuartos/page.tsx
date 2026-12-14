import RoomsPage from "@/components/rooms/RoomsPage"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session = await getUserSession(["Rooms.Read"])
  if(!session) redirect("/login")

  return (
    <RoomsPage session={session}/>
  )
}

export default page