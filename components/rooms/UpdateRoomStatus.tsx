"use client"
import { useEffect, useState } from "react"
import Modal from "../public/Modal"
import toast from "react-hot-toast"
import axios from "axios"
import { Room } from "@/app/generated/prisma/client"

function UpdateRoomStatusModal({ open, setOpen, reload,room }: { open: any, setOpen: any, reload: any,room:Room }) {
    
    const [loading, setLoading] = useState(false)

    async function fetchUpdate() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            await axios.put("/api/rooms/"+room.id)

            setLoading(false)
            toast.dismissAll()
            toast.success("Cuarto actualizado exitosamente.")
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
            <div className="flex flex-col gap-1">

                <h1 className="font-bold text-lg">
                    Desea {room.active ? "desactivar" : "activar"} el cuarto '{room.name}'
                </h1>
                
                <p>
                    {room.active
                    ? 
                        "El cuarto no podra ser utilizado para agendar cualquier procedimiento." 
                    :
                        "El cuarto podra volver a ser utilizado para agendar procedimientos."
                    }
                </p>
                
                <button disabled={loading} onClick={fetchUpdate} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={() => setOpen(false)} className="underline cursor-pointer disabled:cursor-not-allowed">Cancelar</button>
            </div>
        </Modal>
    )
}

export default UpdateRoomStatusModal