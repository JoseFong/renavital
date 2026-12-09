import { deleteConfiguration, getConfiguationFromId } from "@/controllers/configurationController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Configurations.Read"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const configuration = await getConfiguationFromId(idNum)

        return NextResponse.json(configuration)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Configurations.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteConfiguration(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}