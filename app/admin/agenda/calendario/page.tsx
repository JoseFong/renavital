"use client"
import ScheduleNavBar from "@/components/schedule/ScheduleNavBar"
import { formatDateTimeToYYYYMMDD } from "@/lib/formatDate"
import { EventInfo } from "@/lib/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { ChevronRight } from "lucide-react"
import { ChevronLeft } from "lucide-react"
import { Room } from "@/app/generated/prisma/client"

const hours = [
  8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7
]

const minutes = [
  0, 10, 20, 30, 40, 50
]

type EventPosition = {
  event: EventInfo,
  start: number,
  length: number
}

function page() {
  const loaded = useRef(false)

  const router = useRouter()

  const [loading, setLoading] = useState(false)

  const [date, setDate] = useState<Date>()
  const [dateInput, setDateInput] = useState("")
  const [lowerLimit, setLowerLimit] = useState<Date>()
  const [upperLimit, setUpperLimit] = useState<Date>()
  const [rooms, setRooms] = useState<Room[]>([])

  const [events, setEvents] = useState<EventInfo[]>([])

  useEffect(() => {
    if (loaded.current) return

    fetchRooms()

    const now = new Date()
    setDate(now)
    setDateInput(formatDateTimeToYYYYMMDD(now))
    setNewLimits(now)

    loaded.current = true
  }, [])

  function setNewLimits(pivotDate: Date) {
    const pd = new Date(formatDateTimeToYYYYMMDD(pivotDate) + "T00:00:00")

    setUpperLimit(new Date(pd.getTime() + (7 * 24 * 60 * 60 * 1000)))
    setLowerLimit(new Date(pd.getTime() - (7 * 24 * 60 * 60 * 1000)))
  }

  function handleDateChange(e: any) {
    setDateInput(e.target.value)
  }

  function handleDateBlur(e: any) {
    if (e.target.value !== "") {
      if (!isDateBetweenLimits(new Date(e.target.value + "T00:00:00"))) {
        setNewLimits(new Date(e.target.value))
      }
    }

    if (e.target.value !== "") {
      const newDate = new Date(e.target.value + "T00:00:00")
      setDate(newDate)
    }
  }

  function isDateBetweenLimits(newDate: Date) {
    if (!lowerLimit || !upperLimit) return false
    if (
      newDate.getTime() >= lowerLimit.getTime() &&
      newDate.getTime() <= upperLimit.getTime()
    ) {
      return true
    }

    return false
  }

  async function fetchEventsInRange(signal?: AbortSignal) {
    try {
      setLoading(true)
      toast.loading("Cargando...")

      if (!lowerLimit || !upperLimit) return

      const low = formatDateTimeToYYYYMMDD(lowerLimit)
      const up = formatDateTimeToYYYYMMDD(upperLimit)

      const response = await axios.get("/api/events?start=" + low + "&end=" + up)
      setEvents(response.data)

      setLoading(false)
      toast.dismissAll()
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  async function fetchRooms() {
    try {
      const response = await axios.get("/api/rooms")
      setRooms(response.data)
    } catch (e: any) {
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (!lowerLimit || !upperLimit) return
    fetchEventsInRange()
  }, [lowerLimit, upperLimit])

  let todaysEvents = [...events]
  if (date)
    todaysEvents = todaysEvents.filter((e) => {
      if (e.startAt.slice(0, 10) === formatDateTimeToYYYYMMDD(date)) {
        return e
      }
    })

  let eventPositions: EventPosition[] = []
  todaysEvents.forEach((e) => {
    const length = getEventLength(e)
    const start = getEventStart(e)
    eventPositions.push({ event: e, start, length })
  })

  function getEventLength(e: EventInfo) {
    const startTime = (new Date(e.startAt)).getTime()
    const endTime = (new Date(e.endAt)).getTime()
    const diff = endTime - startTime
    return diff / (1000 * 60 * 10)
  }

  function getEventStart(e: EventInfo) {
    const baseDayTime = (new Date(e.startAt.slice(0, 10) + "T00:00:00")).getTime()
    const startTime = (new Date(e.startAt)).getTime()
    const diff = startTime - baseDayTime
    return (diff - (8 * 60 * 60 * 1000)) / (1000 * 60 * 10)
  }

  function isCellOccupied(pos: number) {
    let occupied = false
    eventPositions.forEach((e) => {
      const start = e.start
      const end = start + e.length
      if (pos >= start && pos < end) occupied = true
    })

    return occupied
  }

  function moveDate(change: number) {
    if (!date) return
    const newDate = new Date(date.getTime() + (24 * 60 * 60 * 1000) * change)
    setDate(newDate)
    setDateInput(formatDateTimeToYYYYMMDD(newDate))
    if (!isDateBetweenLimits(newDate)) {
      setNewLimits(newDate)
    }
  }

  return (
    <>
      <ScheduleNavBar selected="calendario" />
      <div className="flex flex-col gap-1 p-5">
        <h1 className="font-bold text-lg">Calendario</h1>

        <button onClick={() => router.push("/admin/agenda/calendario/nuevo_evento")} className="underline cursor-pointer">Nuevo evento</button>

        <div className="flex flex-row gap-2">
          <button onClick={() => moveDate(-1)} className="border rounded-md cursor-pointer p-1">
            <ChevronLeft />
          </button>
          <input className="border p-1 rounded-md" type="date" value={dateInput} onChange={handleDateChange} onBlur={handleDateBlur} />
          <button onClick={() => moveDate(1)} className="border rounded-md cursor-pointer p-1">
            <ChevronRight />
          </button>
        </div>


        <div className="flex border">
          <table className="text-sm w-full">
            <thead>
              <tr>
                <th className="border p-1 border-zinc-500 w-1/8">Hora</th>
                {rooms.map((r) => (
                  <td className="border border-zinc-500 p-1" key={r.id}>{r.name}</td>
                ))}
              </tr>
            </thead>
            <tbody>
              {hours.map((h: number, hIndex) => (
                <Fragment key={hIndex}>
                  {minutes.map((m: number, mIndex) => (
                    <tr key={mIndex} className="h-2">
                      {(hIndex * 6 + mIndex) % 3 === 0 &&
                        <td className="border p-1 border-zinc-400" rowSpan={3}>
                          {h.toString().padStart(2, "0")}{":"}{m.toString().padStart(2, "0")}
                        </td>
                      }
                      {rooms.map((r) => {
                        const position = hIndex * 6 + mIndex

                        const roomEvents = eventPositions.filter(
                          (e) => e.event.roomId === r.id
                        )

                        const currentEvent = roomEvents.find(
                          (e) => e.start === position
                        )

                        const occupied = roomEvents.some(
                          (e) => position >= e.start && position < e.start + e.length
                        )

                        return (
                          <Fragment key={r.id}>
                            {currentEvent ? (
                              <td
                                className="border p-1 bg-blue-300 border-zinc-600"
                                rowSpan={currentEvent.length}
                              >
                                {currentEvent.event.name}
                              </td>
                            ) : (
                              !occupied && (
                                <td className="border p-1 border-zinc-400"></td>
                              )
                            )}
                          </Fragment>
                        )
                      })}


                    </tr>
                  )
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </>
  )
}

export default page