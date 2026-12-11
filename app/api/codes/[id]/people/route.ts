import { assignCodeToPerson } from "@/controllers/codeController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Codes.ManagePersons"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()
        const doctorIds = data.doctorIds
        const patientIds = data.patientIds

        await assignCodeToPerson(idNum,doctorIds,patientIds)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}