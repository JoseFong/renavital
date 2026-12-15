"use client"
import { Doctor } from "@/app/generated/prisma/client"
import ToggleDoctorStatus from "@/components/persons/medicos/ToggleDoctorStatus"
import NavBarPersons from "@/components/persons/PersonsNavBar"
import UndoCreate from "@/components/public/UndoCreate"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function DoctorsPageContent({ session }: { session: AuthenticatedUser }) {
    const loaded = useRef(false)

    const permissions = session.role.permissions

    const router = useRouter()

    const searchParams = useSearchParams()
    const success = searchParams.get("success")
    const created = searchParams.get("created")

    const [loading, setLoading] = useState(false)

    const [doctors, setDoctors] = useState<Doctor[]>([])
    const [search, setSearch] = useState("")

    const [selectedDoctor, setSelectedDoctor] = useState<Doctor>()
    const [isToggleStatusOpen, setIsToggleStatusOpen] = useState(false)

    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

    async function fetchDoctors() {
        try {
            const response = await axios.get("/api/doctors")
            setDoctors(response.data)
        } catch (e: any) {
            if (e.response && e.response.data && e.response.data.message) {
                toast.error(e.response.data.message)
            } else {
                toast.error(e.message)
            }
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchDoctors()
        if (success === "true" && created) {
            setIsConfirmationOpen(true)
        }
        loaded.current = true
    }, [])

    let doctorResults = doctors

    if (search.trim() === "") {
        doctorResults = [...doctors]
    } else {
        let s = normalizeText(search.trim())

        doctorResults = doctors.filter((d) => {
            const fullName = normalizeText(
                d.firstName +
                " " +
                d.lastName +
                " " +
                (d.secondLastName ?? "")
            )

            return (
                fullName.includes(s) ||
                normalizeText(d.licenseNumber).includes(s) ||
                normalizeText(d.rfc ?? "").includes(s) ||
                d.phone.includes(search.trim())
            )
        })
    }

    function goToDoctorPage(id: number) {
        router.push("/admin/personas/medicos/" + id)
    }

    async function fetchDeleteDoctor() {
        try {
            setLoading(true)
            toast.loading("Eliminando...")

            await axios.delete("/api/doctors/" + created)

            setLoading(false)
            toast.dismissAll()
            toast.success("Médico eliminado exitosamente.")
            fetchDoctors()
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <>
            <NavBarPersons selected="medicos" session={session}/>

            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-xl">Médicos</h1>

                <button
                    disabled={loading || !permissions.includes("Doctors.Create")}
                    onClick={() => router.push("/admin/personas/medicos/nuevo")}
                    className="underline cursor-pointer disabled:cursor-not-allowed"
                >
                    Registrar nuevo
                </button>

                <input
                    placeholder="Buscar por nombre, cédula, RFC o teléfono..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <table>
                    <thead>
                        <tr>
                            <th className="p-1 border">Nombre</th>
                            <th className="p-1 border">Teléfono</th>
                            <th className="p-1 border">Cédula Profesional</th>
                            <th className="p-1 border">RFC</th>
                            <th className="p-1 border">Estado</th>
                            <th className="p-1 border">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doctors.map((d) => (
                            <tr key={d.id}>
                                <td className="border p-1">
                                    {d.firstName}{" "}{d.lastName}{" "}{d.secondLastName ?? ""}
                                </td>
                                <td className="border p-1">
                                    {d.countryCode}{" "}{d.phone}
                                </td>
                                <td className="border p-1">
                                    {d.licenseNumber ?? "-"}
                                </td>
                                <td className="border p-1">
                                    {d.rfc ?? "-"}
                                </td>
                                <td className="border p-1">
                                    <button disabled={loading || !permissions.includes("Doctors.Activate")} className="underline cursor-pointer disabled:cursor-not-allowed" onClick={() => { setSelectedDoctor(d); setIsToggleStatusOpen(true) }}>
                                        {d.active ? "Activo" : "Inactivo"}
                                    </button>
                                </td>
                                <td className="border p-1">
                                    <button disabled={loading || !permissions.includes("Doctors.Read")} onClick={() => goToDoctorPage(d.id)} className="underline cursor-pointer disabled:cursor-not-allowed">Ver más</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <UndoCreate title={"Médico registrado exitosamente."} action={fetchDeleteDoctor} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
            {selectedDoctor && <>
                <ToggleDoctorStatus open={isToggleStatusOpen} setOpen={setIsToggleStatusOpen} doctor={selectedDoctor} reload={fetchDoctors} />
            </>}
        </>
    )
}

function DoctorsPage({session}:{session:AuthenticatedUser}){
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <DoctorsPageContent session={session}/>
        </Suspense>
    )
}

export default DoctorsPage