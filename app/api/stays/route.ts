import { createStay, getActiveStays, getAllStays } from "@/controllers/stayController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

/**
 * Handler para consultar todos los tipos de estancias
 * @returns todos los tipos de estancias
 */
export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Stays.Read",
                "Configurations.Create",
                "Configurations.Update",
                "Quotes.Create",
                "Quotes.Update"
            ])
            if(!session) throw new Error("No está autorizado.")

            const stays = await getActiveStays()
            return NextResponse.json(stays)
        } else {
            const session = await getUserSession(["Stays.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const stays = await getAllStays()
        return NextResponse.json(stays)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler para crear un nuevo tipo de estancia
 * @param req informacion del nuevo tipo de estancia
 * @returns respuesta del servidor
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Stays.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const stay = await createStay(data)

        console.log(stay)

        return NextResponse.json(stay)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}