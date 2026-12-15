import { createTicket } from "@/controllers/ticketController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        const session = await getUserSession(["General"])
        if(!session) throw new Error("No está autorizado.")

        const userId = session.id
        const username = session.username

        const data = await req.json()

        const created = await createTicket(data,userId,username)

        return NextResponse.json(created)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:600})
    }
}