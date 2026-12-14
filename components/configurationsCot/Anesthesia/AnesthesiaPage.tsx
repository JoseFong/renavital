"use client"
import { Anesthesia } from "@/app/generated/prisma/client"
import CreateAnesthesia from "@/components/configurationsCot/Anesthesia/CreateAnesthesia"
import UpdateAnesthesia from "@/components/configurationsCot/Anesthesia/UpdateAnesthesia"
import UpdateAnesthesiaStatus from "@/components/configurationsCot/Anesthesia/UpdateAnesthesiaStatus"
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import UndoCreate from "@/components/public/UndoCreate"
import { AuthenticatedUser } from "@/lib/types"

function AnesthesiaPage({ session }: { session: AuthenticatedUser }) {
    const loaded = useRef(false)

    const permissions = session.role.permissions

    const [loading, setLoading] = useState(false)
    const [anesthesias, setAnesthesias] = useState<Anesthesia[]>([])

    const [selectedAnesthesia, setSelectedAnesthesia] = useState<Anesthesia | null>(null)

    const [isUpdateAnesthesiaStatusOpen, setIsUpdateAnesthesiaStatusOpen] = useState(false)
    const [isCreateAnesthesiaOpen, setIsCreateAnesthesiaOpen] = useState(false)
    const [isUpdateAnesthesiaOpen, setIsUpdateAnesthesiaOpen] = useState(false)

    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
    const [created, setCreated] = useState()

    async function fetchAnesthesias() {
        try {
            setLoading(true)
            const response = await axios.get("/api/anesthesias")
            setAnesthesias(response.data)
            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            if (e.response && e.response.data && e.response.data.message) {
                toast.error(e.response.data.message)
            } else {
                toast.error(e.message)
            }
        }
    }

    async function fetchUndoCreateAnesthesia() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            await axios.delete("/api/anesthesias/" + created)

            toast.dismissAll()
            toast.success("Se deshizo la operación.")
            fetchAnesthesias()
            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current === false)
            fetchAnesthesias()
        loaded.current = true
    }, [])

    return (
        <div>
            <NavBarConfig selected="anestesia" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold">Anestesias</h1>
                <button disabled={loading || !permissions.includes("Anesthesias.Create")} onClick={() => setIsCreateAnesthesiaOpen(true)} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar</button>
                <table>
                    <thead>
                        <tr>
                            <th className="border-2 p-1">Id</th>
                            <th className="border-2 p-1">Código</th>
                            <th className="border-2 p-1">Nombre</th>
                            <th className="border-2 p-1">Abreviación</th>
                            <th className="border-2 p-1">Estado</th>
                            <th className="border-2 p-1">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {anesthesias.map((a: Anesthesia) => (
                            <tr key={a.id}>
                                <td className="border-2 p-1">{a.id}</td>
                                <td className="border-2 p-1">{a.code}</td>
                                <td className="border-2 p-1">{a.name}</td>
                                <td className="border-2 p-1">{a.shortForm}</td>
                                <td className="border-2 p-1">
                                    <button disabled={loading || !permissions.includes("Anesthesias.Activate")} onClick={() => { setSelectedAnesthesia(a); setIsUpdateAnesthesiaStatusOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">
                                        {a.active ? "Activo" : "Inactivo"}
                                    </button>
                                </td>
                                <td className="border-2 p-1">
                                    <button disabled={loading || !permissions.includes("Anesthesias.Update")} onClick={() => { setSelectedAnesthesia(a); setIsUpdateAnesthesiaOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <UndoCreate title={"Tipo de anestesia creado exitosamente."} action={fetchUndoCreateAnesthesia} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
            <CreateAnesthesia open={isCreateAnesthesiaOpen} setOpen={setIsCreateAnesthesiaOpen} reload={fetchAnesthesias} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
            {selectedAnesthesia && <>
                <UpdateAnesthesia open={isUpdateAnesthesiaOpen} an={selectedAnesthesia} setOpen={setIsUpdateAnesthesiaOpen} reload={fetchAnesthesias} />
                <UpdateAnesthesiaStatus open={isUpdateAnesthesiaStatusOpen} setOpen={setIsUpdateAnesthesiaStatusOpen} an={selectedAnesthesia} reload={fetchAnesthesias} />
            </>}
        </div>
    )
}

export default AnesthesiaPage