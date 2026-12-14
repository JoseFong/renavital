"use client"

import { Hamburger, HamburgerIcon, Menu } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import SideBarMenu from "./SideBarMenu"
import { AuthenticatedUser } from "@/lib/types"

function TopNavBar({
  options,
  basePath,
  selected,
  session
}: {
  options: { name: string, path: string, permission: string, icon: any }[],
  basePath: string,
  selected: string,
  session: AuthenticatedUser
}) {
  const router = useRouter()

  const permissions = session.role.permissions

  function goToPage(path:string){
    router.push(basePath+path)
  }

  const [sideBarOpen,setSideBarOpen] = useState(false)

  return (
    <div className="w-screen fixed bg-gray-100 shadow-lg flex flex-row items-center justify-center gap-8 z-998">
      {options.filter((o)=>permissions.includes(o.permission)).map((o, index) => {
        const Icon = o.icon

        return (
          <button
            onClick={()=>goToPage(o.path)}
            className={`
              ${selected===o.path ? "border-b-2 border-blue-600 text-blue-600" : "text-zinc-900"}
              flex flex-row gap-1 items-center  py-4 cursor-pointer hover:text-blue-600 transition-all
            `}
            key={index}
          >
            <Icon />
            <p>{o.name}</p>
          </button>
        )
      })}

      <button onClick={()=>setSideBarOpen(true)} className="absolute left-5 cursor-pointer hover:text-blue-600 transition-all">
        <Menu/>
      </button>

      <SideBarMenu open={sideBarOpen} setOpen={setSideBarOpen} session={session}/>
    </div>
  )
}

export default TopNavBar