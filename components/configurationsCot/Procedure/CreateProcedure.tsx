"use client"
import Modal from "@/components/public/Modal"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function CreateProcedure({
    open,
    setOpen,
    reload,
    setIsConfirmationOpen,
    setCreated
}: {
    open: any,
    setOpen: any,
    reload: () => void,
    setIsConfirmationOpen: (open: boolean) => void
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
            
            const response = await axios.post("/api/procedures",data)
            
            toast.dismissAll()
            setIsConfirmationOpen(true)
            setCreated(response.data.id)
            reload()
            setLoading(false)
            reset()
            setOpen(false)
        } catch (e: any) {
            toast.dismissAll()
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <Modal open={open} setOpen={setOpen}>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold">Crear tipo de procedimiento</h1>
                <label>Código</label>
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Ej. CMA" />
                <label>Nombre</label>
                <input value={name} onChange={(e) => setName(e.target.value.toUpperCase())} placeholder="Ej. CIRUGIA MAYOR"/>
                <label>Abreviación</label>
                <input value={shortForm} onChange={(e)=>setShortForm(e.target.value.toUpperCase())} placeholder="Ej. CIR. MAYOR"/>
                <button disabled={loading} onClick={fetchCreate} className="underline cursor-pointer">Aceptar</button>
                <button disabled={loading} onClick={() => setOpen(false)} className="underline cursor-pointer">Cancelar</button>
            </div>
        </Modal>
    )
}

export default CreateProcedure