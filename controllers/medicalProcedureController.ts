import { canBeDeleted } from "@/lib/canBeDeleted";
import { getNowFongFormat } from "@/lib/formatDate";
import prisma from "@/lib/prisma";

export async function getAllMedicalProcedures() {
    return await prisma.medicalProcedure.findMany({
        include: {
            medicalProcedureConfigurations: {
                include: {
                    configuration: {
                        include: {
                            procedure: true,
                            anesthesia: true,
                            stay: true
                        }
                    }
                }
            },
            medicalProcedureSpecialties: {
                include: {
                    specialty: true
                }
            },
            defaultConfiguration: {
                include: {
                    procedure: true,
                    anesthesia: true,
                    stay: true
                }
            }
        }
    })
}

export async function createMedicalProcedure(data: any) {
    //console.log(data)

    let exists = await prisma.medicalProcedure.findFirst({
        where: {
            code: data.code
        }
    })
    if (exists) throw new Error("Ya existe un procedimiento con ese código.")

    exists = await prisma.medicalProcedure.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists) throw new Error("Ya existe un procedimiento con ese nombre.")

    const created = await prisma.medicalProcedure.create({
        data: {
            code: data.code,
            name: data.name,
            active: true,
            defaultConfigurationId: data.defaultConfigurationId,
            createdAt: getNowFongFormat()
        }
    })

    if (data.configurationIds && data.configurationIds.length > 0) {
        await prisma.medicalProcedureConfiguration.createMany({
            data: data.configurationIds.map((ci: number) => ({
                configurationId: ci,
                medicalProcedureId: created.id,
                createdAt: getNowFongFormat()
            }))
        })
    }

    if (data.specialtyIds && data.specialtyIds.length > 0) {
        await prisma.medicalProcedureSpecialty.createMany({
            data: data.specialtyIds.map((si: number) => ({
                specialtyId: si,
                medicalProcedureId: created.id,
                createdAt: getNowFongFormat()
            }))
        })
    }

    return created
}

export async function updateMedicalProcedure(id: number, data: any) {
    let exists

    console.log(data)

    exists = await prisma.medicalProcedure.findUnique({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el procedimiento.")

    exists = await prisma.medicalProcedure.findFirst({
        where: {
            code: data.code
        }
    })
    if (exists && exists.id !== id) throw new Error("Ya existe un procedimiento con ese código.")

    exists = await prisma.medicalProcedure.findFirst({
        where: {
            name: data.name
        }
    })
    if (exists && exists.id !== id) throw new Error("Ya existe un procedimiento con ese nombre.")

    await prisma.medicalProcedure.update({
        where: {
            id: id
        },
        data: {
            name: data.name,
            code: data.code
        }
    })
}

export async function updateMedicalProcedureStatus(id: number) {
    const medicalProcedure = await prisma.medicalProcedure.findUnique({
        where: {
            id: id
        }
    })
    if (!medicalProcedure) throw new Error("No se encontró el procedimiento médico específico.")

    await prisma.medicalProcedure.update({
        where: {
            id: id
        },
        data: {
            active: !medicalProcedure.active
        }
    })
}

export async function getMedicalProcedureById(id: number) {
    return await prisma.medicalProcedure.findUnique({
        where: {
            id: id
        },
        include: {
            medicalProcedureConfigurations: {
                include: {
                    configuration: {
                        include: {
                            procedure: true,
                            stay: true,
                            anesthesia: true
                        }
                    }
                }
            },
            medicalProcedureSpecialties: {
                include: {
                    specialty: true
                }
            },
            defaultConfiguration: {
                include: {
                    procedure: true,
                    anesthesia: true,
                    stay: true
                }
            }
        }
    })
}

export async function assignConfigurationsToMedicalProcedure(id: number, configurationIds: number[],defaultConfigurationId:number) {
    let exists = await prisma.medicalProcedure.findUnique({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el procedimiento médico.")

    await prisma.$transaction(async (tx) => {
        await tx.medicalProcedureConfiguration.deleteMany({
            where: {
                medicalProcedureId: id
            }
        })

        await tx.medicalProcedureConfiguration.createMany({
            data: configurationIds.map((ci) => ({
                medicalProcedureId: id,
                configurationId: ci
            }))
        })

        await tx.medicalProcedure.update({
            where: {
                id: id
            },
            data: {
                defaultConfigurationId: defaultConfigurationId
            }
        })
    })
}

export async function assignSpecialtyToMedicalProcedure(id: number, specialtyIds: number[]) {
    let exists = await prisma.medicalProcedure.findUnique({
        where: {
            id: id
        }
    })
    if (!exists) throw new Error("No se encontró el procedimiento médico.")

    await prisma.$transaction(async (tx) => {
        await tx.medicalProcedureSpecialty.deleteMany({
            where: {
                medicalProcedureId: id
            }
        })

        await tx.medicalProcedureSpecialty.createMany({
            data: specialtyIds.map((si) => ({
                specialtyId: si,
                medicalProcedureId: id
            }))
        })
    })
}

export async function getMedicalProceduresFromManySpecialties(specialtyIds: number[]) {
    const medicalProcedureSpecialties = await prisma.medicalProcedureSpecialty.findMany({
        where: {
            specialtyId: {
                in: specialtyIds
            }
        }
    })

    let medicalProcedureIds: number[] = []
    medicalProcedureSpecialties.forEach((mps) => {
        if (!medicalProcedureIds.includes(mps.medicalProcedureId)) {
            medicalProcedureIds.push(mps.medicalProcedureId)
        }
    })

    const medicalProcedures = await prisma.medicalProcedure.findMany({
        where: {
            id: {
                in: medicalProcedureIds
            },
            active: true
        },
        include: {
            medicalProcedureConfigurations: {
                where: {
                    configuration: {
                        is: {
                            active: true,
                            procedure: {
                                is: { active: true }
                            },
                            anesthesia: {
                                is: { active: true }
                            },
                            stay: {
                                is: { active: true }
                            }
                        }
                    }
                },
                include: {
                    configuration: {
                        include: {
                            procedure: true,
                            anesthesia: true,
                            stay: true
                        }
                    }
                }
            },
            defaultConfiguration: {
                include: {
                    procedure: true,
                    anesthesia: true,
                    stay: true
                }
            }
        }
    })

    return medicalProcedures
}

export async function deleteMedicalProcedure(id:number){
    const medicalProcedure = await prisma.medicalProcedure.findFirst({
        where: {
            id: id
        }
    })
    if(!medicalProcedure) throw new Error("No se encontró el procedimiento médico.")

    if(!canBeDeleted(medicalProcedure.createdAt)) throw new Error("No se puede eliminar esta entidad.")

    await prisma.medicalProcedure.delete({
        where:{
            id: id
        }
    })
}

export async function getActiveMedicalProcedures(){
    const medicalProcedures = await prisma.medicalProcedure.findMany({
        where: {
            active: true
        },
        include: {
            medicalProcedureConfigurations: {
                include: {
                    configuration: {
                        include: {
                            procedure: true,
                            anesthesia: true,
                            stay: true
                        }
                    }
                }
            },
            medicalProcedureSpecialties: {
                include: {
                    specialty: true
                }
            },
            defaultConfiguration: {
                include: {
                    procedure: true,
                    anesthesia: true,
                    stay: true
                }
            }
        }
    })

    return medicalProcedures
}