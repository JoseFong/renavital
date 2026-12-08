"use client"

import { UserRole } from "@/app/generated/prisma/client"
import Modal from "@/components/public/Modal"
import { normalizeText } from "@/lib/normalizeText"
import { UserInfo } from "@/lib/types"
import axios from "axios"
import { Check, Plus } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"

function AssignUsersToRole({
    open,
    setOpen,
    userRole,
    users,
    reload
}: {
    open: any,
    setOpen: any,
    userRole: UserRole,
    users: UserInfo[],
    reload:()=>void
}) {
    const [loading,setLoading] = useState(false)

    const [search, setSearch] = useState("")

    const [selectedUsers,setSelectedUsers] = useState<number[]>([])

    function toggleUser(id:number){
        let aux = [...selectedUsers]

        if(aux.includes(id)){
            aux = aux.filter((a)=>a!==id)
        }else{
            aux.push(id)
        }

        setSelectedUsers(aux)
    }

    let userResults = [...users]
    if(search.trim()!==""){
        let s = normalizeText(search)

        userResults = userResults.filter((u)=>{
            let text = normalizeText(u.username)+" "+normalizeText(u.email)

            if(text.includes(s)) return u
        })
    }

    async function fetchAssign() {
        try {
            setLoading(true)
            toast.loading("Asignando...")

            const data = {
                userIds: selectedUsers
            }

            await axios.post("/api/userRoles/"+userRole.id+"/users",data)

            setLoading(false)
            toast.dismissAll()
            toast.success("Usuarios asignados exitosamente.")
            reload()
            setOpen(false)
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <Modal open={open} setOpen={setOpen}>
            <div className="flex flex-col gap-1 overflow-y-scroll">
                <h1 className="font-bold">Asignar usuarios al rol</h1>
                <p className="text-sm">Selecciona los usuarios que deseas agregar.</p>

                <input value={search} onChange={(e) => setSearch(e.target.value)} className="mt-1 border p-1 border-zinc-300" placeholder="Buscar usuario" />

                <div className="flex flex-col gap-1 mt-2">
                    {userResults.map((u) => (
                        <div key={u.id} className="flex flex-row gap-2 items-center">
                            <div onClick={()=>toggleUser(u.id)} className={`${selectedUsers.includes(u.id) ? "bg-green-500 border-green-500" : "border-zinc-400"} transition-all cursor-pointer rounded-full border flex w-6 h-6 items-center justify-center`}>
                                <Check color="white" className={`${selectedUsers.includes(u.id) ? "opacity-100" : "opacity-0"} w-5/6 transition-all`}/>
                            </div>
                            <div className="flex flex-col">
                                <p className="text">{u.username}</p>
                                <p className="text-xs">{u.email}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button onClick={fetchAssign} disabled={loading || selectedUsers.length===0} className="flex flex-row gap-1 p-1 rounded-md border border-zinc-300 items-center justify-center mt-4 text-sm hover:bg-zinc-200 cursor-pointer disabled:cursor-not-allowed">
                    <Plus/>
                    <p>Asignar seleccionados</p>
                </button>

                <button disabled={loading} onClick={()=>setOpen(false)} className="underline cursor-pointer">Cerrar</button>
            </div>
        </Modal>
    )
}

export default AssignUsersToRole