import { deleteProcedure, updateProcedure, updateProcedureStatus } from "@/controllers/procedureController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

/**
 * Handler para cambiar estado de un tipo de procedimiento
 * @param param1 id del tipo de procedimiento a cambiar estado 
 * @returns respuesta del servidor
 */
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Procedures.Activate"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await updateProcedureStatus(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

/**
 * Handler para actualizar informacion de un tipo de procedimiento
 * @param req datos nuevos del procedimiento
 * @param param1 id del procedimiento a actualizar
 * @returns respuesta del servidor
 */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Procedures.Update"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateProcedure(idNum, data)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Procedures.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteProcedure(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}