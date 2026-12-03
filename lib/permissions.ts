export const permissions = [
    //tipos de procedimiento
    {
        entity: "Procedures",
        name: "Tipo de Procedimiento",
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
    //productos
    {
        entity: "Products",
        name: "Productos",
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
    //conceptos / categorias / pasos / etapas
    {
        entity: "Categories",
        name: "Conceptos",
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
    //procedimientos médicos
    {
        entity: "MedicalProcedures",
        name: "Procedimientos Médicos",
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
        name: "Administrar Procedimientos Médicos."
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
    }
]