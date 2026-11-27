import prisma from "@/lib/prisma";

export async function getAllEvents() {
    const events = await prisma.event.findMany({
        include: {
            room: true,
            personEvents: {
                include: {
                    doctor: true,
                    patient: true
                }
            }
        }
    })

    return events
}

export async function getEventsFromDateRange(start: string, end: string) {
    const events = await prisma.event.findMany()

    const filteredEvents = events.filter((e) => {
        if (new Date(e.startAt).getTime() >= new Date(start + "T00:00:00").getTime() && new Date(e.endAt).getTime() <= new Date(end + "T23:59:59").getTime()) {
            return e
        }
    })

    return filteredEvents
}

export async function createEvent(data: any) {
    validateEventRange(data.startAt, data.endAt)

    const events = await prisma.event.findMany()

    if (data.roomId) {
        const eventsToCompare = events.filter((e) => {
            let parts = e.startAt.split("T")
            let date = parts[0]

            parts = data.startAt.split("T")
            let dateToCreate = parts[0]

            if (date === dateToCreate && data.roomId === e.roomId) {
                return e
            }
        })

        if(eventsToCompare.length>0){
            eventsToCompare.forEach((e)=>{
                const eventStartTime = new Date(e.startAt).getTime()
                const eventEndTime = new Date(e.endAt).getTime()

                const eventToCreateStartTime = new Date(data.startAt).getTime()
                const eventToCreateEndTime = new Date(data.endAt).getTime()

                let valid = true
                if(
                    (eventToCreateEndTime > eventStartTime && eventToCreateEndTime < eventEndTime) || 
                    (eventToCreateStartTime > eventStartTime && eventToCreateStartTime < eventEndTime) ||
                    (eventStartTime > eventToCreateStartTime && eventStartTime < eventToCreateEndTime) ||
                    (eventEndTime > eventToCreateStartTime && eventEndTime < eventToCreateEndTime)
                ) valid = false

                if(!valid) throw new Error("Este evento sobrelapa con "+e.name+".")
            })
        }
    }

    

    await prisma.$transaction(async (tx) => {
        const createdEvent = await tx.event.create({
            data: {
                name: data.name,
                startAt: data.startAt,
                endAt: data.endAt,
                status: data.status,
                eventType: data.eventType,
                roomId: data.roomId,
                quoteBaseFolio: data.quoteBaseFolio
            }
        })

        await tx.personEvent.createMany({
            data: data.doctorIds.map((di: number) => ({
                eventId: createdEvent.id,
                doctorId: di
            }))
        })

        await tx.personEvent.createMany({
            data: data.patientIds.map((pi: number) => ({
                eventId: createdEvent.id,
                patientId: pi
            }))
        })
    })
}

const FORMAT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/

export function validateEventRange(startAt: string, endAt: string) {
    if (!FORMAT.test(startAt) || !FORMAT.test(endAt)) {
        throw new Error("Formato de fecha inválido.")
    }

    // Mismo día: nunca dura más de un día ni cruza la medianoche
    if (startAt.slice(0, 10) !== endAt.slice(0, 10)) {
        throw new Error("El evento debe empezar y terminar el mismo día.")
    }

    // Inicio antes que fin
    if (startAt >= endAt) {
        throw new Error("La hora de inicio debe ser menor a la hora de fin.")
    }

    // Horario de 8:00 a 20:00
    if (startAt.slice(11, 19) < "08:00:00" || endAt.slice(11, 19) > "20:00:00") {
        throw new Error("El horario permitido es de 8:00 am a 8:00 pm.")
    }
}