import { deleteMedicalProcedure, getMedicalProcedureById, updateMedicalProcedure, updateMedicalProcedureStatus } from "@/controllers/medicalProcedureController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{    
        const session = await getUserSession(["MedicalProcedures.Read"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const medicalProcedure = await getMedicalProcedureById(idNum)

        return NextResponse.json(medicalProcedure)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{    
        const session = await getUserSession(["MedicalProcedures.Update"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateMedicalProcedure(idNum,data)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function PUT(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{    
        const session = await getUserSession(["MedicalProcedures.Activate"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        await updateMedicalProcedureStatus(idNum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{    
        const session = await getUserSession(["MedicalProcedures.Create"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        await deleteMedicalProcedure(idNum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}