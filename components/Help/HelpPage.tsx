"use client"
import { AuthenticatedUser } from "@/lib/types"
import HelpNavBar from "./HelpNavBar"
import { useState } from "react"
import { Send } from "lucide-react"
import toast from "react-hot-toast"
import axios from "axios"

function HelpPage({ session }: { session: AuthenticatedUser }) {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")

    const [loading, setLoading] = useState(false)

    const helpPhone = process.env.NEXT_PUBLIC_HELP_PHONE!

    async function fetchPost() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            if (title.trim() === "") throw new Error("Ingrese un título para su ticket de ayuda.")

            const data = {
                title: title.trim(),
                content: content.trim()
            }

            const response = await axios.post("/api/tickets",data)

            setLoading(false)
            toast.dismissAll()

            sendMessage(title,response.data.folio)

            reset()
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    function reset(){
        setTitle("")
        setContent("")
    }

    function sendMessage(title:string,folio:string){
        const message = `Hola, necesito ayuda con un problema que encontre en el sistema de RenaVital.
        
He generado un ticket de soporte.

*Asunto:* ${title}
*Folio:* ${folio}

Quedo pendiente de su atención. ¡Gracias!`

        const url = "https://wa.me/"+helpPhone+"?text="+encodeURIComponent(message)

        window.open(url,"_blank")
    }

    return (
        <>
            <HelpNavBar selected="ayuda" session={session} />
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-xl">Ayuda</h1>
                <p className="text-sm">Para pedir ayuda o resolver dudas sobre el sistema complete los siguientes datos</p>

                <div className="border border-zinc-300 rounded-md p-2 flex flex-col gap-1 mt-2">
                    <label className="font-bold">Título<span className="font-bold text-red-500">*</span></label>
                    <p className="text-sm">Describa de manera corta su problema o duda</p>
                    <input className="border border-zinc-300 p-1 rounded-md" placeholder="Asunto..." value={title} onChange={(e) => setTitle(e.target.value)} />

                    <label className="font-bold">Descripción del problema o duda</label>
                    <p className="text-sm">Elabore sobre su problema o duda</p>
                    <textarea className="border border-zinc-300 p-1 rounded-md" placeholder="Descripción del problema..." value={content} onChange={(e) => setContent(e.target.value)} />
                </div>

                <button onClick={fetchPost} disabled={loading} className="border border-zinc-300 p-1 rounded-md cursor-pointer disabled:cursor-not-allowed items-center flex flex-row gap-2 justify-center mt-3">
                    <Send />
                    Enviar
                </button>
                <p className="text-sm text-center">Se creará un ticket de ayuda, para mayor facilidad, se le dará la opción de enviar un mensaje de WhatsApp al equipo de desarrollo de la aplicación.</p>
            </div>
        </>
    )
}

export default HelpPage