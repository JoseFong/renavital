"use client"

import { Anesthesia, MedicalProcedureConfiguration, Procedure, Specialty, Stay } from "@/app/generated/prisma/client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, ConfigurationInfo, MedicalProcedureInfo, SpecialtyInfo } from "@/lib/types"
import axios from "axios"
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function MedicalProcedureManageConfigurations({session}:{session:AuthenticatedUser}) {
    const loaded = useRef(false)

    const [loading, setLoading] = useState(false)

    const params = useParams()
    const id = params.id

    const router = useRouter()

    const [configurations, setConfigurations] = useState<ConfigurationInfo[]>([])
    const [procedures, setProcedures] = useState<Procedure[]>([])
    const [anesthesias, setAnesthesias] = useState<Anesthesia[]>([])
    const [stays, setStays] = useState<Stay[]>([])

    const [medicalProcedure, setMedicalProcedure] = useState<MedicalProcedureInfo>()

    const [selectedConfigurations, setSelectedConfigurations] = useState<number[]>([])
    const [defaultConfigurationId, setDefaultConfigurationId] = useState<number>(-1)
    const [selectedProcedure, setSelectedProcedure] = useState<number>(-1)
    const [selectedAnesthesia, setSelectedAnesthesia] = useState<number>(-1)
    const [selectedStay, setSelectedStay] = useState<number>(-1)

    async function fetchInitialInformation() {
        try {
            setLoading(true)

            const response = await axios.get("/api/medicalProcedures/initialInfo")
            const data = response.data

            setConfigurations(data.configurations)
            setProcedures(data.procedures)
            setAnesthesias(data.anesthesias)
            setStays(data.stays)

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

            if (selectedConfigurations.length === 0) throw new Error("Seleccione al menos una configuración")

            if (defaultConfigurationId === -1) throw new Error("Seleccione una configuración predeterminada.")

            const data = {
                configurationIds: selectedConfigurations,
                defaultConfigurationId: defaultConfigurationId
            }

            await axios.post("/api/medicalProcedures/" + id + "/configurations", data)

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

            let aux = response.data.medicalProcedureConfigurations.map((mpc: MedicalProcedureConfiguration) => mpc.configurationId)
            setSelectedConfigurations(aux)

            setDefaultConfigurationId(response.data.defaultConfigurationId)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchInitialInformation()
        fetchMedicalProcedure()
        loaded.current = true
    }, [])

    function toggleConfiguration(id: number) {
        let aux = [...selectedConfigurations]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
            if (defaultConfigurationId === id) setDefaultConfigurationId(-1)
        } else {
            aux.push(id)
        }

        setSelectedConfigurations(aux)
    }

    let configResults = configurations.filter((c) => !selectedConfigurations.includes(c.id))
    if (selectedProcedure !== -1) {
        configResults = configResults.filter((c) => c.procedureId === selectedProcedure)
    }
    if (selectedAnesthesia !== -1) {
        configResults = configResults.filter((c) => c.anesthesiaId === selectedAnesthesia)
    }
    if (selectedStay !== -1) {
        configResults = configResults.filter((c) => c.stayId === selectedStay)
    }

    if (!medicalProcedure) return null

    return (
        <>
            <NavBarCatalogue selected="procedimientos" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <div className="flex flex-row gap-2">
                    <button onClick={() => router.push("/admin/catalogo/procedimientos")} disabled={loading} className="opacity-60 hover:opacity-100 cursor-pointer">
                        <ArrowLeft />
                    </button>
                    <h1 className="font-bold text-xl">Administrar configuraciones del procedimiento '{medicalProcedure.name}'</h1>
                </div>

                <button disabled={loading} onClick={fetchUpdate} className="hover:underline cursor-pointer disabled:cursor-not-allowed">Guardar cambios</button>


                <div className='border border-zinc-300 rounded-md p-2 flex flex-col gap-2'>

                    <label className='font-bold'>Filtros</label>

                    <div className='flex flex-row gap-1'>
                        <div className='flex flex-col'>
                            <label className='font-bold text-sm'>Tipo de procedimiento</label>
                            <select value={selectedProcedure} onChange={(e) => setSelectedProcedure(Number(e.target.value))} className='p-1 border border-zinc-300 rounded-md'>
                                <option value={-1}>Seleccione una opción</option>
                                {procedures.map((p) => (
                                    <option key={p.id} value={p.id}>{p.shortForm}</option>
                                ))}
                            </select>
                        </div>

                        <div className='flex flex-col'>
                            <label className='font-bold text-sm'>Tipo de anestesia</label>
                            <select value={selectedAnesthesia} onChange={(e) => setSelectedAnesthesia(Number(e.target.value))} className='p-1 border border-zinc-300 rounded-md'>
                                <option value={-1}>Seleccione una opción</option>
                                {anesthesias.map((a) => (
                                    <option key={a.id} value={a.id}>{a.shortForm}</option>
                                ))}
                            </select>
                        </div>

                        <div className='flex flex-col'>
                            <label className='font-bold text-sm'>Tipo de estancia</label>
                            <select value={selectedStay} onChange={(e) => setSelectedStay(Number(e.target.value))} className='p-1 border border-zinc-300 rounded-md'>
                                <option value={-1}>Seleccione una opción</option>
                                {stays.map((s) => (
                                    <option key={s.id} value={s.id}>{s.shortForm}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className='flex flex-row gap-5'>
                        <div className='flex flex-col gap-1 w-1/2'>
                            <h1 className='font-bold'>Configuraciones disponibles</h1>
                            {configResults.map((c) => (
                                <button onClick={() => toggleConfiguration(c.id)} key={c.id} className='flex flex-row gap-1 cursor-pointer group'>
                                    <p>{c.procedure.shortForm}{" · "}{c.anesthesia.shortForm}{" · "}{c.stay.shortForm}</p>
                                    <ChevronRight className='group-hover:opacity-100 opacity-0' />
                                </button>
                            ))}
                        </div>

                        <div className='flex flex-col gap-1 w-1/2'>
                            <h1 className='font-bold'>Configuraciones seleccionadas</h1>
                            <p className='text-sm'>Seleccione una configuración como predeterminada</p>
                            {configurations.filter((c) => selectedConfigurations.includes(c.id)).map((c) => (
                                <div key={c.id} className='flex flex-row gap-1 items-center'>
                                    <input type="checkbox" checked={defaultConfigurationId === c.id} onChange={(e) => setDefaultConfigurationId(Number(c.id))} />
                                    <button onClick={() => toggleConfiguration(c.id)} className='flex flex-row gap-1 cursor-pointer group'>
                                        <p>{c.procedure.shortForm}{" · "}{c.anesthesia.shortForm}{" · "}{c.stay.shortForm}</p>
                                        <X className='group-hover:opacity-100 opacity-0' />
                                    </button>
                                </div>

                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default MedicalProcedureManageConfigurations