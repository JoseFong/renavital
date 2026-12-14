"use client"

import { Category, Product, ProductCategory } from "@/app/generated/prisma/client"
import NavBarConfig from "@/components/configurationsCot/NavBarConfig"
import { normalizeText } from "@/lib/normalizeText"
import { AuthenticatedUser, CategoryInfo, ProductCategoryInfo } from "@/lib/types"
import axios from "axios"
import { ArrowLeft, ChevronRight, X } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"

type ProductSelection = {
  product: Product,
  quantity: number
}

function ManageProductsPage({session}:{session:AuthenticatedUser}) {
  const params = useParams()
  const id = params.id

  const loaded = useRef(false)

  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const [category, setCategory] = useState<CategoryInfo>()
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProducts, setSelectedProducts] = useState<ProductSelection[]>([])
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([])

  const [avSearch, setAvSearch] = useState("")
  const [selSearch, setSelSearch] = useState("")

  async function fetchCategory() {
    try {
      setLoading(true)

      const response = await axios.get("/api/categories/" + id)
      setCategory(response.data)

      let aux: ProductSelection[] = []
      let aux2: number[] = []
      response.data.productCategories.forEach((pc: ProductCategoryInfo) => {
        aux.push({ product: pc.product, quantity: pc.quantity })
        aux2.push(pc.productId)
      })
      setSelectedProducts(aux)
      setSelectedProductIds(aux2)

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

      setLoading(false)
    } catch (e: any) {
      setLoading(false)
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (loaded.current) return

    fetchCategory()
    fetchProducts()

    loaded.current = true
  }, [])

  if (!category) return null

  let results = products.filter((p) => !selectedProductIds.includes(p.id))
  if (avSearch.trim() !== "") {
    let s = normalizeText(avSearch)
    results = results.filter((r) => normalizeText(r.name).includes(s))
  }

  let selectedResults = [...selectedProducts]
  if (selSearch.trim() !== "") {
    let s = normalizeText(selSearch)
    selectedResults = selectedResults.filter((r) => normalizeText(r.product.name).includes(s))
  }

  function selectProduct(p: Product) {
    let aux = [...selectedProductIds]
    aux.push(p.id)
    setSelectedProductIds(aux)

    let aux2 = [...selectedProducts]

    aux2.push({ product: p, quantity: 0 })

    setSelectedProducts(aux2)
  }

  function removeProduct(p: ProductSelection) {
    let aux = [...selectedProductIds]
    aux = aux.filter((a) => a !== p.product.id)
    setSelectedProductIds(aux)

    let aux2 = [...selectedProducts]
    aux2 = aux2.filter((a: ProductSelection) => a.product !== p.product)
    setSelectedProducts(aux2)
  }

  function updateProductQuantity(p: ProductSelection, change: number) {
    let aux = [...selectedProducts]

    aux = aux.filter((a) => a !== p)

    let newQuantity = p.quantity + change
    if (newQuantity < 0) newQuantity = 0

    p.quantity = newQuantity

    aux.push(p)

    setSelectedProducts(aux)
  }

  async function fetchUpdate() {
    try {
      setLoading(true)
      toast.loading("Actualizando...")

      let productIds: { id: number, quantity: number }[] = []
      selectedProducts.forEach((sp) => {
        productIds.push({ id: sp.product.id, quantity: sp.quantity })
      })

      const data = {
        productIds: productIds
      }

      await axios.post("/api/categories/" + id + "/products", data)

      setLoading(false)
      toast.dismissAll()
      toast.success("Concepto actualizado exitosamente.")
      router.push("/admin/configuraciones/conceptos")
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  return (
    <>
      <NavBarConfig selected="conceptos" session={session}/>
      <div className="p-5 flex flex-col gap-1 mt-15">
        <div className="flex flex-row gap-2">
          <button disabled={loading} className="opacity-60 hover:opacity-100 cursor-pointer disabled:cursor-not-allowed" onClick={() => router.push("/admin/configuraciones/conceptos")}>
            <ArrowLeft />
          </button>
          <h1 className="font-bold text-xl">Administrar productos del concepto '{category.name}'</h1>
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
                  onClick={() => selectProduct(p)}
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
              {selectedResults.sort((a, b) => a.product.name.localeCompare(b.product.name)).map((p, index) => (
                <div
                  key={p.product.id}
                  className={`${index !== selectedResults.length - 1 && "border-b border-b-zinc-300 pb-2"} ${index !== 0 && "pt-2"} flex flex-row justify-between items-center w-full`}
                >
                  {p.product.name}
                  <div className="flex flex-row gap-1 items-center justify-center">

                    <div className="flex ml-3 flex-row gap-1 border-r border-r-zinc-300 items-center justify-center pr-3">
                      <button onClick={() => updateProductQuantity(p, 1)} disabled={loading} className="border border-zinc-300 p-1 cursor-pointer disabled:cursor-not-allowed">+</button>
                      <p>{p.quantity}</p>
                      <button onClick={() => updateProductQuantity(p, -1)} disabled={loading} className="border border-zinc-300 p-1 cursor-pointer disabled:cursor-not-allowed">-</button>
                    </div>

                    <button onClick={() => removeProduct(p)} disabled={loading} className="hover:bg-red-500/30 rounded-md w-6 h-6 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed">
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

export default ManageProductsPage