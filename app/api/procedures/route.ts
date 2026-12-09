import { createProcedure, getActiveProcedures, getAllProcedures } from "@/controllers/procedureController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

/**
 * Handler para consultar todos los procedimientos
 * @returns todos los procedimientos
 */
export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession(["Procedures.Read","Quotes.Update","Quotes.Create","Configurations.Create","Configurations.Update"])
            if(!session) throw new Error("No está autorizado.")

            const procedures = await getActiveProcedures()
            return NextResponse.json(procedures)
        } else {
            const session = await getUserSession(["Procedures.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const procedures = await getAllProcedures()
        return NextResponse.json(procedures)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler para crear un nuevo tipo de procedimiento
 * @param req datos del nuevo tipo de procedimiento
 * @returns respuesta del servidor
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Procedures.Create"])
        if (!session) throw new Error("No está autorizado.")
            
        const data = await req.json()
        const procedure = await createProcedure(data)

        return NextResponse.json(procedure)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}