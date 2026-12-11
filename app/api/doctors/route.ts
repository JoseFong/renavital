import { createDoctor, getActiveDoctors, getAllDoctors } from "@/controllers/doctorController";
import { getUserSession } from "@/middleware/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        const session = await getUserSession(["Doctors.Create"])
        if(!session) throw new Error("No está autorizado.")

        const data = await req.json()

        const doctor = await createDoctor(data)

        return NextResponse.json(doctor)
    }catch(e:any){
        console.log(e.message)
        return NextResponse.json({message:e.message},{status:200})
    }
}

export async function GET(req:NextRequest){
    try{
        const active = req.nextUrl.searchParams.get("active")
        
        if(active==="true"){
            const session = await getUserSession([
                "Doctors.Read",
                "Specialties.ManageDoctors",
                "Codes.ManagePersons",
                "Codes.Create",
                "Codes.Update",
                "Quotes.Create",
                "Quotes.Update"
            ])
            if(!session) throw new Error("No está autorizado.")

            const doctors = await getActiveDoctors()
            return NextResponse.json(doctors)
        }else{
            const session = await getUserSession(["Doctors.Read"])
            if(!session) throw new Error("No está autorizado.")
        }

        const doctors = await getAllDoctors()
        return NextResponse.json(doctors)
    }catch(e:any){
        console.log(e.message)
        return NextResponse.json({message:e.message},{status:200})
    }
}