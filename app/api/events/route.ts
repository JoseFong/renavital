import { createEvent, getAllEvents, getEventsFromDateRange } from "@/controllers/eventController";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try{
        const searchParams = req.nextUrl.searchParams
        const start = searchParams.get("start")
        const end = searchParams.get("end")

        let events
        if(start && end){
            events = await getEventsFromDateRange(start,end)
        }else{
            events = await getAllEvents()
        }


        return NextResponse.json(events)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{
        const data = await req.json()

        await createEvent(data)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}