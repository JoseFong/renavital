import { changeCodeStatus, deleteCode, getCodeFromId, updateCode } from "@/controllers/codeController"
import { getUserSession } from "@/middleware/session"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Codes.Read"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const code = await getCodeFromId(idNum)

        return NextResponse.json(code)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}

export async function PUT(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Codes.Update"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        await changeCodeStatus(idNum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}

export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Codes.Update"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateCode(idNum,data)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}

export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Codes.Create"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        await deleteCode(idNum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    } 
}