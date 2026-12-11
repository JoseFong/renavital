import { getActiveAnesthesias } from "@/controllers/anesthesiaController";
import { getAllConfigurations } from "@/controllers/configurationController";
import { getActiveProcedures } from "@/controllers/procedureController";
import { getActiveStays } from "@/controllers/stayController";
import { getUserSession } from "@/middleware/session";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getUserSession([
            "Doctors.Create",
            "Doctors.Update"
        ])
        if (!session) throw new Error("No está autorizado.")

        const configurations = await getAllConfigurations()
        const procedures = await getActiveProcedures()
        const anesthesias = await getActiveAnesthesias()
        const stays = await getActiveStays()

        return NextResponse.json({ configurations, procedures, anesthesias, stays })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}