"use client"
import Modal from "@/components/public/Modal"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function ToggleSpecialtyStatus({
    open,
    setOpen,
    specialty,
    reload
}: {
    open: any,
    setOpen: any,
    specialty: any,
    reload:any
}) {
    const [loading,setLoading] = useState(false)

    async function fetchUpdate(){
        try{
            setLoading(true)
            toast.loading("Cargando...")

            await axios.put("/api/specialties/"+specialty.id)

            toast.dismissAll()
            toast.success("Especialidad actualizada exitosamente.")
            setLoading(false)
            setOpen(false)
            reload()
        }catch(e:any){
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
            setLoading(false)
        }
    }

    return (
        <Modal open={open} setOpen={setOpen}>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold">
                    {specialty.active ? "¿Desea desactivar la especialidad" : "¿Desea activar la especialidad"}{" "}{specialty.name}{"?"}
                </h1>
                <p>
                    {specialty.active ? "La especialidad no podrá ser usada en el futuro." : "La especialidad volverá a poder ser usada."}
                </p>
                <button disabled={loading} onClick={fetchUpdate} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={()=>setOpen(false)} className="underline cursor-pointer disabled:cursor-not-allowed">Cancelar</button>
            </div>
        </Modal>
    )
}

export default ToggleSpecialtyStatus