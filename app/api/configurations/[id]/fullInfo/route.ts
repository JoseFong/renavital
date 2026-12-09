import { getFullInfoFromActiveConfiguration } from "@/controllers/configurationController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Configurations.Read"])
        if (!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const configurationInfo = await getFullInfoFromActiveConfiguration(idNum)

        return NextResponse.json(configurationInfo)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}