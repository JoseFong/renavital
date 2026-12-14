"use client"
import { Procedure } from "@/app/generated/prisma/client"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import CreateProcedure from "@/components/configurationsCot/Procedure/CreateProcedure"
import UpdateProcedure from "@/components/configurationsCot/Procedure/UpdateProcedure"
import UpdateProcedureStatus from "@/components/configurationsCot/Procedure/UpdateProcedureStatus"
import UndoCreate from "@/components/public/UndoCreate"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function ProcedurePage({ session }: { session: AuthenticatedUser }) {
    const loaded = useRef(false)
    const [loading, setLoading] = useState(false)
    const [procedures, setProcedures] = useState<Procedure[]>([])

    const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null)

    const permissions = session.role.permissions

    const [isCreateProcedureOpen, setIsCreateProcedureOpen] = useState(false)
    const [isUpdateProcedureOpen, setIsUpdateProcedureOpen] = useState(false)
    const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false)

    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
    const [created, setCreated] = useState()

    async function fetchProcedures() {
        try {
            setLoading(true)

            const response = await axios.get("/api/procedures")
            setProcedures(response.data)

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

    async function fetchDeleteProcedure() {
        try {
            setLoading(true)
            toast.loading("Eliminando...")

            await axios.delete("/api/procedures/" + created)

            toast.dismissAll()
            fetchProcedures()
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

    useEffect(() => {
        if (loaded.current === false)
            fetchProcedures()
        loaded.current = true
    }, [])

    return (
        <div>
            <NavBarConfig selected="procedimientos" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold">Procedimientos</h1>
                <button disabled={loading || !permissions.includes("Procedures.Create")} onClick={() => setIsCreateProcedureOpen(true)} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar</button>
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
                        {procedures.map((p: Procedure) => (
                            <tr key={p.id}>
                                <td className="border-2 p-1">{p.id}</td>
                                <td className="border-2 p-1">{p.code}</td>
                                <td className="border-2 p-1">{p.name}</td>
                                <td className="border-2 p-1">{p.shortForm}</td>
                                <td className="border-2 p-1">
                                    <button disabled={loading || !permissions.includes("Procedures.Activate")} onClick={() => { setSelectedProcedure(p); setIsUpdateStatusOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">
                                        {p.active ? "Activo" : "Inactivo"}
                                    </button>
                                </td>
                                <td className="border-2 p-1">
                                    <button disabled={loading || !permissions.includes("Procedures.Update")} onClick={() => { setSelectedProcedure(p); setIsUpdateProcedureOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <CreateProcedure open={isCreateProcedureOpen} setOpen={setIsCreateProcedureOpen} reload={fetchProcedures} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
            <UndoCreate title={"Procedimiento creado exitosamente."} action={fetchDeleteProcedure} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
            {selectedProcedure && <>
                <UpdateProcedureStatus open={isUpdateStatusOpen} setOpen={setIsUpdateStatusOpen} procedure={selectedProcedure} reload={fetchProcedures} />
                <UpdateProcedure open={isUpdateProcedureOpen} setOpen={setIsUpdateProcedureOpen} procedure={selectedProcedure} reload={fetchProcedures} />
            </>}
        </div>
    )
}

export default ProcedurePage