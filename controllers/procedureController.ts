import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

/**
 * Controlador para crear un tipo de procedimiento
 * @returns todos los tipos de procedimiento
 */
export async function getAllProcedures(){
    const procedures = await prisma.procedure.findMany()
    const sorted = procedures.sort((a,b)=>a.name.localeCompare(b.name))
    return sorted
}

/**
 * Controlador para crear tipo de procedimiento
 * @param data datos del procedimiento nuevo
 */
export async function createProcedure(data:any){
    //validar que no exista otro tipo de procedimiento con ese mismo nombre
    let exists = await prisma.procedure.findFirst({
        where: { 
            name: data.name,
        }
    })
    if(exists) throw new Error("Ya existe otro tipo de procedimiento con ese mismo nombre.")

    //validar que no exista otro tipo de procedimiento con ese mismo codigo
    exists = await prisma.procedure.findFirst({
        where: {
            code: data.code
        }
    })
    if(exists) throw new Error("Ya existe otro tipo de procedimiento con ese mismo código.")

    exists = await prisma.procedure.findFirst({
        where: {
            shortForm: data.shortForm
        }
    })
    if(exists) throw new Error("Ya existe otro tipo de procedimiento con esa abreviación.")

    //creacion de procedimiento
    return await prisma.procedure.create({
        data: {
            name: data.name,
            code: data.code,
            active: true,
            shortForm: data.shortForm,
            createdAt: getNowFongFormat()
        }
    })
}

/**
 * Controlador para actualizar un procedimiento
 * @param id id del procedimiento a actualizar
 * @param data informacion nueva del procedimiento
 */
export async function updateProcedure(id:number,data:any){
    //validar que el tipo de procedimiento exista
    let exists = await prisma.procedure.findFirst({
        where: {
            id: id
        }
    })
    if(!exists) throw new Error("No se encontró el tipo de procedimiento.")

    //validar que no exista otro tipo de procedimiento con ese mismo nombre
    exists = await prisma.procedure.findFirst({
        where: { 
            name: data.name
        }
    })
    if(exists && exists.id!==id) throw new Error("Ya existe otro tipo de procedimiento con ese mismo nombre.")

    //validar que no exista otro tipo de procedimiento con ese mismo codigo
    exists = await prisma.procedure.findFirst({
        where: {
            code: data.code
        }
    })
    if(exists && exists.id!==id) throw new Error("Ya existe otro tipo de procedimiento con ese mismo código.")

    exists = await prisma.procedure.findFirst({
        where: {
            shortForm: data.shortForm
        }
    })
    if(exists && exists.id!==id) throw new Error("Ya existe otro tipo de procedimiento con esa abreviación.")

    //creacion de procedimiento
    await prisma.procedure.update({
        where: {
            id: id
        },
        data: {
            name: data.name,
            code: data.code,
            shortForm: data.shortForm
        }
    })
}

/**
 * Controlador para actualizar el estado de un tipo de procedimiento
 * @param id id del tipo de procedimiento a actualizar su estado
 */
export async function updateProcedureStatus(id:number){
    //validar que el tipo de procedimiento existe
    let exists = await prisma.procedure.findFirst({
        where: {
            id:id
        }
    })
    if(!exists) throw new Error("No se encontró el tipo de procedimiento.")

    //cambiar el estado del procedimiento
    await prisma.procedure.update({
        where: {
            id: id
        },
        data: {
            active: !exists.active
        }
    })
}

export async function getActiveProcedures(){
    return await prisma.procedure.findMany({
        where: {
            active: true
        }
    })
}

export async function deleteProcedure(id:number){
    const procedure = await prisma.procedure.findFirst({
        where: {
            id: id
        }
    })
    if(!procedure) throw new Error("No se encontró el tipo de procedimiento.")

    const diff = ((new Date()).getTime() - (new Date(procedure.createdAt)).getTime()) / 1000
    if(diff>15) throw new Error("No se puede eliminar esta entidad.")
    
    await prisma.procedure.delete({
        where: {
            id: id
        }
    })
}