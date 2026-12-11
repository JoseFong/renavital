import { createSpecialty, getActiveSpecialties, getAllSpecialties, getAllSpecialtiesInfo, updateSpecialty } from "@/controllers/specialtiesController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Specialties.Read",
                "Doctors.Create",
                "Doctors.Update",
                "MedicalProcedures.Create",
                "MedicalProcedures.Update",
                "MedicalProcedures.ManageSpecialties"
            ])
            if (!session) throw new Error("No está autorizado.")

            const specialties = await getActiveSpecialties()
            return NextResponse.json(specialties)
        } else {
            const session = await getUserSession(["Specialties.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const specialties = await getAllSpecialtiesInfo()
        return NextResponse.json(specialties)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Specialties.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const specialty = await createSpecialty(data)

        return NextResponse.json(specialty)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}