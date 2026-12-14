"use client"

import { Specialty } from "@/app/generated/prisma/client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, MedicalProcedureInfo, SpecialtyInfo } from "@/lib/types"
import axios from "axios"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function MedicalProcedureManageSpecialties({session}:{session:AuthenticatedUser}) {
    const loaded = useRef(false)

    const [loading, setLoading] = useState(false)

    const params = useParams()
    const id = params.id

    const router = useRouter()

    const [specialties, setSpecialties] = useState<SpecialtyInfo[]>([])
    const [medicalProcedure, setMedicalProcedure] = useState<MedicalProcedureInfo>()

    const [spSearch, setSpSearch] = useState("")

    const [selectedSpecialties, setSelectedSpecialties] = useState<number[]>([])

    let spResults = specialties.filter((s) => !selectedSpecialties.includes(s.id))
    if (spSearch.trim() !== "") {
        let s = normalizeText(spSearch)
        spResults = spResults.filter((sp) => normalizeText(sp.name).includes(s))
    }

    async function fetchSpecialties() {
        try {
            setLoading(true)

            const response = await axios.get("/api/specialties?active=true")
            setSpecialties(response.data)

            const data: SpecialtyInfo[] = response.data

            let aux = data.filter((d) => d.medicalProcedureSpecialties.some((mps) => mps.medicalProcedureId === Number(id))).map((d) => d.id)
            setSelectedSpecialties(aux)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchUpdate() {
        try {
            setLoading(true)
            toast.loading("Cargando...")

            const data = {
                specialtyIds: selectedSpecialties
            }

            await axios.post("/api/medicalProcedures/" + id + "/specialties", data)

            setLoading(false)
            toast.dismissAll()
            toast.success("Procedimiento actualizado exitosamente.")
            router.push("/admin/catalogo/procedimientos")
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchMedicalProcedure() {
        try {
            setLoading(true)

            const response = await axios.get("/api/medicalProcedures/" + id)
            setMedicalProcedure(response.data)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchSpecialties()
        fetchMedicalProcedure()
        loaded.current = true
    }, [])

    function toggleSpecialty(id: number) {
        let aux = [...selectedSpecialties]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
        } else {
            aux.push(id)
        }

        setSelectedSpecialties(aux)
    }

    if (!medicalProcedure) return null

    return (
        <>
            <NavBarCatalogue selected="procedimientos" session={session}/>
            <div className="p-5 flex flex-col gap-1 mt-15">
                <div className="flex flex-row gap-2">
                    <button onClick={() => router.push("/admin/catalogo/procedimientos")} className="cursor-pointer opacity-60 hover:opacity-100">
                        <ChevronLeft />
                    </button>
                    <h1 className="font-bold text-xl">Administrar especialidades del procedimiento '{medicalProcedure.name}'</h1>
                </div>

                <button disabled={loading} onClick={fetchUpdate} className="hover:underline disabled:cursor-not-allowed cursor-pointer">Guardar</button>

                <div className="flex flex-row gap-5 rounded-md border-zinc-300 border p-2 mt-5">
                    <div className='flex flex-col gap-1 w-1/2'>
                        <h1 className='font-bold'>Especialidades disponibles</h1>
                        <input className='border border-zinc-300 p-1 rounded-md' placeholder='Buscar...' value={spSearch} onChange={(e) => setSpSearch(e.target.value)} />
                        {spResults.map((s) => (
                            <button onClick={() => toggleSpecialty(s.id)} key={s.id} className='cursor-pointer group flex flex-row gap-1'>
                                <p>{s.name}</p>
                                <ChevronRight className='group-hover:opacity-100 opacity-0' />
                            </button>
                        ))}
                    </div>

                    <div className={`flex flex-col gap-1 w-1/2`}>
                        <h1 className='font-bold'>Especialidades seleccionadas</h1>
                        {specialties.filter((s) => selectedSpecialties.includes(s.id)).map((s) => (
                            <button onClick={() => toggleSpecialty(s.id)} key={s.id} className='cursor-pointer group flex flex-row gap-1'>
                                <p>{s.name}</p>
                                <X className='group-hover:opacity-100 opacity-0' />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </>

    )
}

export default MedicalProcedureManageSpecialties