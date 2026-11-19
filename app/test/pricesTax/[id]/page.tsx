"use client"

import { ConfigurationCompleteInfo, ItemSelection } from "@/lib/types"
import axios from "axios"
import { useParams } from "next/navigation"
import { Fragment, useEffect, useEffectEvent, useRef, useState } from "react"
import toast from "react-hot-toast"

function page() {
    const params = useParams()
    const id = params.id

    const loaded = useRef(false)

    const [config, setConfig] = useState<ConfigurationCompleteInfo>()

    const [selectedItems, setSelectedItems] = useState<ItemSelection[]>([])

    async function fetchConfig() {
        try {
            const response = await axios.get("/api/quoter/configuration/" + id)
            setConfig(response.data.configuration)
        } catch (e: any) {
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        if (loaded.current) return
        fetchConfig()
        loaded.current = true
    }, [])

    useEffect(() => {
        if (config) {
            let aux: ItemSelection[] = []
            config.configurationCategories.forEach((cc) => {
                cc.category.productCategories.forEach((pc) => {
                    aux.push({
                        productId: pc.productId,
                        categoryId: pc.categoryId,
                        quantity: pc.quantity,
                        productPrice: Number(pc.product.price),
                        productName: pc.product.name,
                        productTaxRate: pc.product.taxRate,
                        productTaxExempt: pc.product.taxExempt
                    })
                })
            })
            setSelectedItems(aux)
        }
    }, [config])

    if (!config) return null



    function getCategoryTotalNoTax(categoryId: number) {
        const found = config?.configurationCategories.find((cc) => cc.categoryId === categoryId)
        const total = found?.category.productCategories.reduce((sum, pc) => {
            return sum + Number(pc.product.price) * pc.quantity
        }, 0)

        return total
    }

    function getCategoryTotalWithTax(categoryId: number) {
        const found = config?.configurationCategories.find((cc) => cc.categoryId === categoryId)
        const total = found?.category.productCategories.reduce((sum, pc) => {
            return sum + (Number(pc.product.price)) * (1 + pc.product.taxRate) * pc.quantity
        }, 0)

        return total
    }

    function getSubtotalTax(taxRate:number){
        let filteredItems:ItemSelection[]
        if(taxRate===-1){
            filteredItems = selectedItems.filter((si)=>si.productTaxExempt===true)
        }else{
            filteredItems = selectedItems.filter((si)=>si.productTaxRate===taxRate && si.productTaxExempt===false)
        }

        const total = filteredItems.reduce((sum,i)=>{
            return sum + i.productPrice*i.quantity
        },0)
        
        return total
    }

    function getTax(taxRate:number){
        let filteredItems:ItemSelection[]
        if(taxRate===-1){
            filteredItems = selectedItems.filter((si)=>si.productTaxExempt===true)
        }else{
            filteredItems = selectedItems.filter((si)=>si.productTaxRate===taxRate)
        }

        const total = filteredItems.reduce((sum,i)=>{
            return sum + i.productPrice*i.quantity
        },0)
        
        return total*taxRate
    }

    function getTotalTax(){
        const tax8 = getTax(0.08)
        const tax16 = getTax(0.16)

        return tax8+tax16
    }

    function getSubtotal(){
        const subtotal = selectedItems.reduce((sum,i)=>{
            return sum + i.productPrice*i.quantity
        },0)

        return subtotal
    }

    function getTotal(){
        return getSubtotal()+getTotalTax()
    }

    return (
        <div className="flex flex-col gap-1 text-xs">
            {config.code}
            <table>
                <thead>
                    <tr>
                        <th className="border p-1">Concepto</th>
                        <th className="border p-1">Producto</th>
                        <th className="border p-1">Precio unitario</th>
                        <th className="border p-1">Impuesto (%)</th>
                        <th className="border p-1">Impuesto ($)</th>
                        <th className="border p-1">Total c/u</th>
                        <th className="border p-1">Cantidad</th>
                        <th className="border p-1">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {config.configurationCategories.sort((a, b) => a.category.name.localeCompare(b.category.name)).map((cc) => (
                        <Fragment key={cc.id}>
                            {cc.category.productCategories.sort((a, b) => a.product.name.localeCompare(b.product.name)).map((pc, index) => (
                                <tr key={pc.id}>
                                    {index === 0 &&
                                        <td className="border p-1" rowSpan={cc.category.productCategories.length}>{cc.category.name}</td>
                                    }

                                    <td className="border p-1">{pc.product.name}</td>
                                    <td className="border p-1">${Number(pc.product.price).toFixed(2)} USD</td>
                                    <td className="border p-1">
                                        {pc.product.taxExempt ? "Exento de impuestos" : pc.product.taxRate * 100+"%"}
                                    </td>
                                    <td className="border p-1">{Number(pc.product.price) * pc.product.taxRate}</td>
                                    <td className="border p-1">
                                        ${(Number(pc.product.price) * (1 + pc.product.taxRate)).toFixed(2)} USD
                                    </td>
                                    <td className="border p-1">{pc.quantity}</td>
                                    <td className="border p-1">
                                        ${(Number(pc.product.price) * (1 + pc.product.taxRate) * pc.quantity).toFixed(2)} USD
                                    </td>
                                </tr>
                            ))}
                            <tr>
                                <td className="border p-1 font-bold" colSpan={2}>Total {cc.category.name}</td>
                                <td className="border p-1">-</td>
                                <td className="border p-1">-</td>
                                <td className="border p-1">-</td>
                                <td className="border p-1">-</td>
                                <td className="border p-1">
                                    ${getCategoryTotalNoTax(cc.categoryId)?.toFixed(2)}
                                </td>
                                <td className="border p-1">
                                    ${getCategoryTotalWithTax(cc.categoryId)?.toFixed(2)}
                                </td>
                            </tr>
                        </Fragment>
                    ))}
                </tbody>
            </table>

            <div className="mt-16 flex ml-16 mb-16 text-lg">
                <table>
                    <thead>
                        <tr>
                            <th className="border p-1">Concepto</th>
                            <th className="border p-1">Valor ($/%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border p-1">Subtotal Exento de Impuestos</td>
                            <td className="border p-1">${getSubtotalTax(-1).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">Subtotal 0%</td>
                            <td className="border p-1">${getSubtotalTax(0).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">Subtotal 8%</td>
                            <td className="border p-1">${getSubtotalTax(0.08).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">Subtotal 16%</td>
                            <td className="border p-1">${getSubtotalTax(0.16).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">IVA 8%</td>
                            <td className="border p-1">${getTax(0.08).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">IVA 16%</td>
                            <td className="border p-1">${getTax(0.16).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">TOTAL IVA</td>
                            <td className="border p-1">${getTotalTax().toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">SUBTOTAL</td>
                            <td className="border p-1">${getSubtotal().toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="border p-1">DESCUENTO</td>
                            <td className="border p-1">$0.00</td>
                        </tr>
                        <tr>
                            <td className="border p-1">TOTAL</td>
                            <td className="border p-1">${getTotal().toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default page