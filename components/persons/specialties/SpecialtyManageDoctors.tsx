"use client"

import { Category, MedicalProcedure, Product, ProductCategory, ProductClassification, Specialty } from "@/app/generated/prisma/client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, CategoryInfo, DoctorInfo, MedicalProcedureInfo, ProductCategoryInfo, ProductInfo } from "@/lib/types"
import axios from "axios"
import { ArrowLeft, ChevronRight, X } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function SpecialtyManageDoctors({session}:{session:AuthenticatedUser}) {
    const params = useParams()
    const id = params.id

    const loaded = useRef(false)

    const [loading, setLoading] = useState(false)

    const router = useRouter()

    const [specialty, setSpecialty] = useState<Specialty>()
    const [doctors, setDoctors] = useState<DoctorInfo[]>([])
    const [selectedDoctors, setSelectedDoctors] = useState<number[]>([])

    const [avSearch, setAvSearch] = useState("")
    const [selSearch, setSelSearch] = useState("")

    async function fetchSpecialty() {
        try {
            setLoading(true)

            const response = await axios.get("/api/specialties/" + id)
            setSpecialty(response.data)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchDoctors() {
        try {
            setLoading(true)

            const response = await axios.get("/api/doctors?active=true")
            setDoctors(response.data)

            const data: DoctorInfo[] = response.data
            let aux = data.filter((d) => d.doctorSpecialties.some((ds) => ds.specialtyId === Number(id))).map((d) => d.id)
            setSelectedDoctors(aux)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return

        fetchDoctors()
        fetchSpecialty()

        loaded.current = true
    }, [])



    let results = doctors.filter((p) => !selectedDoctors.includes(p.id))
    if (avSearch.trim() !== "") {
        let s = normalizeText(avSearch)
        results = results.filter((r) => {
            const fullN = normalizeText(r.firstName + " " + r.lastName + " " + (r.secondLastName ?? ""))
            if (fullN.includes(s)) return r
        })
    }

    let selectedResults = doctors.filter((p) => selectedDoctors.includes(p.id))
    if (selSearch.trim() !== "") {
        let s = normalizeText(selSearch)
        results = results.filter((r) => {
            const fullN = normalizeText(r.firstName + " " + r.lastName + " " + (r.secondLastName ?? ""))
            if (fullN.includes(s)) return r
        })
    }

    function toggleDoctor(id: number) {
        let aux = [...selectedDoctors]
        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
        } else {
            aux.push(id)
        }
        setSelectedDoctors(aux)
    }

    async function fetchUpdate() {
        try {
            setLoading(true)
            toast.loading("Actualizando...")

            const data = {
                doctorIds: selectedDoctors
            }

            await axios.post("/api/specialties/" + id + "/doctors", data)

            setLoading(false)
            toast.dismissAll()
            toast.success("Especialidad actualizada exitosamente.")
            router.push("/admin/catalogo/especialidades")
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    if (!specialty) return null

    return (
        <>
            <NavBarCatalogue selected="especialidades" session={session}/>
            <div className="p-5 flex flex-col gap-1 mt-15">
                <div className="flex flex-row gap-2">
                    <button disabled={loading} className="opacity-60 hover:opacity-100 cursor-pointer disabled:cursor-not-allowed" onClick={() => router.push("/admin/catalogo/especialidades")}>
                        <ArrowLeft />
                    </button>
                    <h1 className="font-bold text-xl">Administrar médicos de la especialidad '{specialty.name}'</h1>
                </div>

                <button onClick={fetchUpdate} className="hover:underline cursor-pointer disabled:cursor-not-allowed" disabled={loading}>Guardar cambios</button>

                <div className="flex flex-row gap-5">

                    <div className="flex flex-col gap-1 w-1/2">
                        <h1 className="font-bold">Médicos disponibles</h1>
                        <input className="border p-1 rounded-md" placeholder="Buscar..." value={avSearch} onChange={(e) => setAvSearch(e.target.value)} />
                        <p className="text-sm">{results.length} resultado(s)</p>

                        <div className="border p-2 border-zinc-300 rounded-md">
                            {results.sort((a, b) => a.firstName.localeCompare(b.firstName)).map((p, index) => (
                                <button
                                    onClick={() => toggleDoctor(p.id)}
                                    key={p.id}
                                    disabled={loading}
                                    className={`${index !== results.length - 1 && "border-b border-b-zinc-300 pb-2"} ${index !== 0 && "pt-2"} cursor-pointer flex flex-row justify-between items-center w-full group disabled:cursor-not-allowed`}
                                >
                                    {p.firstName}{" "}{p.lastName}{" "}{p.secondLastName ?? ""}
                                    <ChevronRight className="group-hover:opacity-100 opacity-0" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 w-1/2">
                        <h1 className="font-bold">Médicos seleccionados</h1>
                        <input className="border p-1 rounded-md" placeholder="Buscar..." value={selSearch} onChange={(e) => setSelSearch(e.target.value)} />
                        <p className="text-sm">{selectedResults.length} resultado(s)</p>

                        <div className="border p-2 border-zinc-300 rounded-md grow">
                            {selectedResults.sort((a, b) => a.firstName.localeCompare(b.firstName)).map((p, index) => (
                                <div
                                    key={p.id}
                                    className={`${index !== selectedResults.length - 1 && "border-b border-b-zinc-300 pb-2"} ${index !== 0 && "pt-2"} flex flex-row justify-between items-center w-full`}
                                >
                                    {p.firstName}{" "}{p.lastName}{" "}{p.secondLastName}
                                    <div className="flex flex-row gap-1 items-center justify-center">

                                        <button onClick={() => toggleDoctor(p.id)} disabled={loading} className="hover:bg-red-500/30 rounded-md w-6 h-6 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed">
                                            <X color="red" className="w-5/6" />
                                        </button>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </>

    )
}

export default SpecialtyManageDoctors