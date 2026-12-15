"use client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import UpdateProductStatus from "@/components/catalogue/Products/UpdateProductStatus"
import UndoCreate from "@/components/public/UndoCreate"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, ProductCategoryInfo, ProductInfo } from "@/lib/types"
import axios from "axios"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function ProductsMainPageContent({ session }: { session: AuthenticatedUser }) {
  const hasFetched = useRef(false)

  const permissions = session.role.permissions

  const router = useRouter()

  const [loading, setLoading] = useState(false)

  const searchParams = useSearchParams()
  const success = searchParams.get("success")
  const created = searchParams.get("created")

  const [products, setProducts] = useState<ProductInfo[]>([])

  const [selectedProduct, setSelectedProduct] = useState<ProductInfo | null>(null)
  const [isUpdateProductStatusOpen, setIsUpdateProductStatusOpen] = useState(false)
  const [isDeleteManyOpen, setIsDeleteManyOpen] = useState(false)

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

  const [sortBy, setSortBy] = useState("")

  const [search, setSearch] = useState("")

  const [selectedIds, setSelectedIds] = useState<number[]>([])

  function toggleSelection(id: number) {
    let aux = [...selectedIds]

    if (aux.includes(id)) {
      aux = aux.filter((a: number) => a !== id)
    } else {
      aux.push(id)
    }

    setSelectedIds(aux)
  }

  function selectAll() {
    if (selectedIds.length !== results.length) {
      const aux = results.map((r: ProductInfo) => {
        return r.id
      })
      setSelectedIds(aux)
    } else {
      setSelectedIds([])
    }
  }

  async function fetchProducts() {
    try {
      const response = await axios.get("/api/products")
      setProducts(response.data)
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

    fetchProducts()
    if (success === "true" && created) {
      setIsConfirmationOpen(true)
    }

    hasFetched.current = true
  }, [])

  function goToNew() {
    router.push("/admin/catalogo/productos/nuevo")
  }

  let results = [...products]
  if (search.trim() !== "") {
    let s = normalizeText(search)
    results = results.filter((p) => {
      if (
        normalizeText(p.name).includes(search) ||
        p.productCategories.some((pc) => normalizeText(pc.category.name).includes(s))
      ) {
        return p
      }
    })
  }

  if (sortBy !== "") {
    if (sortBy.includes("name")) {
      if (sortBy.includes("Up")) {
        results = results.sort((a, b) => b.name.localeCompare(a.name))
      } else {
        results = results.sort((a, b) => a.name.localeCompare(b.name))
      }
    }

    if (sortBy.includes("classification")) {
      if (sortBy.includes("Up")) {
        results = results.sort((a, b) => (b.productClassification?.name ?? "").localeCompare((a.productClassification?.name ?? "")))
      } else {
        results = results.sort((a, b) => (a.productClassification?.name ?? "").localeCompare((b.productClassification?.name ?? "")))
      }
    }

    if (sortBy.includes("price")) {
      if (sortBy.includes("Up")) {
        results = results.sort((a, b) => Number(b.price) - Number(a.price))
      } else {
        results = results.sort((a, b) => Number(a.price) - Number(b.price))
      }
    }

    if (sortBy.includes("tax")) {
      if (sortBy.includes("Up")) {
        results = results.sort((a, b) => a.taxRate - b.taxRate)
      } else {
        results = results.sort((b, a) => a.taxRate - b.taxRate)
      }
    }
  }

  //Cambia el estado de sortBy
  function sort(param: string) {
    if (param === "name") {
      if (sortBy === "nameDown") {
        setSortBy("nameUp")
      } else if (sortBy === "nameUp") {
        setSortBy("")
      } else {
        setSortBy("nameDown")
      }
    }

    if (param === "classification") {
      if (sortBy === "classificationDown") {
        setSortBy("classificationUp")
      } else if (sortBy === "classificationUp") {
        setSortBy("")
      } else {
        setSortBy("classificationDown")
      }
    }

    if (param === "price") {
      if (sortBy === "priceDown") {
        setSortBy("priceUp")
      } else if (sortBy === "priceUp") {
        setSortBy("")
      } else {
        setSortBy("priceDown")
      }
    }

    if (param === "tax") {
      if (sortBy === "taxDown") {
        setSortBy("taxUp")
      } else if (sortBy === "taxUp") {
        setSortBy("")
      } else {
        setSortBy("taxDown")
      }
    }
  }

  async function fetchDeleteProduct() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/products/" + created)

      toast.dismissAll()
      toast.success("Producto eliminado exitosamente...")
      fetchProducts()
      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  return (
    <div>
      <NavBarCatalogue selected="productos" session={session} />
      <div className="p-5 flex flex-col gap-1 mt-15">
        <h1 className="font-bold">Productos</h1>
        <button disabled={loading || !permissions.includes("Products.Create")} onClick={goToNew} className="disabled:cursor-not-allowed underline cursor-pointer">Registrar nuevo</button>
        <input placeholder="Búsqueda" value={search} onChange={(e) => setSearch(e.target.value.toUpperCase())} />
        <p>{results.length} resultados</p>
        <table>
          <thead>
            <tr>
              <th className="border-2 p-1">
                <input type="checkbox" checked={selectedIds.length === results.length} onChange={selectAll} />
              </th>
              <th className="border-2 p-1">Id</th>
              <th className="border-2 p-1">
                <button onClick={() => sort("name")} className="hover:underline cursor-pointer flex flex-row justify-center">
                  Nombre
                  {sortBy === "nameDown" && <ChevronDown />}
                  {sortBy === "nameUp" && <ChevronUp />}
                </button>
              </th>
              <th className="border-2 p-1">
                <button onClick={() => sort("classification")} className="hover:underline cursor-pointer flex flex-row justify-center">
                  Clasificación
                  {sortBy === "classificationDown" && <ChevronDown />}
                  {sortBy === "classificationUp" && <ChevronUp />}
                </button>
              </th>
              <th className="border-2 p-1">Equipo</th>
              <th className="border-2 p-1">Producto/Servicio</th>
              <th className="border-2 p-1">
                <button onClick={() => sort("price")} className="hover:underline cursor-pointer flex flex-row justify-center">
                  Precio Unitario
                  {sortBy === "priceDown" && <ChevronDown />}
                  {sortBy === "priceUp" && <ChevronUp />}
                </button>
              </th>
              <th className="border-2 p-1">
                <button onClick={() => sort("tax")} className="hover:underline cursor-pointer flex flex-row justify-center">
                  Impuesto
                  {sortBy === "taxDown" && <ChevronDown />}
                  {sortBy === "taxUp" && <ChevronUp />}
                </button>
              </th>
              <th className="border-2 p-1">Conceptos</th>
              <th className="border-2 p-1">Acciones</th>
              <th className="border-2 p-1">Estado</th>
            </tr>
          </thead>
          <tbody>
            {results.map((p: ProductInfo) => (
              <tr key={p.id}>
                <td className="border-2 p-1">
                  <input type="checkbox" checked={selectedIds.includes(p.id)} onChange={() => toggleSelection(p.id)} />
                </td>
                <td className="border-2 p-1">{p.id}</td>
                <td className="border-2 p-1">{p.name}</td>
                <td className="border-2 p-1">
                  {p.productClassification ? p.productClassification.name : "SIN CLASIFICACIÓN"}
                </td>
                <td className="border-2 p-1">{p.equipment ? "Si" : "No"}</td>
                <td className="border-2 p-1">{p.service ? "Servicio" : "Producto"}</td>
                <td className="border-2 p-1">${Number(p.price).toFixed(2)} USD</td>
                <td className="border-2 p-1">
                  {p.taxRate === -1 ? "Excento de impuestos" : p.taxRate * 100 + "%"}
                </td>
                <td className="border-2 p-1">
                  {p.productCategories.sort((a, b) => a.category.name.localeCompare(b.category.name)).map((pc: ProductCategoryInfo) => (
                    <p key={pc.id}>{pc.category.name}</p>
                  ))}
                </td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Products.Update")} className="disabled:cursor-not-allowed underline cursor-pointer" onClick={() => router.push("/admin/catalogo/productos/editar/" + p.id)}>Editar</button>
                </td>
                <td className="border-2 p-1">
                  <button disabled={loading || !permissions.includes("Products.Activate")} onClick={() => { setSelectedProduct(p); setIsUpdateProductStatusOpen(true) }} className="disabled:cursor-not-allowed underline cursor-pointer">
                    {p.active ? "Activo" : "No activo"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <UndoCreate title={"Producto creado exitosamente."} action={fetchDeleteProduct} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
      {selectedProduct &&
        <>
          <UpdateProductStatus open={isUpdateProductStatusOpen} setOpen={setIsUpdateProductStatusOpen} product={selectedProduct} refresh={fetchProducts} />
        </>
      }
    </div>
  )
}

function ProductsMainPage({ session }: { session: AuthenticatedUser }) {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ProductsMainPageContent session={session} />
    </Suspense>
  )
}

export default ProductsMainPage