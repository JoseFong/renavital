import { createCode, getAllCodes } from "@/controllers/codeController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    try{
        const session = await getUserSession([
            "Codes.Read",
            "Quotes.Create",
            "Quotes.Update"
        ])
        if(!session) throw new Error("No está autorizado.")

        const codes = await getAllCodes()
        return NextResponse.json(codes)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}

export async function POST(req:NextRequest){
    try{
        const session = await getUserSession(["Codes.Create"])
        if(!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const code = await createCode(data)

        return NextResponse.json(code)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}