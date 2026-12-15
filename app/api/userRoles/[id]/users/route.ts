import { getUsersFromUserRole } from "@/controllers/userController";
import { assignUsersToUserRole, unassignUserFromUserRole } from "@/controllers/userRoleController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["UserRoles.Delete"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const users = await getUsersFromUserRole(idNum)

        return NextResponse.json(users)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["UserRoles.ManageUsers"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()

        await assignUsersToUserRole(data.userIds,idNum) 

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
    try{
        const session = await getUserSession(["UserRoles.ManageUsers"])
        if(!session) throw new Error("No está autorizado.")

        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()
        const userId = data.userId

        await unassignUserFromUserRole(data.userId,idNum) 

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}