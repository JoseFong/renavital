import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";
import { IdQuantity } from "@/lib/types";

export async function getAllCategories() {
    const categories = await prisma.category.findMany()

    const sortedCategories = categories.sort((a, b) => a.name.localeCompare(b.name))

    return sortedCategories
}

export async function createCategory(data: any) {
    //validar que no exista una con el mismo nombre
    const exists = await prisma.category.findFirst({
        where: {
            name: data.name,
            createdAt: getNowFongFormat()
        }
    })

    if (exists) throw new Error("Ya existe una categoría con ese nombre.")

    //creacion de la categoria
    const category = await prisma.category.create({
        data: {
            name: data.name,
            active: true,
            createdAt: getNowFongFormat()
        }
    })

    return category
}

export async function changeCategoryStatus(id: number) {
    //validación de que exista la categoría
    const category = await prisma.category.findFirst({
        where: {
            id: id
        }
    })

    if (!category) throw new Error("No se encontró la categoría.")

    //asignación de nuevo status
    let newStatus = false
    if (category.active === false) newStatus = true

    //modificación en bd
    await prisma.category.update({
        where: {
            id: id
        },
        data: {
            active: newStatus
        }
    })
}

export async function updateCategory(id: number, data: any) {
    let exists = await prisma.category.findFirst({
        where: {
            id: id
        }
    })

    if (!exists) throw new Error("No se encontró la categoría.")

    exists = await prisma.category.findFirst({
        where: {
            name: data.name
        }
    })

    if (exists && exists.id !== id) throw new Error("Ya existe otra categoría con ese nombre.")

    await prisma.category.update({
        where: {
            id: id
        },
        data: {
            name: data.name
        }
    })
}

export async function getCategoryFromId(id: number) {
    return await prisma.category.findFirst({
        where: {
            id: id
        },
        include: {
            productCategories: {
                include: {
                    product: true
                }
            }
        }
    })
}

export async function deleteCategory(id: number) {
    const category = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if (!category) throw new Error("No se encontro el concepto.")

    const diff = ((new Date(getNowFongFormat())).getTime() - (new Date(category.createdAt)).getTime()) / (1000)

    if (diff > 15) throw new Error("Esta entidad no puede ser eliminada.")

    await prisma.category.delete({
        where: {
            id: id
        }
    })
}

export async function getActiveCategories() {
    const categories = await prisma.category.findMany({
        where: {
            active: true
        }
    })

    return categories
}

export async function assignProductsToCategory(categoryId: number, productIds: { id: number, quantity: number }[]) {
    const category = await prisma.category.findUnique({
        where: {
            id: categoryId
        }
    })
    if (!category) throw new Error("No se encontró el concepto.")

    await prisma.$transaction(async (tx) => {
        await tx.productCategory.deleteMany({
            where: {
                categoryId: categoryId
            }
        })

        await tx.productCategory.createMany({
            data: productIds.map((pi) => ({
                createdAt: getNowFongFormat(),
                categoryId: categoryId,
                productId: pi.id,
                quantity: pi.quantity
            }))
        })
    })
}