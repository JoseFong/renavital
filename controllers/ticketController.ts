import { createRandomCode } from "@/lib/createCode";
import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

export async function createTicket(data:any,userId:number,username:string){
    let found = null
    let code = ""
    do{
        found = null
        code = createRandomCode(6)
        found = await prisma.ticket.findFirst({
            where: {
                folio: code
            }
        })
    }while(found!==null)
    
    const created = await prisma.ticket.create({
        data: {
            folio: code,
            title: data.title,
            content: data.content,
            userId: userId,
            username: username,
            createdAt: getNowFongFormat()
        }
    })

    return created
}