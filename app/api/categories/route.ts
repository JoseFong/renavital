import { createCategory, getActiveCategories, getAllCategories } from "@/controllers/categoriesController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

/**
 * Handler GET categorias
 * @returns arreglo de todas las categorias
 */
export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Categories.Read",
                "Configurations.Create",
                "Configurations.Update",
                "Configurations.ManageCategories"
            ])
            if (!session) throw new Error("No está autorizado.")

            const categories = await getActiveCategories()
            return NextResponse.json(categories)
        } else {
            const session = await getUserSession(["Categories.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const categories = await getAllCategories()
        return NextResponse.json(categories)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler POST para creación de categorías
 * @param req peticion API con datos de la categoria a registrar (nombre)
 * @returns respuesta del servidor (fallo/exito)
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Categories.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const category = await createCategory(data)

        return NextResponse.json(category)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}