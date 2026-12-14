"use client"
import { Patient } from "@/app/generated/prisma/client"
import TogglePatientCanQuote from "@/components/persons/patients/TogglePatientCanQuote"
import NavBarPersons from "@/components/persons/PersonsNavBar"
import { formatDate } from "@/lib/formatDate"
import { capitalizeWords, normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function PatientsPage({ session }: { session: AuthenticatedUser }) {
    const loaded = useRef(false)

    const permissions = session.role.permissions

    const router = useRouter()

    const [patients, setPatients] = useState<Patient[]>([])
    const [search, setSearch] = useState("")

    const [isToggleCanQuoteOpen, setIsToggleCanQuoteOpen] = useState(false)
    const [selectedPatient, setSelectedPatient] = useState<Patient>()

    const publicUrl = process.env.NEXT_PUBLIC_APP_URL!

    async function fetchPatients() {
        try {
            const response = await axios.get("/api/patients")
            setPatients(response.data)
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchResetCode(id: number) {
        try {
            toast.loading("Generando código...")

            await axios.post("/api/patients/" + id + "/reset-code")

            toast.dismissAll()
            toast.success("Código generado exitosamente.")
            fetchPatients()
        } catch (e: any) {
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchPatients()
        loaded.current = true
    }, [])

    let patientResults = patients
    if (search.trim() === "") {
        patientResults = [...patients]
    } else {
        let s = search.trim().toUpperCase()
        patientResults = patients.filter((p) => {
            return (
                normalizeText(p.firstName + " " + p.lastName + " " + p.secondLastName).includes(s) ||
                p.curp?.toUpperCase().includes(s) ||
                p.phone.toUpperCase().includes(s)
            )
        })
    }

    function isCodeValid(p: Patient) {
        const now = new Date()
        const lastReset = new Date(p.lastCodeReset)

        const diff = Math.floor((now.getTime() - lastReset.getTime()) / (1000 * 60 * 60 * 24))



        if (diff > p.quoteCodeResetLife) return false
        return true
    }

    function shareQuoteLink(p: Patient) {
        const phone = p.countryCode + p.phone

        const message = `¡Hola, ${capitalizeWords(p.firstName)}!
    
Le compartimos su enlace para acceder al sistema de cotizaciones, para poder utilizar el servicio deberá identificarse con el número de teléfono con el que se asoció a RenaVital.

${publicUrl}/cotizaciones/nueva/${p.code}

Para cualquier duda, no dude en ponerse en contacto con nosotros. 
    `

        const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)

        window.open(url, "_blank")
    }

    return (
        <>
            <NavBarPersons selected="pacientes" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-xl">Pacientes</h1>
                <button disabled={!permissions.includes("Patients.Create")} onClick={() => router.push("/admin/personas/pacientes/nuevo")} className="underline cursor-pointer disabled:cursor-not-allowed">Registrar nuevo</button>
                <input placeholder="Buscar por nombre, CURP o teléfono..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <table>
                    <thead>
                        <tr>
                            <th className="border p-1">Nombre</th>
                            <th className="border p-1">Teléfono</th>
                            <th className="border p-1">CURP</th>
                            <th className="border p-1">Fecha de nacimiento</th>
                            <th className="border p-1">¿Puede realizar una cotización?</th>
                            <th className="border p-1">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patientResults.sort((a, b) => a.firstName.localeCompare(b.firstName)).map((p) => (
                            <tr key={p.id}>
                                <td className="border p-1">
                                    {p.firstName}{" "}{p.lastName}{" "}{p.secondLastName ?? ""}
                                </td>

                                <td className="border p-1">
                                    {p.countryCode}{" "}{p.phone}
                                </td>

                                <td className="border p-1">
                                    {p.curp ?? "-"}
                                </td>

                                <td className="border p-1">
                                    {formatDate(p.birthday)}
                                </td>

                                <td className="border p-1">
                                    <button disabled={!permissions.includes("Patients.Update")} onClick={() => { setSelectedPatient(p); setIsToggleCanQuoteOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">
                                        {p.canQuote ? "Permitido" : "No permitido"}
                                    </button>
                                    {p.canQuote &&
                                        <Fragment>
                                            {isCodeValid(p) ?
                                                <button onClick={() => shareQuoteLink(p)} className="hover:underline cursor-pointer disabled:cursor-not-allowed">
                                                    Compartir enlace para cotizar
                                                </button> :
                                                <Fragment>
                                                    <p className="font-bold text-red-500">Código Vencido</p>
                                                    <button disabled={!permissions.includes("Patients.Update")} onClick={() => fetchResetCode(p.id)} className="hover:underline cursor-pointer disabled:cursor-not-allowed">Generar nuevo código</button>
                                                </Fragment>
                                            }
                                        </Fragment>
                                    }
                                </td>

                                <td className="border p-1">
                                    <button disabled={!permissions.includes("Patients.Read")} onClick={() => router.push("/admin/personas/pacientes/" + p.id)} className="underline cursor-pointer disabled:cursor-not-allowed">Ver más</button>
                                    <button disabled={!permissions.includes("Patients.Update") }onClick={() => router.push("/admin/personas/pacientes/" + p.id + "/editar")} className="underline cursor-pointer disabled:cursor-not-allowed">Editar</button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {selectedPatient &&
                <>
                    <TogglePatientCanQuote open={isToggleCanQuoteOpen} setOpen={setIsToggleCanQuoteOpen} patient={selectedPatient} reload={fetchPatients} />
                </>
            }
        </>
    )
}

export default PatientsPage