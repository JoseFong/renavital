"use client"

import { Category, Product, ProductCategory, ProductClassification } from "@/app/generated/prisma/client"
import NavBarCatalogue from "@/components/catalogue/NavBarCatalogue"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, CategoryInfo, ProductCategoryInfo, ProductInfo } from "@/lib/types"
import axios from "axios"
import { ArrowLeft, ChevronRight, X } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

function ClassificationsManageProducts({session}:{session:AuthenticatedUser}) {
  const params = useParams()
  const id = params.id

  const loaded = useRef(false)

  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const [classification, setClassification] = useState<ProductClassification>()
  const [products, setProducts] = useState<ProductInfo[]>([])
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])

  const [avSearch, setAvSearch] = useState("")
  const [selSearch, setSelSearch] = useState("")

  async function fetchClassification() {
    try {
      setLoading(true)

      const response = await axios.get("/api/productClassifications/" + id)
      setClassification(response.data)

      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  async function fetchProducts() {
    try {
      setLoading(true)

      const response = await axios.get("/api/products?active=true")
      setProducts(response.data)

      let aux = response.data.filter((p: ProductInfo) => p.productClassificationId === Number(id)).map((p: ProductInfo) => p.id)
      setSelectedProducts(aux)

      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (loaded.current) return

    fetchClassification()
    fetchProducts()

    loaded.current = true
  }, [])

  if (!classification) return null

  let results = products.filter((p) => !selectedProducts.includes(p.id))
  if (avSearch.trim() !== "") {
    let s = normalizeText(avSearch)
    results = results.filter((r) => normalizeText(r.name).includes(s))
  }

  let selectedResults = products.filter((p) => selectedProducts.includes(p.id))
  if (selSearch.trim() !== "") {
    let s = normalizeText(selSearch)
    selectedResults = selectedResults.filter((r) => normalizeText(r.name).includes(s))
  }

  function toggleProduct(id: number) {
    let aux = [...selectedProducts]
    if (selectedProducts.includes(id)) {
      aux = aux.filter((a) => a !== id)
    } else {
      aux.push(id)
    }
    setSelectedProducts(aux)
  }

  async function fetchUpdate() {
    try {
      setLoading(true)
      toast.loading("Actualizando...")

      const data = {
        productIds: selectedProducts
      }

      await axios.post("/api/productClassifications/" + id + "/products", data)

      setLoading(false)
      toast.dismissAll()
      toast.success("Productos asignados exitosamente.")
      router.push("/admin/catalogo/clasificaciones")
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  return (
    <>
      <NavBarCatalogue selected="clasificaciones" session={session}/>
      <div className="p-5 flex flex-col gap-1 mt-15">
        <div className="flex flex-row gap-2">
          <button disabled={loading} className="opacity-60 hover:opacity-100 cursor-pointer disabled:cursor-not-allowed" onClick={() => router.push("/admin/catalogo/clasificaciones")}>
            <ArrowLeft />
          </button>
          <h1 className="font-bold text-xl">Administrar productos de la clasificación '{classification.name}'</h1>
        </div>

        <button onClick={fetchUpdate} className="hover:underline cursor-pointer disabled:cursor-not-allowed" disabled={loading}>Guardar cambios</button>

        <div className="flex flex-row gap-5">

          <div className="flex flex-col gap-1 w-1/2">
            <h1 className="font-bold">Productos disponibles</h1>
            <input className="border p-1 rounded-md" placeholder="Buscar..." value={avSearch} onChange={(e) => setAvSearch(e.target.value)} />
            <p className="text-sm">{results.length} resultado(s)</p>

            <div className="border p-2 border-zinc-300 rounded-md">
              {results.sort((a, b) => a.name.localeCompare(b.name)).map((p, index) => (
                <button
                  onClick={() => toggleProduct(p.id)}
                  key={p.id}
                  disabled={loading}
                  className={`${index !== results.length - 1 && "border-b border-b-zinc-300 pb-2"} ${index !== 0 && "pt-2"} cursor-pointer flex flex-row justify-between items-center w-full group disabled:cursor-not-allowed`}
                >
                  {p.name}
                  <ChevronRight className="group-hover:opacity-100 opacity-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1 w-1/2">
            <h1 className="font-bold">Productos seleccionados</h1>
            <input className="border p-1 rounded-md" placeholder="Buscar..." value={selSearch} onChange={(e) => setSelSearch(e.target.value)} />
            <p className="text-sm">{selectedResults.length} resultado(s)</p>

            <div className="border p-2 border-zinc-300 rounded-md grow">
              {selectedResults.sort((a, b) => a.name.localeCompare(b.name)).map((p, index) => (
                <div
                  key={p.id}
                  className={`${index !== selectedResults.length - 1 && "border-b border-b-zinc-300 pb-2"} ${index !== 0 && "pt-2"} flex flex-row justify-between items-center w-full`}
                >
                  {p.name}
                  <div className="flex flex-row gap-1 items-center justify-center">

                    <button onClick={() => toggleProduct(p.id)} disabled={loading} className="hover:bg-red-500/30 rounded-md w-6 h-6 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed">
                      <X color="red" className="w-5/6" />
                    </button>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>

  )
}

export default ClassificationsManageProducts