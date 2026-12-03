import { canBeDeleted } from "@/lib/canBeDeleted";
import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

export async function getAllRooms() {
    return await prisma.room.findMany()
}

export async function createRoom(data: any) {
    let exists
    exists = await prisma.room.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists) throw new Error("Ya existe otro cuarto con ese mimso nombre.")

    const room = await prisma.room.create({
        data: {
            name: data.name,
            active: true,
            createdAt: getNowFongFormat()
        }
    })

    return room
}

export async function updateRoom(id: number, data: any) {
    let exists
    exists = await prisma.room.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists && exists.id !== id) throw new Error("Ya existe otro cuarto con ese mimso nombre.")

    await prisma.room.update({
        where: {
            id: id
        },
        data: {
            name: data.name
        }
    })
}

export async function updateRoomStatus(id: number) {
    const room = await prisma.room.findFirst({
        where: {
            id: id
        }
    })
    if (!room) throw new Error("No se encontró el cuarto a actualizar.")

    await prisma.room.update({
        where: {
            id: id
        },
        data: {
            active: !room.active
        }
    })
}

export async function getActiveRooms() {
    const rooms = await prisma.room.findMany({
        where: {
            active: true
        }
    })

    return rooms
}

export async function deleteRoom(id: number) {
    const room = await prisma.room.findFirst({
        where: {
            id: id
        }
    })
    if (!room) throw new Error("No se encontró el cuarto.")

    if (!canBeDeleted(room.createdAt)) throw new Error("No se puede eliminar la entidad.")

    await prisma.room.delete({
        where: {
            id: id
        }
    })
}