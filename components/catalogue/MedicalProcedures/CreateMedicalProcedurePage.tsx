"use client"

import { Anesthesia, Procedure, Specialty, Stay } from '@/app/generated/prisma/client'
import NavBarCatalogue from '@/components/catalogue/NavBarCatalogue'
import { normalizeText } from '@/lib/normalizeText'
import { AuthenticatedUser, ConfigurationInfo } from '@/lib/types'
import axios, { spread } from 'axios'
import { ArrowLeft, ChevronRight, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'

function CreateMedicalProcedurePage({session}:{session:AuthenticatedUser}) {
    const loaded = useRef(false)
    const [loading, setLoading] = useState(false)

    const router = useRouter()

    const [configurations, setConfigurations] = useState<ConfigurationInfo[]>([])
    const [anesthesias, setAnesthesias] = useState<Anesthesia[]>([])
    const [procedures, setProcedures] = useState<Procedure[]>([])
    const [stays, setStays] = useState<Stay[]>([])
    const [specialties, setSpecialties] = useState<Specialty[]>([])

    const [selectedProcedure, setSelectedProcedure] = useState<number>(-1)
    const [selectedAnesthesia, setSelectedAnesthesia] = useState<number>(-1)
    const [selectedStay, setSelectedStay] = useState<number>(-1)

    const [selectedSpecialties, setSelectedSpecialties] = useState<number[]>([])
    const [selectedConfigurations, setSelectedConfigurations] = useState<number[]>([])

    const [spSearch, setSpSearch] = useState("")

    const [showingSpecialties, setShowingSpecialties] = useState(false)
    const [showingConfigurations, setShowingConfigurations] = useState(false)

    const [defaultConfigurationId, setDefaultConfigurationId] = useState<number>(-1)

    const initialMedicalProcedure = {
        code: "",
        name: ""
    }

    const [medicalProcedure, setMedicalProcedure] = useState<{
        code: string,
        name: string,
    }>(initialMedicalProcedure)

    async function fetchInitialInfo() {
        try {
            setLoading(true)

            const response = await axios.get("/api/medicalProcedures/initialInfo")
            const data = response.data

            setConfigurations(data.configurations)
            setSpecialties(data.specialties)
            setProcedures(data.procedures)
            setAnesthesias(data.anesthesias)
            setStays(data.stays)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchInitialInfo()
        loaded.current = true
    }, [])

    function handleChange(e: any) {
        setMedicalProcedure((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    function handleBlur(e: any) {
        setMedicalProcedure((prev) => ({
            ...prev,
            [e.target.name]: e.target.value.toUpperCase()
        }))
    }

    let spResults = specialties.filter((s) => !selectedSpecialties.includes(s.id))
    if (spSearch.trim() !== "") {
        let s = normalizeText(spSearch)
        spResults = spResults.filter((sp) => normalizeText(sp.name).includes(s))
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

    function toggleSpecialty(id: number) {
        let aux = [...selectedSpecialties]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
        } else {
            aux.push(id)
        }

        setSelectedSpecialties(aux)
    }

    function toggleConfiguration(id: number) {
        let aux = [...selectedConfigurations]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
            if (defaultConfigurationId === id) {
                setDefaultConfigurationId(-1)
            }
        } else {
            aux.push(id)
        }

        setSelectedConfigurations(aux)
    }

    async function fetchCreate() {
        try {
            setLoading(true)
            toast.loading("Creando...")

            if (medicalProcedure.code.trim() === "") throw new Error("Ingrese un código para el procedimiento.")
            if (medicalProcedure.name.trim() === "") throw new Error("Ingrese un nombre para el procedimiento.")

            if (selectedSpecialties.length === 0) throw new Error("Seleccione al menos una especialidad.")
            if (selectedConfigurations.length === 0) throw new Error("Seleccione al menos una configuración.")

            if (defaultConfigurationId === -1) throw new Error("Seleccione una configuración predeterminada.")

            const data = {
                code: medicalProcedure.code,
                name: medicalProcedure.name,
                defaultConfigurationId: Number(defaultConfigurationId),
                configurationIds: selectedConfigurations,
                specialtyIds: selectedSpecialties
            }

            const response = await axios.post("/api/medicalProcedures", data)

            setLoading(false)
            toast.dismissAll()
            router.push("/admin/catalogo/procedimientos?success=true&created=" + response.data.id)
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return (
        <>
            <NavBarCatalogue selected='procedimientos' session={session}/>
            <div className='flex flex-col gap-1 p-5 mt-15'>
                <div className='flex flex-row gap-1 items-center'>
                    <button disabled={loading} onClick={() => router.push("/admin/catalogo/procedimientos")} className='disabled:cursor-not-allowed cursor-pointer opacity-60 hover:opacity-100'>
                        <ArrowLeft />
                    </button>
                    <h1 className='font-bold text-xl'>Nuevo Procedimiento</h1>
                </div>

                <button disabled={loading} onClick={fetchCreate} className='hover:underline disabled:cursor-not-allowed cursor-pointer'>Guardar</button>

                <h1 className='font-bold text-lg mt-3'>Información del procedimiento médico</h1>
                <div className='p-2 border border-zinc-300 rounded-md flex flex-col gap-1'>
                    <label className='font-bold'>Código</label>
                    <input className='p-1 border border-zinc-300 rounded-md' placeholder='Código' value={medicalProcedure.code} onChange={handleChange} name="code" onBlur={handleBlur} />

                    <label className='font-bold'>Código</label>
                    <input className='p-1 border border-zinc-300 rounded-md' placeholder='Nombre del procedimiento' value={medicalProcedure.name} onChange={handleChange} name="name" onBlur={handleBlur} />
                </div>

                <button onClick={() => setShowingSpecialties(!showingSpecialties)} className='flex flex-row gap-2 cursor-pointer items-center'>
                    <h1 className='font-bold text-lg mt-3'>Especialidades</h1>
                    <ChevronRight className={`${showingSpecialties && "rotate-90"} transition-all`} />
                </button>
                <p className='text-sm'>{selectedSpecialties.length} seleccionada(s).</p>

                <div className={` transition-[max-height] flex flex-row gap-5 rounded-md border-zinc-300 ${showingSpecialties ? "border  p-2 max-h-250 overflow-y-scroll" : "overflow-hidden max-h-0 pointer-events-none"}`}>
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

                <button onClick={() => setShowingConfigurations(!showingConfigurations)} className='flex flex-row gap-1 cursor-pointer items-center'>
                    <h1 className='font-bold text-lg mt-3'>Configuraciones</h1>
                    <ChevronRight className={`${showingConfigurations && "rotate-90"} transition-all`} />
                </button>


                <p className='text-sm'>{selectedConfigurations.length} seleccionada(s).</p>

                {showingConfigurations &&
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
                }

            </div>
        </>

    )
}

export default CreateMedicalProcedurePage