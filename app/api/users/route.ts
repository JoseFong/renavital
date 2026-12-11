import { createUser, getActiveUsers, getAllUsers } from "@/controllers/userController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
    try {
        const active = req.nextUrl.searchParams.get("active")

        if (active === "true") {
            const session = await getUserSession([
                "Users.Read",
                "UserRoles.ManageUsers"
            ])
            if (!session) throw new Error("No está autorizado.")

            const users = await getActiveUsers()
            return NextResponse.json(users)
        } else {
            const session = await getUserSession(["Users.Read"])
            if (!session) throw new Error("No está autorizado.")
        }

        const users = await getAllUsers()
        return NextResponse.json(users)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getUserSession(["Users.Create"])
        if (!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const user = await createUser(data)

        return NextResponse.json(user)
    } catch (e: any) {
        return NextResponse.json({ message: e.message }, { status: 500 })
    }
}