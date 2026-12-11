import { createExchangeRate } from "@/controllers/exchangeRateController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        const session = await getUserSession([
            "Doctors.Create",
            "Doctors.Update"
        ])
        if(!session) throw new Error("No está autorizado.")

        const data = await req.json()
        await createExchangeRate(data)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}