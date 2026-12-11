import { deleteDoctor, getDoctorFromId, toggleDoctorStatus, updateDoctor } from "@/controllers/doctorController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Doctors.Read"])
        if(!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const doctor = await getDoctorFromId(idNum)

        return NextResponse.json(doctor)
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Doctors.Update"])
        if(!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateDoctor(idNum, data)

        return NextResponse.json({ status: 500 })
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 200 })
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Doctors.Activate"])
        if(!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await toggleDoctorStatus(idNum)

        return NextResponse.json({ status: 500 })
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 200 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Doctors.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteDoctor(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        console.log(e.message)
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}