import { deleteExchangeRate, updateExchangeRate } from "@/controllers/exchangeRateController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession([
            "Doctors.Create",
            "Doctors.Update"
        ])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateExchangeRate(idNum, data)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession([
            "Doctors.Create",
            "Doctors.Update"
        ])
        if(!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteExchangeRate(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}