import { createProduct, deleteManyProducts, getActiveProducts, getAllProducts, getInactiveProducts } from "@/controllers/productsController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

/**
 * Handler GET productos
 * @returns arreglo de todas los productos
 */
export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Products.Read",
                "Categories.ManageProducts",
                "Classifications.ManageProducts"
            ])
            if (!session) throw new Error("No está autorizado.")

            const products = await getActiveProducts()
            return NextResponse.json(products)
        } else {
            const session = await getUserSession(["Products.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const products = await getAllProducts()
        return NextResponse.json(products)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * handler para crear un producto nuevo
 * @param req datos del producto nuevo
 * @returns respuesta del servidor
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Products.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const product = await createProduct(data)
        return NextResponse.json(product)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

