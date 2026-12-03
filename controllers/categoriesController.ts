import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";
import { IdQuantity } from "@/lib/types";

/**
 * Funcion para obtener todas las categorias
 * @returns todas las categorias en la base de datos
 */
export async function getAllCategories() {
    const categories = await prisma.category.findMany()

    const sortedCategories = categories.sort((a, b) => a.name.localeCompare(b.name))

    return sortedCategories
}

/**
 * Controlador para crear una categoria
 * @param data informacion de la categoria a crear (nombre)
 */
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

/**
 * Controlador para activar/desactivar categoría
 * @param id id de la categoria a activar/desactivar
 */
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

/**
 * Controlador para editar una categoría
 * @param id id de la categoría a modificar
 * @param data nombre nuevo para la categoría
 */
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

/**
 * @DANGER
 * FUNCION EXPERMIENTAL 
 * Controlador para crear muchas categorias
 * @param data 
 */
export async function createManyCategories(data: any) {
    await prisma.category.createMany({
        data: data.map((d: string) => ({
            name: d.trim().toUpperCase(),
            active: true
        }))
    })
}

export async function assignProductsToCategory(id: number, productIds: number[]) {
    let exists = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el concepto.")

    await prisma.productCategory.createMany({
        data: productIds.map((p: number) => ({
            categoryId: id,
            productId: p,
            quantity: 0
        }))
    })
}

export async function unassignProductsFromCategory(id: number, productsId: number[]) {
    let exists = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el concepto.")

    await prisma.productCategory.deleteMany({
        where: {
            productId: {
                in: productsId
            },
            categoryId: id
        }
    })
}

export async function getCategoryFromId(id: number) {
    return await prisma.category.findFirst({
        where: {
            id: id
        }
    })
}

export async function updateProductQuantity(id: number, idQuantities: IdQuantity[]) {
    let exists = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró la categoría.")

    for (const idQuantity of idQuantities) {
        await prisma.productCategory.update({
            where: {
                productId_categoryId: {
                    productId: idQuantity.id,
                    categoryId: id
                }
            },
            data: {
                quantity: idQuantity.quantity
            }
        })
    }
}

export async function deleteCategory(id:number){
    const category = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if(!category) throw new Error("No se encontro el concepto.")

    const diff = ((new Date(getNowFongFormat())).getTime() - (new Date(category.createdAt)).getTime()) / (1000)
    
    if(diff > 15) throw new Error("Esta entidad no puede ser eliminada.")

    await prisma.category.delete({
        where: {
            id: id
        }
    })
}