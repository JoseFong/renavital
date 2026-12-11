import { createMedicalProcedure, getActiveMedicalProcedures, getAllMedicalProcedures } from "@/controllers/medicalProcedureController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try{    
        const active = req.nextUrl.searchParams.get("active")
        
        if(active==="true"){
            const session = await getUserSession([
                "MedicalProcedures.Read",
                "Configurations.Create",
                "Configurations.Update",
                "Configurations.ManageMedicalProcedures",
                "Specialties.Create",
                "Specialties.Update",
                "Specialties.ManageMedicalProcedures"
            ])
            if(!session) throw new Error("No está autorizado.")

            const medicalProcedures = await getActiveMedicalProcedures()
            return NextResponse.json(medicalProcedures)
        }else{
            const session = await getUserSession(["MedicalProcedures.Read"])
            if(!session) throw new Error("No está autorizado.")
        }

        const medicalProcedures = await getAllMedicalProcedures()
        return NextResponse.json(medicalProcedures)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{    
        const session = await getUserSession(["MedicalProcedures.Create"])
        if(!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const medicalProcedure = await createMedicalProcedure(data)

        return NextResponse.json(medicalProcedure)
    }catch(e:any){
        console.log(e.message)
        return NextResponse.json({message:e.message},{status:500})
    }
}