"use client"
import Modal from "@/components/public/Modal"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function CreateAnesthesia({
    open,
    setOpen,
    reload,
    setIsConfirmationOpen,
    setCreated
}: {
    open: any,
    setOpen: any,
    reload: () => void 
    setIsConfirmationOpen: any,
    setCreated: any
}) {
    const [code, setCode] = useState("")
    const [name, setName] = useState("")
    const [shortForm,setShortForm] = useState("")

    const [loading, setLoading] = useState(false)

    function reset(){
        setCode("")
        setName("")
        setShortForm("")
    }

    async function fetchCreate() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            if(code.trim()==="" || name.trim()==="" || shortForm.trim()==="") throw new Error("Complete todos los campos.")
            
            const data = {
                code: code.trim(),
                name: name.trim(),
                shortForm: shortForm.trim()
            }

            const response = await axios.post("/api/anesthesias",data)

            toast.dismissAll()
            setIsConfirmationOpen(true)
            setCreated(response.data.id)
            reload()
            setLoading(false)
            reset()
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
                <h1 className="font-bold">Crear tipo de anestesia</h1>
                <label>Código</label>
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Ej. AG" />
                <label>Nombre</label>
                <input value={name} onChange={(e) => setName(e.target.value.toUpperCase())} placeholder="Ej. ANESTESIA GENERAL"/>
                <label>Abreviación</label>
                <input value={shortForm} onChange={(e) => setShortForm(e.target.value.toUpperCase())} placeholder="Ej. AN. GENERAL"/>
                <button disabled={loading} onClick={fetchCreate} className="underline cursor-pointer">Aceptar</button>
                <button disabled={loading} onClick={() => setOpen(false)} className="underline cursor-pointer">Cancelar</button>
            </div>
        </Modal>
    )
}

export default CreateAnesthesia