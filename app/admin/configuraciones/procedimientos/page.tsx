import ProcedurePage from '@/components/configurationsCot/Procedure/ProcedurePage'
import { getUserSession } from '@/middleware/session'
import { redirect } from 'next/navigation'

async function page() {
  const session = await getUserSession(["Procedures.Read"])
  if(!session) redirect("/login")

  return (
    <ProcedurePage session={session}/>
  )
}

export default page