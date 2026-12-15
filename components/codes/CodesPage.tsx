"use client"
import { Code } from "@/app/generated/prisma/client"
import CodesNavBar from "@/components/codes/CodesNavBar"
import UpdateCodeStatus from "@/components/codes/UpdateCodeStatus"
import UndoCreate from "@/components/public/UndoCreate"
import { formatDate } from "@/lib/formatDate"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import Loading from "../public/Loading"

function CodesPageContent({ session }: { session: AuthenticatedUser }) {
    const loaded = useRef(false)

    const permissions = session.role.permissions

    const router = useRouter()

    const [loading, setLoading] = useState(false)

    const searchParams = useSearchParams()
    const success = searchParams.get("success")
    const created = searchParams.get("created")

    const [codes, setCodes] = useState<Code[]>([])

    const [selectedCode, setSelectedCode] = useState<Code>()
    const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false)

    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

    async function fetchCodes() {
        try {
            const response = await axios.get("/api/codes")
            setCodes(response.data)
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchCodes()
        if (success === "true" && created) {
            setIsConfirmationOpen(true)
        }
        loaded.current = true
    }, [])

    async function fetchDeleteCode() {
        try {
            setLoading(true)
            toast.loading("Eliminando")

            await axios.delete("/api/codes/" + created)

            setLoading(false)
            fetchCodes()
            toast.dismissAll()
            toast.success("Código de descuento eliminado exitosamente.")
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <>
            <CodesNavBar selected="codigos" session={session} />
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-xl">Códigos de descuento</h1>
                <button disabled={loading || !permissions.includes("Codes.Create")} className="disabled:cursor-not-allowed underline cursor-pointer" onClick={() => router.push("/admin/codigos/nuevo")}>Registrar nuevo código</button>
                <table>
                    <thead>
                        <tr>
                            <th className="border p-1">Código</th>
                            <th className="border p-1">Descuento</th>
                            <th className="border p-1">Aplica sobre</th>
                            <th className="border p-1">Uso</th>
                            <th className="border p-1">Vigencia</th>
                            <th className="border p-1">Estado</th>
                            <th className="border p-1">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {codes.sort((a, b) => a.code.localeCompare(b.code)).map((c) => (
                            <tr key={c.id}>
                                <td className="border p-1">{c.code}</td>
                                <td className="border p-1">
                                    {c.discountType === "FIXED" ? "$" + Number(c.discount).toFixed(2) : Number(c.discount) + "%"}
                                </td>
                                <td className="border p-1">
                                    {c.appliesToTotal ? "Total" : "Subtotal"}
                                </td>
                                <td className="border p-1">
                                    Max. {c.maxUses} uso(s)/persona
                                </td>
                                <td className="border p-1">
                                    {formatDate(c.startDate + "")}{" - "}{formatDate(c.endDate + "")}
                                </td>
                                <td className="border p-1">
                                    <button disabled={loading || !permissions.includes("Codes.Update")} onClick={() => { setSelectedCode(c); setIsUpdateStatusOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">
                                        {c.valid ? "🟢 Activo" : "🔴 Inactivo"}
                                    </button>
                                </td>
                                <td className="border p-1">
                                    <button disabled={loading || !permissions.includes("Codes.Read")} onClick={() => router.push("/admin/codigos/" + c.id)} className="disabled:cursor-not-allowed underline cursor-pointer">Ver</button>
                                    {" · "}
                                    <button disabled={loading || !permissions.includes("Codes.Update")} onClick={() => router.push("/admin/codigos/" + c.id + "/editar")} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <UndoCreate title={"Código de descuento creado exitosamente."} action={fetchDeleteCode} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
            {selectedCode &&
                <UpdateCodeStatus open={isUpdateStatusOpen} setOpen={setIsUpdateStatusOpen} code={selectedCode} reload={fetchCodes} />
            }
        </>
    )
}

function CodesPage({ session }: { session: AuthenticatedUser }) {
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <CodesPageContent session={session}/>
        </Suspense>
    )
}

export default CodesPage