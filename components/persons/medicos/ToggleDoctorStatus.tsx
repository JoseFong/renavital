"use client"
import { Doctor } from "@/app/generated/prisma/client"
import Modal from "@/components/public/Modal"
import { toggleDoctorStatus } from "@/controllers/doctorController"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function ToggleDoctorStatus({
    open,
    setOpen,
    doctor,
    reload
}: {
    open: any,
    setOpen: any,
    doctor: Doctor,
    reload:any
}) {
    const [loading,setLoading] = useState(false)

    async function fetchUpdate(){
        try{
            setLoading(true)
            toast.loading("Cargando...")

            await axios.put("/api/doctors/"+doctor.id)

            toast.dismissAll()
            toast.success("Médico actualizado exitosamente.")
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
                    {doctor.active ? "¿Desea desactivar al médico" : "¿Desea activar al médico"}{" "}{doctor.firstName}{" "}{doctor.lastName}{doctor.secondLastName&&" "}{doctor.secondLastName??""}{"?"}
                </h1>
                <p>
                    {doctor.active ? "El médico no podrá ser asignado a ninguna operación en el futuro." : "El médico volverá a poder ser asignado para operaciones."}
                </p>
                <button disabled={loading} onClick={fetchUpdate} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={()=>setOpen(false)} className="underline cursor-pointer disabled:cursor-not-allowed">Cancelar</button>
            </div>
        </Modal>
    )
}

export default ToggleDoctorStatus