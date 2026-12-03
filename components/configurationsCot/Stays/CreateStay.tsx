"use client"
import Modal from "@/components/public/Modal"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function CreateStay({
    open,
    setOpen,
    reload,
    setIsConfirmationOpen,
    setCreated
}: { 
    open: any,
    setOpen: any,
    reload: () => void,
    setIsConfirmationOpen: any,
    setCreated: any
}) {
    const initialStay = {
        name: "",
        code: "",
        shortForm: ""
    }

    const [newStay,setNewStay] = useState<{
        name: string,
        code: string,
        shortForm: string
    }>(initialStay)

    const [loading, setLoading] = useState(false)

    function reset(){
        setNewStay(initialStay)
    }

    async function fetchCreate() {
        try {
            setLoading(true)

            if(newStay.code.trim()==="" || newStay.name.trim()==="" || newStay.shortForm.trim()==="")  throw new Error("Complete todos los campos.")

            const data = {
                code: newStay.code.trim(),
                name: newStay.name.trim(),
                shortForm: newStay.shortForm.trim()
            }

            const response = await axios.post("/api/stays",data)

            reset()
            reload()
            setLoading(false)
            setCreated(response.data.id)
            setIsConfirmationOpen(true)
            setOpen(false)
        } catch (e: any) {
            setLoading(false)
            if (e.response && e.response.data && e.response.data.message) {
                toast.error(e.response.data.message)
            } else {
                toast.error(e.message)
            }
        }
    }

    function handleChange(e:any){
        setNewStay({...newStay,[e.target.name]:e.target.value})
    }

    function handleBlur(e:any){
        setNewStay({
            ...newStay,
            [e.target.name]: e.target.value.toUpperCase()
        })
    }

    return (
        <Modal open={open} setOpen={setOpen}>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold">Registrar tipo de estancia</h1>
                <label>Código</label>
                <input name="code" value={newStay.code} onChange={handleChange} onBlur={handleBlur} placeholder="Ej. H12" />
                <label>Nombre</label>
                <input name="name" value={newStay.name} onChange={handleChange} onBlur={handleBlur} placeholder="Hospitalización, Alta al día siguiente antes de 12:00 pm" />
                <label>Abreviación</label>
                <input name="shortForm" value={newStay.shortForm} onChange={handleChange} onBlur={handleBlur} placeholder="12 Horas" />
                <button disabled={loading} onClick={fetchCreate} className="underline cursor-pointer">Aceptar</button>
                <button disabled={loading} onClick={() => setOpen(false)} className="underline cursor-pointer">Eliminar</button>
            </div>
        </Modal>
    )
}

export default CreateStay