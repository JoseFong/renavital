"use client"
import { Room } from "@/app/generated/prisma/client"
import CreateRoomModal from "@/components/rooms/CreateRoomModal"
import UpdateRoomModal from "@/components/rooms/UpdateRoomModal"
import UpdateRoomStatusModal from "@/components/rooms/UpdateRoomStatus"
import ScheduleNavBar from "@/components/schedule/ScheduleNavBar"
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function page() {
  const loaded = useRef(false)

  const [rooms, setRooms] = useState<Room[]>([])

  const [selectedRoom, setSelectedRoom] = useState<Room>()
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false)
  const [isUpdateRoomOpen, setIsUpdateRoomOpen] = useState(false)
  const [isUpdateRoomStatusOpen, setIsUpdateRoomStatusOpen] = useState(false)

  async function fetchRooms() {
    try {
      const response = await axios.get("/api/rooms")
      setRooms(response.data)
    } catch (e: any) {
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (loaded.current) return
    fetchRooms()
    loaded.current = true
  }, [])

  return (
    <>
      <ScheduleNavBar selected="cuartos" />
      <div className="flex flex-col gap-1 p-5">
        <h1 className="font-bold text-lg">Cuartos</h1>
        <button onClick={() => setIsCreateRoomOpen(true)} className="underline cursor-pointer text-start">Registrar cuarto</button>
        <table>
          <thead>
            <tr>
              <th className="border p-1">Id</th>
              <th className="border p-1">Nombre</th>
              <th className="border p-1">Estado</th>
              <th className="border p-1">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rooms.sort((a, b) => a.name.localeCompare(b.name)).map((r) => (
              <tr key={r.id}>
                <td className="border p-1">{r.id}</td>
                <td className="border p-1">{r.name}</td>
                <td className="border p-1">
                  <button onClick={() => { setSelectedRoom(r); setIsUpdateRoomStatusOpen(true) }} className="underline cursor-pointer">
                    {r.active ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="border p-1">
                  <button onClick={() => { setSelectedRoom(r); setIsUpdateRoomOpen(true) }} className="underline cursor-pointer">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CreateRoomModal open={isCreateRoomOpen} setOpen={setIsCreateRoomOpen} reload={fetchRooms} />
      {selectedRoom &&
        <>
          <UpdateRoomModal open={isUpdateRoomOpen} setOpen={setIsUpdateRoomOpen} reload={fetchRooms} roomObj={selectedRoom} />
          <UpdateRoomStatusModal open={isUpdateRoomStatusOpen} setOpen={setIsUpdateRoomStatusOpen} reload={fetchRooms} room={selectedRoom}/>
        </>
      }
    </>
  )
}

export default page