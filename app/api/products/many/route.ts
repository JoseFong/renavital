import { tempUpdateManyProducts } from "@/controllers/productsController";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        const data = await req.json()
        const categoryId = data.categoryId

        await tempUpdateManyProducts(categoryId)

        return NextResponse.json({status:200})
    }catch(e:any){
        console.log(e.message)
        return NextResponse.json({message:e.message},{status:500})
    }
}