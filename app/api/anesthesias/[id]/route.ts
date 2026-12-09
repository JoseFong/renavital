import { deleteAnesthesia, updateAnesthesia, updateAnesthesiaStatus } from "@/controllers/anesthesiaController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

/**
 * handler para actualizar informacion de un tipo de anestesia
 * @param req datos nuevos del tipo de anestesia
 * @param param1 id de la anestesia a actualizar
 * @returns respuesta del servidor
 */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Anesthesias.Update"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateAnesthesia(idNum, data)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler para cambiar estado de un tipo de anestesia
 * @param param1 id del tipo de anestesia a cambiar su estado 
 * @returns respuesta del servidor
 */
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Anesthesias.Activate"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)
        await updateAnesthesiaStatus(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Anesthesias.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteAnesthesia(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}