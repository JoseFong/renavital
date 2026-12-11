import { resetCode } from "@/controllers/patientController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Patient.Update"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        await resetCode(idNum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}