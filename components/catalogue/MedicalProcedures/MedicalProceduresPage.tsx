"use client"
import UpdateMedicalProcedure from "@/components/catalogue/MedicalProcedures/UpdateMedicalProcedure"
import UpdateStatus from "@/components/catalogue/MedicalProcedures/UpdateStatus"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import UndoCreate from "@/components/public/UndoCreate"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, MedicalProcedureInfo } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function MedicalProceduresPageContent({session}:{session:AuthenticatedUser}) {
  const router = useRouter()

  const permissions = session.role.permissions

  const loaded = useRef(false)

  const [loading,setLoading] = useState(false)

  const searchParams = useSearchParams()
  const success = searchParams.get("success")
  const created = searchParams.get("created")

  const [medicalProcedures, setMedicalProcedures] = useState<MedicalProcedureInfo[]>([])

  const [selectedMedicalProcedure, setSelectedMedicalProcedure] = useState<any>()
  const [isUpdateOpen, setIsUpdateOpen] = useState(false)
  const [isStatusOpen, setIsStatusOpen] = useState(false)

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

  const [search, setSearch] = useState("")

  async function fetchMedicalProcedures() {
    try {
      const response = await axios.get("/api/medicalProcedures")
      setMedicalProcedures(response.data)
    } catch (e: any) {
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  async function fetchDeleteMedicalProcedure() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/medicalProcedures/"+created)

      setLoading(false)
      toast.dismissAll()
      toast.success("Procedimiento médico eliminado exitosamente.")
      fetchMedicalProcedures()
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }


  useEffect(() => {
    if (loaded.current) return

    fetchMedicalProcedures()
    if (success === "true" && created) {
      setIsConfirmationOpen(true)
    }

    loaded.current = true
  }, [])

  let results = [...medicalProcedures]
  if (search.trim() !== "") {
    let s = normalizeText(search)
    results = results.filter((r) => {
      if (normalizeText(r.code).includes(s) || normalizeText(r.name).includes(s)) return r
    })
  }

  return (
    <>
      <NavBarCatalogue selected="procedimientos" session={session}/>
      <div className="flex flex-col gap-1 p-5 mt-15">
        <h1 className="font-bold text-lg">Procedimientos Médicos Específicos</h1>
        <button disabled={loading || !permissions.includes("MedicalProcedures.Create")} onClick={() => router.push("/admin/catalogo/procedimientos/nuevo")} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar procedimiento</button>
        <input className="border" placeholder="Buscar procedimientos" value={search} onChange={(e) => setSearch(e.target.value)} />
        <table>
          <thead>
            <tr>
              <th className="border p-1">Código</th>
              <th className="border p-1">Nombre</th>
              <th className="border p-1">Estado</th>
              <th className="border p-1">Configuraciones</th>
              <th className="border p-1">Especialidades</th>
              <th className="border p-1">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {results.sort((a, b) => a.code.localeCompare(b.code)).map((mp) => (
              <tr key={mp.id}>
                <td className="border p-1">{mp.code}</td>
                <td className="border p-1">{mp.name}</td>
                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("MedicalProcedures.Activate")} onClick={() => { setSelectedMedicalProcedure(mp); setIsStatusOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">
                    {mp.active ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("MedicalProcedures.ManageConfigurations")} onClick={() => router.push("/admin/catalogo/procedimientos/" + mp.id + "/configuraciones")} className="disabled:cursor-not-allowed underline cursor-pointer">Gestionar ({mp.medicalProcedureConfigurations.length})</button>
                </td>
                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("MedicalProcedures.ManageSpecialties")} onClick={() => router.push("/admin/catalogo/procedimientos/" + mp.id + "/especialidades")} className="disabled:cursor-not-allowed underline cursor-pointer">Gestionar ({mp.medicalProcedureSpecialties.length})</button>
                </td>
                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("MedicalProcedures.Update")} onClick={() => { setSelectedMedicalProcedure(mp); setIsUpdateOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <UndoCreate title={"Procedimiento médico creado exitosamente."} action={fetchDeleteMedicalProcedure} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
      {selectedMedicalProcedure &&
        <>
          <UpdateStatus open={isStatusOpen} setOpen={setIsStatusOpen} reload={fetchMedicalProcedures} medicalProcedure={selectedMedicalProcedure} />
          <UpdateMedicalProcedure open={isUpdateOpen} setOpen={setIsUpdateOpen} reload={fetchMedicalProcedures} medicalProcedure={selectedMedicalProcedure} />
        </>
      }
    </>
  )
}

function MedicalProceduresPage({session}:{session:AuthenticatedUser}){
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <MedicalProceduresPageContent session={session}/>
    </Suspense>
  )
}

export default MedicalProceduresPage