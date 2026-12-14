"use client"
import { Category } from "@/app/generated/prisma/client"
import CreateCategoryModal from "@/components/catalogue/Category/CreateCategoryModal"
import UpdateCategoryModal from "@/components/catalogue/Category/UpdateCategoryModal"
import UpdateStatusCategory from "@/components/catalogue/Category/UpdateStatusCategory"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import UndoCreate from "@/components/public/UndoCreate"
import { AuthenticatedUser } from "@/lib/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { use, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function AllCategoriesPage({session}:{session:AuthenticatedUser}) {
  const hasFetched = useRef(false)

  const permissions = session.role.permissions

  const router = useRouter()

  const [loading,setLoading] = useState(false)

  const [categories, setCategories] = useState<Category[]>([])

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false)
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)

  const [isConfirmationOpen,setIsConfirmationOpen] = useState(false)
  const [created,setCreated] = useState()

  async function fetchCategories() {
    try {
      const response = await axios.get("/api/categories")
      setCategories(response.data)
    } catch (e: any) {
      if (e.response && e.response.data && e.response.data.message) {
        toast.error(e.response.data.message)
      } else {
        toast.error(e.message)
      }
    }
  }

  useEffect(() => {
    if (hasFetched.current) return

    fetchCategories()
    hasFetched.current = true
  }, [])

  async function fetchDeleteCategory() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/categories/"+created)
      
      setLoading(false)
      fetchCategories()
      toast.dismissAll()
      toast.success("Concepto eliminado exitosamente.")
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  return (
    <div>
      <NavBarConfig selected="conceptos" session={session}/>
      <div className="p-5 mt-15">
        <p className="font-bold">Conceptos de productos</p>
        {categories.length} resultados
        <button disabled={loading || !permissions.includes("Categories.Create")} className="disabled:cursor-not-allowed underline cursor-pointer" onClick={() => setIsCreateModalOpen(true)}>Registrar</button>
        <table>
          <thead>
            <tr>
              <th className="border-2 p-1">Id</th>
              <th className="border-2 p-1">Nombre</th>
              <th className="border-2 p-1">Acciones</th>
              <th className="border-2 p-1">Estado</th>
              <th className="border-2 p-1">Productos</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c: Category) => (
              <tr key={c.id}>
                <td className="border-2 p-1">{c.id}</td>
                <td className="border-2 p-1">{c.name}</td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Categories.Update")} onClick={() => { setSelectedCategory(c); setIsUpdateModalOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">Editar</button>
                </td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Categories.Activate")} onClick={() => { setSelectedCategory(c); setIsUpdateStatusOpen(true) }} className={`${c.active ? "bg-green-600 hover:bg-green-700" : "bg-red-500 hover:bg-red-600"} disabled:cursor-not-allowed transition-all cursor-pointer text-white text-center p-1 rounded-sm`}>{c.active ? "Activo" : "Inactivo"}</button>
                </td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Categories.ManageProducts")} onClick={() => { router.push("/admin/configuraciones/conceptos/" + c.id + "/productos") }} className="disabled:cursor-not-allowed underline cursor-pointer">Gestionar productos</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CreateCategoryModal open={isCreateModalOpen} setOpen={setIsCreateModalOpen} reload={fetchCategories} setIsConfirmationOpen={setIsConfirmationOpen} setCreated={setCreated} />
      <UndoCreate title={"Concepto creado exitosamente."} action={fetchDeleteCategory} open={isConfirmationOpen} setOpen={setIsConfirmationOpen}/>
      {selectedCategory &&
        <>
          <UpdateStatusCategory open={isUpdateStatusOpen} setOpen={setIsUpdateStatusOpen} category={selectedCategory} reload={fetchCategories} />
          <UpdateCategoryModal open={isUpdateModalOpen} setOpen={setIsUpdateModalOpen} reload={fetchCategories} category={selectedCategory} />
        </>
      }
    </div>
  )
}

export default AllCategoriesPage