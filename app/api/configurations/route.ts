import { createConfiguration, getAllConfigurations } from "@/controllers/configurationController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET() {
    try {
        const session = await getUserSession(["Configurations.Read"])
        if (!session) throw new Error("No está autorizado.")

        const configurations = await getAllConfigurations()
        return NextResponse.json(configurations)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Configurations.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        console.log(data)

        const configuration = await createConfiguration(data)

        return NextResponse.json(configuration)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}