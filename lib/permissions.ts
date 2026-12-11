import {
    Cog, Syringe, Combine, Hospital, Activity, ListCheck, ScrollText, Package, List, Cross,
    GraduationCap, Users, Stethoscope, PersonStandingIcon, PersonStanding, BadgePercent, CalendarDays,
    HospitalIcon,
    ScanHeart,
    UserRoundCog,
    UserPen,
    UserLock
} from "lucide-react"

export const permissions = [
    //configuraciones para el cotizador
    {
        category: "Configuraciones para el Cotizador",
        icon: Cog,
        entities: [
            //tipos de procedimiento
            {
                entity: "Procedures",
                name: "Tipo de Procedimiento",
                icon: Activity,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                ]
            },
            //tipos de anestesia
            {
                entity: "Anesthesias",
                name: "Tipo de Anestesia",
                icon: Syringe,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                ]
            },
            //tipos de estancia
            {
                entity: "Stays",
                name: "Tipos de Estancia",
                icon: Hospital,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                ]
            },
            //configuraciones / combinaciones
            {
                entity: "Configurations",
                name: "Configuraciones / Combinaciones",
                icon: Combine,
                actions: [
                    "Create",
                    "Read",
                    "ManageMedicalProcedures",
                    "ManageCategories"
                ],
                dependencies: [
                    {
                        trigger: "ManageMedicalProcedures",
                        target: "Read"
                    },
                    {
                        trigger: "ManageCategories",
                        target: "Read"
                    },
                ]
            },
            //conceptos / categorias / pasos / etapas
            {
                entity: "Categories",
                name: "Conceptos",
                icon: ListCheck,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate",
                    "ManageProducts"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                    {
                        trigger: "ManageProducts",
                        target: "Read"
                    }
                ]
            },
        ]
    },

    //catálogo de productos y servicios
    {
        category: "Catálogo de Productos y Servicios",
        icon: ScrollText,
        entities: [
            //productos
            {
                entity: "Products",
                name: "Productos",
                icon: Package,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    }
                ]
            },
            //clasificaciones
            {
                entity: "Classifications",
                name: "Clasificaciones de Productos",
                icon: List,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Delete",
                    "ManageProducts"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Delete",
                        target: "Read"
                    },
                    {
                        trigger: "ManageProducts",
                        target: "Read"
                    }
                ]
            },

            //procedimientos médicos
            {
                entity: "MedicalProcedures",
                name: "Procedimientos Médicos",
                icon: Cross,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate",
                    "ManageConfigurations",
                    "ManageSpecialties"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                    {
                        trigger: "ManageConfigurations",
                        target: "Read"
                    },
                    {
                        trigger: "ManageSpecialties",
                        target: "Read"
                    }
                ]
            },
            //especialidades
            {
                entity: "Specialties",
                name: "Especialidades Médicas",
                icon: GraduationCap,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate",
                    "ManageMedicalProcedures",
                    "ManageDoctors"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                    {
                        trigger: "ManageMedicalProcedures",
                        target: "Read"
                    }
                ]
            }
        ]
    },


    //personas
    {
        category: "Personas",
        icon: Users,
        entities: [
            //Pacientes
            {
                entity: "Patients",
                name: "Pacientes",
                icon: PersonStanding,
                actions: [
                    "Create",
                    "Read",
                    "Update"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    }
                ]
            },
            //medicos / doctores
            {
                entity: "Doctors",
                name: "Médicos",
                icon: Stethoscope,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    }
                ]
            },
        ]
    },

    //codigos de descuento
    {
        category: "Códigos de descuento",
        icon: BadgePercent,
        entities: [
            //codigos de descuento
            {
                entity: "Codes",
                name: "Códigos de Descuento",
                icon: BadgePercent,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate",
                    "ManagePersons"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    },
                    {
                        trigger: "ManagePersons",
                        target: "Read"
                    },
                    {
                        trigger: "ManagePersons",
                        target: "Update"
                    },
                ]
            },
        ]
    },

    //agenda
    {
        category: "Agenda",
        icon: CalendarDays,
        entities: [
            //cuartos
            {
                entity: "Rooms",
                name: "Cuartos / Quirófanos",
                icon: Hospital,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    }
                ]
            },
            //eventos / cirugias
            {
                entity: "Events",
                name: "Eventos",
                icon: ScanHeart,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Delete"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Delete",
                        target: "Read"
                    }
                ]
            },
        ]
    },

    //usuarios
    {
        category: "Usuarios",
        icon: UserRoundCog,
        entities: [
            //usuarios
            {
                entity: "Users",
                name: "Usuarios",
                icon: UserPen,
                actions: [
                    "Read",
                    "Create",
                    "Update",
                    "Activate"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Activate",
                        target: "Read"
                    }
                ]
            },
            //roles de usuario
            {
                entity: "UserRoles",
                name: "Roles de Usuario",
                icon: UserLock,
                actions: [
                    "Create",
                    "Read",
                    "Update",
                    "Delete",
                    "ManageUsers"
                ],
                dependencies: [
                    {
                        trigger: "Update",
                        target: "Read"
                    },
                    {
                        trigger: "Delete",
                        target: "Read"
                    },
                    {
                        trigger: "ManageUsers",
                        target: "Read"
                    }
                ]
            }
        ]
    }
]

export const actionDictionary = [
    //////BASE ACTIONS///////////
    {
        action: "Create",
        name: "Crear"
    },
    {
        action: "Read",
        name: "Consultar"
    },
    {
        action: "Update",
        name: "Editar"
    },
    {
        action: "Activate",
        name: "Activar / Desactivar"
    },
    {
        action: "Delete",
        name: "Eliminar"
    },
    {
        action: "ManageDoctors",
        name: "Administrar Médicos"
    },

    ///////////OWNS///////////

    {
        action: "ReadOwn",
        name: "Consultar [entity] de su propiedad"
    },
    {
        action: "UpdateOwn",
        name: "Actualizar [entity] de su propiedad"
    },
    {
        action: "ActivateOwn",
        name: "Activar / Desactivar [entity] de su propiedad"
    },
    {
        action: "DeleteOwn",
        name: "Eliminar [entity] de su propiedad"
    },

    //////MANAGE////////

    {
        action: "ManageMedicalProcedures",
        name: "Administrar Procedimientos Médicos"
    },
    {
        action: "ManageCategories",
        name: "Administrar Conceptos"
    },
    {
        action: "ManageProducts",
        name: "Administrar Productos"
    },
    {
        action: "ManageConfigurations",
        name: "Administrar Configuraciones"
    },
    {
        action: "ManageSpecialties",
        name: "Administrar Especialidades"
    },
    {
        action: "ManageUsers",
        name: "Administrar Usuarios"
    },
    {
        action: "ManagePersons",
        name: "Administrar Personas"
    }
]

export const permissionPages = [
    {
        permission: "Procedures",
        page: "/admin/configuraciones/procedimientos"
    },
    {
        permission: "Anesthesias",
        page: "/admin/configuraciones/anestesia"
    },
    {
        permission: "Stays",
        page: "/admin/configuraciones/estancia"
    },
    {
        permission: "Configurations",
        page: "/admin/configuraciones/configuraciones"
    },
    {
        permission: "Products",
        page: "/admin/catalogo/clasificaciones"
    },
    {
        permission: "Classifications",
        page: "/admin/catalogo/clasificaciones"
    },
    {
        permission: "Categories",
        page: "/admin/configuraciones/conceptos"
    },
    {
        permission: "MedicalProcedures",
        page: "/admin/catalogo/procedimientos"
    },
    {
        permission: "Patients",
        page: "/admin/personas/pacientes"
    },
    {
        permission: "Doctors",
        page: "/admin/personas/medicos"
    },
    {
        permission: "Specialties",
        page: "/admin/personas/especialidades"
    },
    {
        permission: "Codes",
        page: "/admin/codigos"
    },
    {
        permission: "Rooms",
        page: "/admin/agenda/cuartos"
    },
    {
        permission: "Events",
        page: "/admin/agenda/calendario"
    },
    {
        permission: "",
        page: ""
    }
]