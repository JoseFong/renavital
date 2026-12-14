"use client"
import { Room } from "@/app/generated/prisma/client"
import UndoCreate from "@/components/public/UndoCreate"
import CreateRoomModal from "@/components/rooms/CreateRoomModal"
import UpdateRoomModal from "@/components/rooms/UpdateRoomModal"
import UpdateRoomStatusModal from "@/components/rooms/UpdateRoomStatus"
import ScheduleNavBar from "@/components/schedule/ScheduleNavBar"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function RoomsPage({session}:{session:AuthenticatedUser}) {
  const loaded = useRef(false)

  const permissions = session.role.permissions

  const [loading,setLoading] = useState(false)

  const [rooms, setRooms] = useState<Room[]>([])

  const [selectedRoom, setSelectedRoom] = useState<Room>()
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false)
  const [isUpdateRoomOpen, setIsUpdateRoomOpen] = useState(false)
  const [isUpdateRoomStatusOpen, setIsUpdateRoomStatusOpen] = useState(false)

  const [isConfirmationOpen,setIsConfirmationOpen] = useState(false)
  const [created,setCreated] = useState()

  async function fetchRooms() {
    try {
      const response = await axios.get("/api/rooms")
      setRooms(response.data)
    } catch (e: any) {
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  async function fetchDeleteRoom() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/rooms/"+created)
      
      toast.dismissAll()
      toast.success("Cuarto eliminado exitosamente...")
      fetchRooms()
      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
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
      <ScheduleNavBar selected="cuartos" session={session}/>
      <div className="flex flex-col gap-1 p-5 mt-15">
        <h1 className="font-bold text-lg">Cuartos</h1>
        <button disabled={loading || !permissions.includes("Rooms.Create")} onClick={() => setIsCreateRoomOpen(true)} className="underline cursor-pointer text-start disabled:cursor-not-allowed">Registrar cuarto</button>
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
                  <button disabled={loading || !permissions.includes("Rooms.Activate")} onClick={() => { setSelectedRoom(r); setIsUpdateRoomStatusOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">
                    {r.active ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("Rooms.Update")} onClick={() => { setSelectedRoom(r); setIsUpdateRoomOpen(true) }} className="underline cursor-pointer disabled:cursor-not-allowed">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <UndoCreate title={"Cuarto creado exitosamente."} action={fetchDeleteRoom} open={isConfirmationOpen} setOpen={setIsConfirmationOpen}/>
      <CreateRoomModal open={isCreateRoomOpen} setOpen={setIsCreateRoomOpen} reload={fetchRooms} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
      {selectedRoom &&
        <>
          <UpdateRoomModal open={isUpdateRoomOpen} setOpen={setIsUpdateRoomOpen} reload={fetchRooms} roomObj={selectedRoom} />
          <UpdateRoomStatusModal open={isUpdateRoomStatusOpen} setOpen={setIsUpdateRoomStatusOpen} reload={fetchRooms} room={selectedRoom}/>
        </>
      }
    </>
  )
}

export default RoomsPage