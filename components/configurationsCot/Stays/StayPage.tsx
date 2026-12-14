"use client"
import { Stay } from "@/app/generated/prisma/client"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import CreateStay from "@/components/configurationsCot/Stays/CreateStay"
import UpdateStay from "@/components/configurationsCot/Stays/UpdateStay"
import UpdateStayStatus from "@/components/configurationsCot/Stays/UpdateStayStatus"
import UndoCreate from "@/components/public/UndoCreate"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function StayPage({session}:{session:AuthenticatedUser}) {
  const loaded = useRef(false)

  const permissions = session.role.permissions

  const [loading, setLoading] = useState(false)
  const [stays, setStays] = useState<Stay[]>([])

  const [selectedStay, setSelectedStay] = useState<Stay | null>(null)

  const [isCreateStayOpen, setIsCreateStayOpen] = useState(false)
  const [isUpdateStayOpen, setIsUpdateStayOpen] = useState(false)
  const [isUpdateStayStatusOpen, setIsUpdateStayStatusOpen] = useState(false)

  const [isConfirmationOpen,setIsConfirmationOpen] = useState(false)
  const [created,setCreated] = useState()

  async function fetchStays() {
    try {
      setLoading(true)

      const response = await axios.get("/api/stays")
      setStays(response.data)

      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      if (e.response && e.response.data && e.response.data.message) {
        toast.error(e.response.data.message)
      } else {
        toast.error(e.message)
      }
    }
  }

  async function fetchDeleteStay() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/stays/"+created)

      toast.dismissAll()
      setLoading(false)
      fetchStays()
      toast.success("Tipo de estancia eliminado exitosamente.")
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (loaded.current === false)
      fetchStays()
    loaded.current = true
  }, [])

  return (
    <div>
      <NavBarConfig selected="estancia" session={session}/>
      <div className="p-5 flex flex-col gap-1 mt-15">
        <h1 className="font-bold">Tipos de estancias</h1>
        <button disabled={loading || !permissions.includes("Stays.Create")} onClick={() => setIsCreateStayOpen(true)} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar</button>
        <table>
          <thead>
            <tr>
              <th className="border-2 p-1">Id</th>
              <th className="border-2 p-1">Código</th>
              <th className="border-2 p-1">Nombre</th>
              <th className="border-2 p-1">Abreviación</th>
              <th className="border-2 p-1">Estado</th>
              <th className="border-2 p-1">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {stays.map((s: Stay) => (
              <tr key={s.id}>
                <td className="border-2 p-1">{s.id}</td>
                <td className="border-2 p-1">{s.code}</td>
                <td className="border-2 p-1">{s.name}</td>
                <td className="border-2 p-1">{s.shortForm}</td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Stays.Activate")} onClick={() => { setSelectedStay(s); setIsUpdateStayStatusOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">
                    {s.active ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Stays.Update")} onClick={() => { setSelectedStay(s); setIsUpdateStayOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CreateStay open={isCreateStayOpen} setOpen={setIsCreateStayOpen} reload={fetchStays} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
      <UndoCreate title={"Tipo de estancia creada exitosamente."} action={fetchDeleteStay} open={isConfirmationOpen} setOpen={setIsConfirmationOpen }/>
      {selectedStay && <>
        <UpdateStay open={isUpdateStayOpen} setOpen={setIsUpdateStayOpen} stay={selectedStay} reload={fetchStays} />
        <UpdateStayStatus open={isUpdateStayStatusOpen} setOpen={setIsUpdateStayStatusOpen} stay={selectedStay} reload={fetchStays} />
      </>}
    </div>
  )
}

export default StayPage