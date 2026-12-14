import ConfigurationsDashboard from "@/components/configurationsCot/Configuration/ConfigurationsDashboard"
import { getUserSession } from "@/middleware/session"
import { redirect } from "next/navigation"

async function page() {
  const session =  await getUserSession(["Configurations.Read"])
  if(!session) redirect("/login")

  return (
    <ConfigurationsDashboard session={session}/>
  )
}

export default page