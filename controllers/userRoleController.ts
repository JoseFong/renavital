import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

export async function getAllUserRoles() {
    return await prisma.userRole.findMany({
        include: {
            users: true
        }
    })
}

export async function createUserRole(data: any) {
    let exists = await prisma.userRole.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists) throw new Error("Ya existe un rol de usuario con ese nombre.")

    await prisma.userRole.create({
        data: {
            name: data.name,
            permissions: data.permissions,
            createdAt: getNowFongFormat()
        }
    })
}

export async function updateUserRole(id: number, data: any) {
    let exists = await prisma.userRole.findUnique({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el rol de usuario a actualizar.")

    exists = await prisma.userRole.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists && exists.id!==id) throw new Error("Ya existe un rol de usuario con ese nombre.")

    await prisma.userRole.update({
        where: {
            id: id
        },
        data: {
            name: data.name,
            permissions: data.permissions
        }
    })
}

export async function getUserRoleById(id:number){
    let exists = await prisma.userRole.findUnique({
        where: {
            id: id
        },
        include:{
            users: true
        }
    })
    if (!exists) throw new Error("No se encontró el rol de usuario a actualizar.")

    return exists
}

export async function deleteUserRole(userRoleId:number){
    await prisma.userRole.delete({
        where: {
            id: userRoleId
        }
    })
}

export async function unassignUsersFromUserRole(userRoleId:number,userId:number){
    const user = await prisma.user.findFirst({
        where: {
            id: userId,
            userRoleId: userRoleId
        }
    })
    if(!user) throw new Error("No se encontró el usuario.")

    const userRole = await prisma.userRole.findFirst({
        where: {
            id: userRoleId
        }
    })
    if(!userRole) throw new Error("No se encontró el rol de usuario.")

    await prisma.user.update({
        where: {
            id: userId
        },
        data: {
            userRoleId: null
        }
    })
}

export async function assignUsersToUserRole(userRoleId:number,userIds:number[]){
    const userRole = await prisma.userRole.findFirst({
        where: {
            id: userRoleId
        }
    })
    if(!userRole) throw new Error("No se encontró el rol de usuario.")

    await prisma.user.updateMany({
        where: {
            id: {
                in: userIds
            }
        },
        data: {
            userRoleId: userRoleId
        }
    })
}