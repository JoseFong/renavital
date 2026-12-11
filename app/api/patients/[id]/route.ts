import { deletePatient, getPatientById, togglePatientCanQuote, updatePatient } from "@/controllers/patientController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Patients.Read"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const patient = await getPatientById(idNum)
        return NextResponse.json(patient)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Patients.Update"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updatePatient(idNum, data)
        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Patients.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deletePatient(idNum)
        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Patients.Update"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await togglePatientCanQuote(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}