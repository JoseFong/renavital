"use client"
import { useEffect, useState } from "react"
import Modal from "../public/Modal"
import toast from "react-hot-toast"
import axios from "axios"
import { Room } from "@/app/generated/prisma/client"

function UpdateRoomModal({ open, setOpen, reload,roomObj }: { open: any, setOpen: any, reload: any,roomObj:Room }) {
    const initialRoom = {
        name: roomObj.name
    }

    const [room, setRoom] = useState<{ name: string }>(initialRoom)

    const [loading, setLoading] = useState(false)

    useEffect(()=>{
        setRoom(initialRoom)
    },[open])

    function handleBlur(e: any) {
        setRoom({ ...room, [e.target.name]: e.target.value.toUpperCase() })
    }

    function handleChange(e: any) {
        setRoom({ ...room, [e.target.name]: e.target.value })
    }

    async function fetchUpdate() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            if(room.name.trim()===""){
                throw new Error("Complete todos los campos obligatorios.")
            }

            const data = {
                name: room.name.toUpperCase().trim()
            }

            await axios.patch("/api/rooms/"+roomObj.id,data)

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

                <h1 className="font-bold text-lg">Editar información del cuarto '{initialRoom.name}'</h1>
                
                <label className="font-bold">
                    Nombre del cuarto
                    <span className="font-bold text-red-500">*</span>
                </label>
                
                <input name="name" className="border" placeholder="Nombre del cuarto" onBlur={handleBlur} value={room.name} onChange={handleChange} />
                
                <button disabled={loading} onClick={fetchUpdate} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={() => setOpen(false)} className="underline cursor-pointer disabled:cursor-not-allowed">Cancelar</button>
            </div>
        </Modal>
    )
}

export default UpdateRoomModal