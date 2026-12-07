import { Anesthesia, Category, Code, Configuration, ConfigurationCategories, Doctor, MedicalProcedure, MedicalProcedureSpecialty, Patient, Procedure, Product, ProductCategory, ProductClassification, RuleTarget, Specialty, Stay, UserRole } from "@/app/generated/prisma/client"
import { Decimal } from "@prisma/client/runtime/client"

export type IdQuantity = {
    id: number,
    quantity: number
}

//////////////////////////////
////CATALOGO//////////////////
//////////////////////////////

export type ProductInfo = {
    id: number,
    name: string,
    equipment: boolean,
    service: boolean,
    price: Decimal,
    active: boolean,
    productClassificationId: number,
    taxRate: number,
    taxExempt: boolean

    productCategories: ProductCategoryInfo[]
    productClassification: ProductClassification
}

export type CategoryInfo = {
    id: number,
    active: boolean,
    name: string,
    productCategories: ProductCategoryInfo[]
}

export type ProductCategoryInfo = {
    id: number,
    productId: number,
    product: Product,
    quantity: number,
    category: Category,
    categoryId: number
}


//////////TYPES PARA CONFIGURACIONES, USADO EN EL COTIZADOR///////////
//ESTOS SIGUIENTES TIPOS SE USAN PARA CREAR UN SOLO TIPO DE DATO GIGANTE QUE TIENE TODA LA INFORMACÍÓN
//DE UNA CONFIGURACIÓN

export type ConfigurationInfo = {
    id: number,
    code: string,
    procedureId: number,
    anesthesiaId: number,
    stayId: number,
    procedure: Procedure,
    anesthesia: Anesthesia,
    stay: Stay,
    medicalProcedureConfigurations: MedicalProcedureConfigurationInfo[]
}

export type ConfigurationCompleteInfo = {
    id: number,
    anesthesiaId: number,
    anesthesia: Anesthesia,
    code: string,
    procedureId: number,
    procedure: Procedure,
    stayId: number,
    stay: Stay,
    configurationCategories: ConfigurationCategoryInfo[]
}

export type ConfigurationCategoryInfo = {
    id: number,
    categoryId: number,
    category: CategoryInfo
}

export type RuleTargetInfo = {
    id: number
    productId: number
    quantity: number
    ruleId: number
    product: Product
}

export type RuleInfo = {
    id: number,
    triggerType: string,
    type: string,
    productSourceId: number | null,
    categorySourceId: number | null,
    ruleTargets: RuleTargetInfo[],
    productSource: Product | null,
    categorySource: Category | null
}

//////////////////////////////////////////
/////TIPOS PARA DOCTOR Y ESPECIALIDAD/////
//////////////////////////////////////////

export type DoctorSpecialtyInfo = {
    id: number,
    doctorId: number,
    specialtyId: number,
    doctor: Doctor,
    specialty: Specialty
}

export type SpecialtyInfo = {
    id: number,
    name: string,
    active: boolean,
    doctorSpecialties: DoctorSpecialtyInfo[]
    medicalProcedureSpecialties: MedicalProcedureSpecialtyInfo[]
}

export type DoctorInfo = {
    id: number,

    firstName: string,
    lastName: string,
    secondLastName: string | null,

    curp: string | null,
    rfc: string | null,
    gender: string,

    email: string | null,
    countryCode: string,
    phone: string,
    secondaryPhone: string | null,

    country: string,
    state: string,
    city: string,
    address: string | null,

    university: string,
    licenseNumber: string,

    observations: string | null,

    defaultExchangeRate: number,

    registeredAt: string,

    active: boolean,

    doctorSpecialties: DoctorSpecialtyInfo[]
    exchangeRates: ExchangeRateInfo[]
}

export type ExchangeRateInfo = {
    id: number,
    exchangeRate: number,
    doctorId: number,
    configurationId: number,
    configuration: ConfigurationInfo
}

//////////////////////////////////////
///TIPOS PARA CODIGOS DE DESCUENTO////
//////////////////////////////////////

export type CodeUsageInfo = {
    id: number,
    codeId: number,
    code: Code,
    doctorId: number,
    doctor: Doctor,
    numberOfUses: number,
    patientId: number,
    patient: Patient,
    valid: boolean
}

export type CodeInfo = {
    id: number,
    appliesToTotal: boolean,
    code: string,
    discount: number,
    discountType: string,
    endDate: string,
    startDate: string,
    maxUses: number,
    singleUse: boolean,
    valid: boolean,
    codeUsages: CodeUsageInfo[]
}

////////////////////////////////////////////
///TIPOS PARA PROCEDIMIENTOS ESPECIFICOS////
////////////////////////////////////////////

export type MedicalProcedureConfigurationInfo = {
    id: number,
    medicalProcedureId: number,
    configurationId: number,
    medicalProcedure: MedicalProcedure,
    configuration: ConfigurationInfo
}

export type MedicalProcedureInfo = {
    id: number,
    code: string,
    name: string,
    active: boolean,

    defaultConfigurationId: number,
    defaultConfiguration: ConfigurationInfo,

    medicalProcedureSpecialties: MedicalProcedureSpecialtyInfo[]
    medicalProcedureConfigurations: MedicalProcedureConfigurationInfo[]
}

export type MedicalProcedureSpecialtyInfo = {
    id: number,
    medicalProcedureId: number,
    specialtyId: number,

    medicalProcedure: MedicalProcedure
    specialty: Specialty
}

////////////////////////////////////
/////ROLES USUARIOS Y PERMISOS//////
////////////////////////////////////

export type UserRoleInfo = {
    id: number,
    name: string,
    permissions: string[],
    users: UserInfo[]
}

export type UserInfo = {
    id: number,
    username: string,
    email: string,
    countryCode: string,
    phone: string,

    requireEmailCode: boolean,
    restrictByIp: boolean,

    userRoleId: number,
    doctorId: number | null,
    
    passwordResetCodeLife: number,

    pendingPasswordSetup: boolean,
    code: string,
    lastPasswordReset: string,
    
    active: boolean,
    
    doctor: DoctorInfo | null,
    userRole: UserRoleInfo
}

export type UserSessionInfo = {
    id: number,
    user: UserInfo
}

export type AuthenticatedUser = {
    id: number,
    email: string,
    username: string,
    role: {
        name: string,
        permissions: string[]
    },
    doctorId: number | null
}

////////////////////////////////////
//////TIPOS PARA COTIZACIONES///////
////////////////////////////////////

export type ItemSelection = {
    productId: number,
    quantity: number,
    categoryId: number,
    productName: string,
    productPrice: number,
    productTaxRate: number,
    productTaxExempt: boolean
}

export type QuoteInfo = {
    id: number,
    basefolio: string,
    revision: number,
    status: string,
    scheduledDate: string,
    scheduledTime: string,

    doctorId: number,
    patientId: number,

    codeId: number,
    configurationId: number,

    medicalProcedureName: string,
    configurationCode: string,
    procedureType: string,
    anesthesiaType: string,
    stayType: string,

    subTotalUsd: Decimal,
    subTotalMxn: Decimal,

    discountType: string | null,
    discountValue: Decimal | null,
    discountAppliesTo: string | null,
    exchangeRate: Decimal | null,

    extraDiscountType: string | null,
    extraDiscountValue: string | null,
    extraDiscountAppliesTo: string | null,

    createdAt: Date
    lastModified: Date

    patient: Patient
    itemSelections: ItemSelection[]
}

//////////////////////////////
//////AGENDA Y CUARTOS////////
//////////////////////////////

export type RoomInfo = {
    id: number,
    name: string,
    active: boolean,

    events: EventInfo[]
}

export type EventInfo = {
    id: number,
    name: string,
    startAt: string,
    endAt: string,
    status: string,
    eventType: string,
    roomId: number | null,
    quoteBaseFolio: string | null,


    room: RoomInfo | null,
    personEvents: PersonEventInfo[]
}

export type PersonEventInfo = {
    id: number,
    doctorId: number | null,
    patientId: number | null,
    eventId: number,

    event: EventInfo,
    doctor: DoctorInfo,
    patient: Patient
}