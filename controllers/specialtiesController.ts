import { canBeDeleted } from "@/lib/canBeDeleted";
import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

export async function getAllSpecialties() {
    return await prisma.specialty.findMany()
}

export async function createSpecialty(data: any) {
    let exists = await prisma.specialty.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists) throw new Error("Ya existe una especialidad con ese nombre.")

    const specialty = await prisma.specialty.create({
        data: {
            name: data.name,
            createdAt: getNowFongFormat()
        }
    })

    return specialty
}

export async function updateSpecialty(id: number, data: any) {
    let exists

    exists = await prisma.specialty.findFirst({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró la especialidad.")

    exists = await prisma.specialty.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists && exists.id!==id) throw new Error("Ya existe una especialidad con ese nombre.")

    await prisma.specialty.update({
        where: {
            id: id
        },
        data: {
            name: data.name
        }
    })
}

export async function getSpecialtyById(id:number){
    return await prisma.specialty.findFirst({
        where: {
            id: id
        },
        include: {
            doctorSpecialties: {
                include: {
                    doctor: true,
                    specialty: true
                }
            },
            medicalProcedureSpecialties: {
                include: {
                    specialty: true
                }
            }
        }
    })
}

export async function getAllSpecialtiesInfo(){
    return await prisma.specialty.findMany({
        include: {
            doctorSpecialties: {
                include: {
                    doctor: true,
                    specialty: true
                }
            }
        }
    })
}

export async function assignDoctorsToSpecialty(id:number,doctorIds:number[]){
    let exists 

    exists = await prisma.specialty.findFirst({
        where: {
            id: id
        }
    })
    if(!exists) throw new Error("No se encontró esa especialidad.")

    await prisma.doctorSpecialty.deleteMany({
        where:{
            specialtyId: id
        }
    })

    await prisma.doctorSpecialty.createMany({
        data: doctorIds.map((i)=>({
            specialtyId: id,
            doctorId: i
        }))
    })
}

export async function assignProceduresToSpecialty(id:number,medicalProcedureIds:number[]){
    let exists = await prisma.specialty.findUnique({
        where: {
            id: id
        }
    })
    if(!exists) throw new Error("No se encontró la especialidad.")

    await prisma.$transaction(async(tx)=>{
        await tx.medicalProcedureSpecialty.deleteMany({
            where: {
                specialtyId: id
            }
        })

        await tx.medicalProcedureSpecialty.createMany({
            data: medicalProcedureIds.map((mpi)=>({
                medicalProcedureId: mpi,
                specialtyId: id
            }))
        })
    })
}

export async function toggleSpecialtyStatus(id:number){
    const specialty = await prisma.specialty.findFirst({
        where: {
            id: id
        }
    })
    if(!specialty) throw new Error("No se encontró la especialidad.")

    await prisma.specialty.update({
        where: {
            id: id
        },
        data: {
            active: !specialty.active
        }
    })
}

export async function deleteSpecialty(id:number){
    const specialty = await prisma.specialty.findFirst({
        where: {
            id: id
        }
    })
    if(!specialty) throw new Error("No se encontró la especialidad.")

    if(!canBeDeleted(specialty.createdAt)) throw new Error("No se puede eliminar esta entidad.")

    await prisma.specialty.delete({
        where: {
            id: id
        }
    })
}

export async function getActiveSpecialties(){
    const specialties = await prisma.specialty.findMany({
        where: {
            active: true
        },
        include: {
            doctorSpecialties: {
                include: {
                    doctor: true
                }
            },
            medicalProcedureSpecialties: {
                include: {
                    medicalProcedure: true
                }
            }
        }
    })

    return specialties
}