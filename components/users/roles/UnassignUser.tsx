"use client"

import { UserRole } from "@/app/generated/prisma/client"
import Modal from "@/components/public/Modal"
import { UserInfo } from "@/lib/types"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function UnassignUser({
    open,
    setOpen,
    userRole,
    user,
    reload
}: {
    open: any,
    setOpen: any,
    userRole: UserRole,
    user: any,
    reload: any
}) {
    const [loading,setLoading] = useState(false)

    async function fetchUnassign(){
        try{
            setLoading(true)
            toast.loading("Desasignando...")

            const data = {
                userId: user.id
            }

            await axios.delete("/api/userRoles/"+userRole.id+"/users",{data})

            setLoading(false)
            toast.dismissAll()
            toast.success("Usuario desasignado exitosamente.")
            reload()
            setOpen(false)
        }catch(e:any){
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <Modal open={open} setOpen={setOpen}>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold">Desasignar usuario de rol</h1>
                <p className="text-red-600">¡El usuario {user.username} no tendrá rol de usuario y perderá acceso al sistema hasta que se le asigne un rol nuevo!</p>
                <button disabled={loading} onClick={fetchUnassign} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={()=>setOpen(false)} className="underline cursor-pointer disabled:cursor-not-allowed">Cancelar</button>
            </div>
        </Modal>
    )
}

export default UnassignUser