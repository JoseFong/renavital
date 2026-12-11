import { createPatient, getAllPatients } from "@/controllers/patientController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET() {
    try {
        const session = await getUserSession([
            "Patients.Read",
            "Quotes.Create",
            "Quotes.Update"
        ])
        if(!session) throw new Error("No está autorizado.")

        const patients = await getAllPatients()
        return NextResponse.json(patients)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Patients.Create"])
        if(!session) throw new Error("No está autorizado.")

        const data = await req.json()
        const createdPatient = await createPatient(data)
        return NextResponse.json(createdPatient)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}