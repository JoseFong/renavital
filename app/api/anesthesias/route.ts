import { createAnesthesia, getActiveAnesthesias, getAllAnesthesias } from "@/controllers/anesthesiaController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

/**
 * handler para consultar tipos de anestesias
 * @returns todos los tipos de anestesia
 */
export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Anesthesias.Read",
                "Configurations.Create",
                "Configurations.Update",
                "Quotes.Create",
                "Quotes.Update"
            ])
            if(!session) throw new Error("No está autorizado.")

            const anesthesias = await getActiveAnesthesias()
            return NextResponse.json(anesthesias)
        } else {
            const session = await getUserSession(["Anesthesias.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const anesthesias = await getAllAnesthesias()
        return NextResponse.json(anesthesias)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler para crear un tipo de anestesia
 * @param req datos del nuevo tipo de anestesia
 * @returns respuesta del servidor
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Anesthesias.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()
        const anesthesia = await createAnesthesia(data)

        return NextResponse.json(anesthesia)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}