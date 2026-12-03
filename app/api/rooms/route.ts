import { createRoom, getActiveRooms, getAllRooms } from "@/controllers/roomController";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try{
        const searchParams = req.nextUrl.searchParams
        const active = searchParams.get("active")

        let rooms
        if(active && active==="true"){
            rooms = await getActiveRooms()
        }else{
            rooms = await getAllRooms()
        }

        return NextResponse.json(rooms)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{
        const data = await req.json()

        const room = await createRoom(data)

        return NextResponse.json(room)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}