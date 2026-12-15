"use client"
import { AuthenticatedUser, ConfigurationInfo } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import { normalizeText } from "@/lib/normalizeText"
import UndoCreate from "@/components/public/UndoCreate"

function ConfigurationsDashboardContent({session}:{session:AuthenticatedUser}) {
  const router = useRouter()

  const permissions = session.role.permissions

  const loaded = useRef(false)

  const [loading, setLoading] = useState(false)

  const [configurations, setConfigurations] = useState<ConfigurationInfo[]>([])

  const [search, setSearch] = useState("")

  const searchParams = useSearchParams()
  const success = searchParams.get("success") ?? null
  const created = searchParams.get("created") ?? null

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

  async function fetchConfigurations() {
    try {
      setLoading(true)

      const response = await axios.get("/api/configurations")
      setConfigurations(response.data)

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

  useEffect(() => {
    if (loaded.current) return

    fetchConfigurations()
    if (success === "true" && created) {
      setIsConfirmationOpen(true)
    }

    loaded.current = true
  }, [])

  let results = [...configurations]
  if (search.trim() !== "") {
    let s = normalizeText(search)
    results = results.filter((c) => {
      const text =
        normalizeText(c.anesthesia.name) + " " + normalizeText(c.anesthesia.code) + " " + normalizeText(c.anesthesia.shortForm) + " " +
      normalizeText(c.stay.name) + " " + normalizeText(c.stay.code) + " " + normalizeText(c.stay.shortForm) + " " +
      normalizeText(c.procedure.name) + " " + normalizeText(c.procedure.code) + " " + normalizeText(c.procedure.shortForm) + " " +
      normalizeText(c.code)

      if (text.includes(s)) return c
    })
  }

  async function fetchDeleteConfiguration() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/configurations/"+created)

      setLoading(false)
      toast.dismissAll()
      toast.success("Configuración eliminada exitosamente.")
      fetchConfigurations()
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  return (
    <div>
      <NavBarConfig selected="configuraciones" session={session}/>
      <div className="p-5 flex flex-col gap-1 mt-15">
        <h1 className="font-bold">Configuraciones</h1>
        <input placeholder="Búsqueda" value={search} onChange={(e) => setSearch(e.target.value)} />
        <label>{results.length} resultados</label>
        <button disabled={loading || !permissions.includes("Configurations.Create")} onClick={() => router.push("/admin/configuraciones/configuraciones/nueva")} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar</button>
        <table>
          <thead>
            <tr>
              <th className="border-2 p-1">Id</th>
              <th className="border-2 p-1">Código</th>
              <th className="border-2 p-1">Procedimiento</th>
              <th className="border-2 p-1">Anestesia</th>
              <th className="border-2 p-1">Estancia</th>
              <th className="border-2 p-1">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {results.map((c: ConfigurationInfo) => (
              <tr key={c.id}>
                <td className="border-2 p-1">{c.id}</td>
                <td className="border-2 p-1">{c.code}</td>
                <td className="border-2 p-1">{c.procedure.name}</td>
                <td className="border-2 p-1">{c.anesthesia.name}</td>
                <td className="border-2 p-1">{c.stay.name}</td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Configurations.Read")} onClick={() => router.push("/admin/configuraciones/configuraciones/" + c.id)} className="disabled:cursor-not-allowed underline cursor-pointer">Ver detalles</button>
                  {" "}
                  <button disabled={loading || !permissions.includes("Configurations.ManageMedicalProcedures")} onClick={() => router.push("/admin/configuraciones/configuraciones/" + c.id + "/procedimientos")} className="disabled:cursor-not-allowed underline cursor-pointer">Gestionar procedimientos ({c.medicalProcedureConfigurations.length})</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <UndoCreate title={"Configuración creada exitosamente."} action={fetchDeleteConfiguration} open={isConfirmationOpen} setOpen={setIsConfirmationOpen}/>
    </div>
  )
}

function ConfigurationsDashboard({session}:{session:AuthenticatedUser}){
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ConfigurationsDashboardContent session={session}/>
    </Suspense>
  )
}

export default ConfigurationsDashboard