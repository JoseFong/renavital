"use client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import NavBarPersons from "@/components/persons/PersonsNavBar"
import CreateSpecialty from "@/components/persons/specialties/CreateSpecialty"
import ToggleSpecialtyStatus from "@/components/persons/specialties/ToggleSpecialtyStatus"
import UpdateSpecialty from "@/components/persons/specialties/UpdateSpecialty"
import UndoCreate from "@/components/public/UndoCreate"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, SpecialtyInfo } from "@/lib/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function SpecialtiesPage({session}:{session:AuthenticatedUser}) {
    const loaded = useRef(false)

    const [loading,setLoading] = useState(false)

    const permissions = session.role.permissions

    const router = useRouter()

    const [specialties, setSpecialties] = useState<SpecialtyInfo[]>([])

    const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyInfo | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [isUpdateOpen, setIsUpdateOpen] = useState(false)
    const [isToggleStatusOpen,setIsToggleStatusOpen] = useState(false)

    const [isConfirmationOpen,setIsConfirmationOpen] = useState(false)
    const [created,setCreated] = useState()

    const [search, setSearch] = useState("")

    async function fetchSpecialties() {
        try {
            const response = await axios.get("/api/specialties")
            setSpecialties(response.data)
        } catch (e: any) {
            if (e.response && e.response.data && e.response.data.message) {
                toast.error(e.response.data.message)
            } else {
                toast.error(e.message)
            }
        }
    }

    async function fetchDeleteSpecialty() {
        try {
            setLoading(true)
            toast.loading("Eliminando...")

            await axios.delete("/api/specialties/"+created)
            
            setLoading(false)
            toast.dismissAll()
            toast.success("Especialidad eliminada exitosamente.")
            fetchSpecialties()
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchSpecialties()
        loaded.current = true
    }, [])

    let specialtyResults = [...specialties]
    if (search.trim() !== "") {
        let s = normalizeText(search)
        specialtyResults = specialtyResults.filter((sr) => normalizeText(sr.name).includes(s))
    }

    return (
        <>
            <NavBarCatalogue selected="especialidades" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold">Especialidades</h1>
                <button disabled={loading || !permissions.includes("Specialties.Create")} onClick={() => setIsCreateOpen(true)} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar</button>
                <input placeholder="Buscar especialidades" value={search} onChange={(e) => setSearch(e.target.value)} />
                <table>
                    <thead>
                        <tr>
                            <th className="border p-1">Especialidad</th>
                            <th className="border p-1">Estado</th>
                            <th className="border p-1">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {specialtyResults.map((s) => (
                            <tr key={s.id}>
                                <td className="border p-1">{s.name}</td>
                                <td className="border p-1">
                                    <button disabled={loading || !permissions.includes("Specialties.Activate")} onClick={()=>{setSelectedSpecialty(s); setIsToggleStatusOpen(true)}} className="underline cursor-pointer disabled:cursor-not-allowed">{s.active ? "Activo" : "Inactivo"}</button>
                                </td>
                                <td className="border p-1 gap-1">
                                    <button disabled={loading || !permissions.includes("Specialties.ManageDoctors")} onClick={() => router.push("/admin/catalogo/especialidades/" + s.id + "/medicos")} className=" underline cursor-pointer disabled:cursor-not-allowed">Ver médicos</button>{" "}
                                    <button disabled={loading || !permissions.includes("Specialties.ManageMedicalProcedures")} onClick={() => router.push("/admin/catalogo/especialidades/" + s.id + "/procedimientos")} className="disabled:cursor-not-allowed underline cursor-pointer">Gestionar procedimientos</button>{" "}
                                    <button disabled={loading || !permissions.includes("Specialties.Update")} onClick={() => { setSelectedSpecialty(s); setIsUpdateOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">Editar</button>{" "}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <UndoCreate title={"Especialidad creada exitosamente."} action={fetchDeleteSpecialty} open={isConfirmationOpen} setOpen={setIsConfirmationOpen}/>
            <CreateSpecialty open={isCreateOpen} setOpen={setIsCreateOpen} reload={fetchSpecialties} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
            {selectedSpecialty && <>
                <ToggleSpecialtyStatus open={isToggleStatusOpen} setOpen={setIsToggleStatusOpen} specialty={selectedSpecialty} reload={fetchSpecialties}/>
                <UpdateSpecialty open={isUpdateOpen} setOpen={setIsUpdateOpen} reload={fetchSpecialties} specialty={selectedSpecialty} />
            </>}
        </>
    )
}

export default SpecialtiesPage