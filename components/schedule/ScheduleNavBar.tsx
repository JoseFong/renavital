"use client"
import { useRouter } from "next/navigation"
import Image from "next/image"
import hamburger from "@/assets/icons8-hamburger-menu-50.png"
import SideBarMenu from "../public/SideBarMenu"
import { useState } from "react"

function ScheduleNavBar({ selected }: { selected: string }) {

    const router = useRouter()

    function goToPage(endpoint: string) {
        router.push("/admin/agenda/" + endpoint)
    }

    const [showing, setShowing] = useState(false)

    return (


        <div className="bg-blue-400 shadow-lg relative text-white flex flex-row items-center justify-center">
            <button onClick={() => setShowing(true)} className="absolute left-0 hover:bg-blue-500 h-full py-2 px-4 cursor-pointer transition-all" >
                <Image src={hamburger} alt="Menú" className="w-7" />
            </button>
            <button onClick={() => goToPage("cuartos")} className={`${selected === "cuartos" && "bg-blue-600"} hover:bg-blue-500 p-4 transition-all cursor-pointer`}>Cuartos</button>
            <button onClick={() => goToPage("calendario")} className={`${selected === "calendario" && "bg-blue-600"} hover:bg-blue-500 p-4 transition-all cursor-pointer`}>Calendario</button>
            <SideBarMenu showing={showing} setShowing={setShowing} />
        </div>
    )
}

export default ScheduleNavBar