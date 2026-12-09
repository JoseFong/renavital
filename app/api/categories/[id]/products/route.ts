import { assignProductsToCategory } from "@/controllers/categoriesController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["Categories.ManageProducts"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()
        const productIds = data.productIds

        await assignProductsToCategory(idNum,productIds)

        return NextResponse.json({status:200})
    }catch(e:any){
        console.log(e.message)
        return NextResponse.json({message:e.message},{status:500})
    }
}