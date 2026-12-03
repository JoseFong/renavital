import prisma from "@/lib/prisma";

export async function createAuditLog(
    entity:string,
    entityId: number,
    type: string,
    userId: number|null,
    date: string
){
    await prisma.auditLog.create({
        data: {
            entity,
            entityId,
            type,
            userId,
            date
        }
    })
}

export async function createManyAuditLogs(
    entity:string,
    entityIds: number[],
    type: string,
    userId: number|null,
    date: string
){
    await prisma.auditLog.createMany({
        data: entityIds.map((ei)=>({
            entity,
            entityId: ei,
            type,
            userId,
            date
        }))
    })
}