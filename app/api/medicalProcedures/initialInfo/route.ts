import { getActiveAnesthesias, getAllAnesthesias } from "@/controllers/anesthesiaController";
import { getAllConfigurations } from "@/controllers/configurationController";
import { getActiveProcedures } from "@/controllers/procedureController";
import { getActiveSpecialties } from "@/controllers/specialtiesController";
import { getActiveStays } from "@/controllers/stayController";
import { getUserSession } from "@/middleware/session";
import { NextResponse } from "next/server";

export async function GET(){
    try{
        const session = await getUserSession(["MedicalProcedures.Create"])
        if(!session) throw new Error("No está autorizado.")

        const configurations = await getAllConfigurations()
        const procedures = await getActiveProcedures()
        const anesthesias = await getActiveAnesthesias()
        const stays = await getActiveStays()
        const specialties = await getActiveSpecialties()

        return NextResponse.json({configurations,procedures,anesthesias,stays,specialties})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}