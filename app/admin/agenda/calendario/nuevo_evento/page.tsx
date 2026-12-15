"use client"
import { Doctor, Patient, Room } from "@/app/generated/prisma/client"
import ScheduleNavBar from "@/components/schedule/ScheduleNavBar"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

const hours = [
    8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7
]

const minutes = [
    0, 10, 20, 30, 40, 50
]


function PageContent() {
    const loaded = useRef(false)

    const router = useRouter()

    const [loading, setLoading] = useState(false)

    const searchParams = useSearchParams()
    const room = searchParams.get("room")

    const initEvent = {
        name: "",
        eventType: "",
        roomId: "",
        date: "",
        status: "",
        startHour: "",
        startMinute: "",
        startAP: "am",
        endHour: "",
        endMinute: "",
        endAP: "am"
    }

    const [event, setEvent] = useState<{
        name: string,
        eventType: string,
        roomId: string,
        date: string
        status: string,
        startHour: string,
        startMinute: string,
        startAP: string
        endHour: string,
        endMinute: string,
        endAP: string
    }>(initEvent)

    return null

    const [selectedDoctors, setSelectedDoctors] = useState<number[]>([])
    const [selectedPatients, setSelectedPatients] = useState<number[]>([])

    const [patients, setPatients] = useState<Patient[]>([])
    const [doctors, setDoctors] = useState<Doctor[]>([])
    const [rooms, setRooms] = useState<Room[]>([])

    const [doctorSearch, setDoctorSearch] = useState("")
    const [patientSearch, setPatientSearch] = useState("")

    const [amPmOptionsStart, setAmPmOptionsStart] = useState<string[]>(["am", "pm"])
    const [amPmOptionsEnd, setAmPmOptionsEnd] = useState<string[]>(["am", "pm"])

    const [showPeople, setShowPeople] = useState(false)

    function handleChange(e: any) {
        setEvent({
            ...event,
            [e.target.name]: e.target.value
        })
    }

    function handleBlur(e: any) {
        setEvent({
            ...event,
            [e.target.name]: e.target.value.toUpperCase()
        })
    }

    async function fetchRooms() {
        try {
            const response = await axios.get("/api/rooms?active=true")
            setRooms(response.data)
            if (response.data.some((r: Room) => r.id === Number(room)) && room) {
                setEvent({
                    ...event,
                    roomId: room
                })
            }
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchDoctors() {
        try {
            const response = await axios.get("/api/doctors")
            setDoctors(response.data)
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchPatients() {
        try {
            const response = await axios.get("/api/patients")
            setPatients(response.data)
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return

        fetchRooms()
        fetchDoctors()
        fetchPatients()

        loaded.current = true
    }, [])

    function toggleDoctors(id: number) {
        let aux = [...selectedDoctors]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
        } else {
            aux.push(id)
        }

        setSelectedDoctors(aux)
    }

    function togglePatients(id: number) {
        let aux = [...selectedPatients]

        if (aux.includes(id)) {
            aux = aux.filter((a) => a !== id)
        } else {
            aux.push(id)
        }

        setSelectedPatients(aux)
    }

    let doctorResults = [...doctors]
    if (doctorSearch.trim() !== "") {
        const s = normalizeText(doctorSearch)
        doctorResults = doctorResults.filter((d) => {
            const fullName = normalizeText(d.firstName + " " + d.lastName + " " + (d.secondLastName ?? ""))

            if (fullName.includes(s)) return d
        })
    }

    let patientResults = [...patients]
    if (patientSearch.trim() !== "") {
        const s = normalizeText(patientSearch)
        patientResults = patientResults.filter((p) => {
            const fullName = normalizeText(p.firstName + " " + p.lastName + " " + (p.secondLastName ?? ""))

            if (fullName.includes(s)) return p
        })
    }

    useEffect(() => {
        if (event.startHour !== "") {
            if (Number(event.startHour) < 8 || Number(event.startHour) === 12) {
                setEvent({
                    ...event,
                    startAP: "pm"
                })
                setAmPmOptionsStart(["pm"])
            } else {
                setAmPmOptionsStart(["am", "pm"])
            }
        }
    }, [event.startHour])


    useEffect(() => {
        if (event.endHour !== "") {
            if (Number(event.endHour) < 8 || Number(event.endHour) === 12) {
                setEvent({
                    ...event,
                    endAP: "pm"
                })
                setAmPmOptionsEnd(["pm"])
            } else {
                setAmPmOptionsEnd(["am", "pm"])
            }
        }
    }, [event.endHour])


    async function fetchCreate() {
        try {
            setLoading(true)
            toast.loading("Creando evento...")

            if (event.name.trim() === "") throw new Error("Ingrese un nombre para el evento.")

            if (event.eventType === "") throw new Error("Ingrese un tipo de evento.")

            if (event.status === "") throw new Error("Ingrese un estado para el evento.")

            if (event.date === "") throw new Error("Ingrese una fecha para el evento.")

            if (event.startHour === "" || event.startMinute === "" || event.startAP === "") throw new Error("Ingrese una hora de inicio válida.")
            if (event.startHour === "" || event.startMinute === "" || event.startAP === "") throw new Error("Ingrese una hora de inicio válida.")

            const startAt = getDateString(event.date, event.startHour, event.startMinute, event.startAP)
            const endAt = getDateString(event.date, event.endHour, event.endMinute, event.endAP)

            if (new Date(startAt).getTime() >= new Date(endAt).getTime()) {
                throw new Error("Ingrese un rango de tiempo válido.")
            }

            const data = {
                name: event.name.trim(),
                startAt: startAt,
                endAt: endAt,
                status: event.status,
                eventType: event.eventType,
                roomId: event.roomId === "" ? null : Number(event.roomId),
                quoteBaseFolio: null,
                doctorIds: selectedDoctors,
                patientIds: selectedPatients
            }

            await axios.post("/api/events", data)

            setLoading(false)
            toast.dismissAll()
            toast.success("Evento creado exitosamente.")
            //router.push("/admin/agenda/calendario")
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    function getDateString(date: string, hour: string, minute: string, ap: string) {
        let hourNum = Number(hour)
        if (hourNum === 12) hourNum = 0
        if (ap === "pm") hourNum = hourNum + 12

        return date + "T" + hourNum.toString().padStart(2, "0") + ":" + minute.padStart(2, "0") + ":00"
    }

    return (
        <>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-lg">Registrar nuevo evento</h1>

                <button onClick={() => router.push("/admin/agenda/calendario")} disabled={loading} className="underline cursor-pointer">Regresar</button>

                <label className="font-bold">Nombre<span className="font-bold text-red-500">*</span></label>
                <input name="name" placeholder="Nombre" value={event.name} onChange={handleChange} onBlur={handleBlur} />

                <label className="font-bold">Tipo de Evento<span className="font-bold text-red-500">*</span></label>
                <select name="eventType" onChange={handleChange} value={event.eventType}>
                    <option value={""}>Seleccionar tipo de evento</option>
                    <option value={"PROCEDIMIENTO"}>Procedimiento</option>
                    <option value={"BLOQUEO"}>Bloqueo</option>
                    <option value={"OTRO"}>Otro</option>
                </select>

                <label className="font-bold">Estado<span className="font-bold text-red-500">*</span></label>
                <select value={event.status} onChange={handleChange} name="status">
                    <option value={""}>Seleccionar estado del evento</option>
                    <option value={"PENDIENTE"}>Apartado (Pendiente de confirmar)</option>
                    <option value={"CONFIRMADO"}>Confirmado</option>
                    <option value={"CANCELADO"}>Cancelado</option>
                </select>

                <label className="font-bold">Fecha<span className="font-bold text-red-500">*</span></label>
                <input type="date" value={event.date} onChange={handleChange} name="date" />

                <label className="font-bold">Hora de inicio<span className="font-bold text-red-500">*</span></label>
                <div className="flex flex-row gap-1">
                    <select value={event.startHour} onChange={handleChange} name="startHour" className="border">
                        <option value={""}>-</option>
                        {hours.map((h: number) => (
                            <option key={h} value={h.toString()}>{h.toString().padStart(2, "0")}</option>
                        ))}
                    </select>
                    {":"}
                    <select value={event.startMinute} onChange={handleChange} name="startMinute" className="border">
                        <option value={""}>-</option>
                        {minutes.map((m: number) => (
                            <option key={m} value={m.toString()}>{m.toString().padStart(2, "0")}</option>
                        ))}
                    </select>
                    <select className="border" value={event.startAP} onChange={handleChange} name="startAP">
                        {amPmOptionsStart.map((o) => (
                            <option key={o} value={o}>{o}</option>
                        ))}
                    </select>
                </div>

                <label className="font-bold">Hora de fin<span className="font-bold text-red-500">*</span></label>
                <div className="flex flex-row gap-1">
                    <select value={event.endHour} onChange={handleChange} name="endHour" className="border">
                        <option value={""}>-</option>
                        {hours.map((h: number) => (
                            <option key={h} value={h.toString()}>{h.toString().padStart(2, "0")}</option>
                        ))}
                    </select>
                    {":"}
                    <select value={event.endMinute} onChange={handleChange} name="endMinute" className="border">
                        <option value={""}>-</option>
                        {minutes.map((m: number) => (
                            <option key={m} value={m.toString()}>{m.toString().padStart(2, "0")}</option>
                        ))}
                    </select>
                    <select className="border" value={event.endAP} onChange={handleChange} name="endAP">
                        {amPmOptionsEnd.map((o) => (
                            <option key={o} value={o}>{o}</option>
                        ))}
                    </select>
                </div>

                <label className="font-bold">Cuarto</label>
                <select value={event.roomId} name="roomId" onChange={handleChange}>
                    <option value={""}>Seleccionar cuarto</option>
                    {rooms.sort((a, b) => a.name.localeCompare(b.name)).map((r) => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                </select>


                <label className="font-bold">Personas</label>
                <button onClick={() => setShowPeople(!showPeople)} className="underline cursor-pointer">
                    {showPeople ? "Ocultar personas" : "Mostrar personas"}
                    {" ("}
                    {selectedDoctors.length + selectedPatients.length}
                    {selectedDoctors.length + selectedPatients.length === 1 ? " seleccionada" : " seleccionadas"}
                    {")"}
                </button>

                {showPeople &&
                    <div className="flex flex-row gap-10">
                        <div className="border p-2">
                            <h1 className="font-bold">Médicos</h1>
                            <input placeholder="Buscar" value={doctorSearch} onChange={(e) => setDoctorSearch(e.target.value)} />
                            {doctorResults.map((d) => (
                                <button key={d.id} disabled={loading} onClick={() => toggleDoctors(d.id)} className="cursor-pointer disabled:cursor-not-allowed flex flex-row gap-1">
                                    <input type="checkbox" className="cursor-pointer" readOnly checked={selectedDoctors.includes(d.id)} />
                                    <p>{d.firstName}{" "}{d.lastName}{" "}{d.secondLastName ?? ""}</p>
                                </button>
                            ))}
                        </div>

                        <div className="border p-2">
                            <h1 className="font-bold">Pacientes</h1>
                            <input placeholder="Buscar" value={patientSearch} onChange={(e) => setPatientSearch(e.target.value)} />
                            {patientResults.map((p) => (
                                <button key={p.id} disabled={loading} onClick={() => togglePatients(p.id)} className="cursor-pointer disabled:cursor-not-allowed flex flex-row gap-1">
                                    <input type="checkbox" className="cursor-pointer" readOnly checked={selectedPatients.includes(p.id)} />
                                    <p>{p.firstName}{" "}{p.lastName}{" "}{p.secondLastName ?? ""}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                }


                <button disabled={loading} onClick={fetchCreate} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
            </div>
        </>
    )
}

function page({session}:{session:AuthenticatedUser}){
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <PageContent/>
        </Suspense>
    )
}

export default page