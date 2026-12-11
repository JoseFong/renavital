import { deleteSpecialty, getSpecialtyById, toggleSpecialtyStatus, updateSpecialty } from "@/controllers/specialtiesController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Specialties.Read"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const specialty = await getSpecialtyById(idNum)

        return NextResponse.json(specialty)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Specialties.Update"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateSpecialty(idNum, data)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Specialties.Activate"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await toggleSpecialtyStatus(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getUserSession(["Specialties.Create"])
        if (!session) throw new Error("No está autorizado.")

        const { id } = await params
        const idNum = Number(id)

        await deleteSpecialty(idNum)

        return NextResponse.json({ status: 200 })
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}