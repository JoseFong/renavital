import { getUsersFromUserRole } from "@/controllers/userController";
import { assignUsersToUserRole, unassignUsersFromUserRole } from "@/controllers/userRoleController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const idNum = Number(id)

        const users = await getUsersFromUserRole(idNum)

        return NextResponse.json(users)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await assignUsersToUserRole(idNum,data.userIds)

        return NextResponse.json({status:200})
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const idNum = Number(id)

        const data = await req.json()

        await unassignUsersFromUserRole(idNum,data.userId)

        return NextResponse.json({status:200})
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}