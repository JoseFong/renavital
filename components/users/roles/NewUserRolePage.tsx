"use client"
import UserNavBar from '@/components/users/UserNavBar'
import { ArrowLeft, ChevronRight, LucideIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { ReactNode, useEffect, useState } from 'react'
import { permissions } from '@/lib/permissions'
import { actionDictionary } from '@/lib/permissions'
import toast from 'react-hot-toast'
import axios from 'axios'
import { UserRole } from '@/app/generated/prisma/client'
import { AuthenticatedUser } from '@/lib/types'

function NewUserRolePage({session}:{session:AuthenticatedUser}) {
    const router = useRouter()

    const [loading, setLoading] = useState(false)

    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([])

    const [showingCategories, setShowingCategories] = useState<string[]>([])

    const [userRoles, setUserRoles] = useState<UserRole[]>([])

    const [name, setName] = useState("")

    const [selectedTemplate, setSelectedTemplate] = useState<number>(-1)

    const [showTemplates,setShowTemplates] = useState(false)

    function getActionName(action: string) {
        const found = actionDictionary.find((ad) => ad.action === action)
        if (found) return found.name
        return "ERROR"
    }

    function togglePermission(entity: string, action: string, category: string) {
        const permissionToManage = entity + "." + action

        let aux = [...selectedPermissions]

        if (aux.includes(permissionToManage)) {
            aux = aux.filter((a) => a !== permissionToManage)
        } else {
            aux.push(permissionToManage)
        }

        setSelectedPermissions(aux)
    }

    function isLocked(category: string, entity: string, action: string) {
        const cat = permissions.find((c) => c.category === category)
        if (!cat) return false

        const ent = cat.entities.find((e) => e.entity === entity)
        if (!ent) return false

        const dependencies = ent.dependencies

        const appliedDependencies = dependencies.filter((d) => d.target === action)
        if (!appliedDependencies || appliedDependencies.length === 0) return false

        let applies = false
        appliedDependencies.forEach((ad) => {
            const completePermission = entity + "." + ad.trigger

            if (selectedPermissions.includes(completePermission)) {
                applies = true
                return
            }
        })

        return applies
    }

    function getToAdd() {
        let permissionsToAdd: string[] = []
        permissions.forEach((c) => {
            c.entities.forEach((e) => {
                const dependencies = e.dependencies

                dependencies.forEach((d) => {
                    if (selectedPermissions.includes(e.entity + "." + d.trigger)) {
                        if (!permissionsToAdd.includes(e.entity + "." + d.target))
                            permissionsToAdd.push(e.entity + "." + d.target)
                    }
                })
            })
        })

        return permissionsToAdd
    }

    function getFinalList() {
        const toAdd = getToAdd()

        let aux = [...selectedPermissions]

        toAdd.forEach((ta) => {
            if (!aux.includes(ta)) aux.push(ta)
        })

        return aux.sort((a, b) => a.localeCompare(b))
    }

    function getActionCount(category: string, entity: string) {
        const pem = getFinalList()

        const cat = permissions.find((c) => c.category === category)
        if (!cat) return

        const ent = cat.entities.find((e) => e.entity === entity)
        if (!ent) return

        const filtered = ent.actions.filter((a) => pem.includes(ent.entity + "." + a))

        return filtered.length
    }

    function getCategoryCount(category: string) {
        const perms = [...selectedPermissions]

        const cat = permissions.find((c) => c.category === category)
        if (!cat) return

        let count = 0
        cat.entities.map((e) => {
            if (perms.some((p) => p.includes(e.entity + "."))) {
                count = count + 1
                return
            }
        })

        return count
    }

    function toggleShowCategory(cat: string) {
        let aux = [...showingCategories]

        if (aux.includes(cat)) {
            aux = aux.filter((a) => a !== cat)
        } else {
            aux.push(cat)
        }

        setShowingCategories(aux)
    }

    function handleBlur() {
        setName(name.toUpperCase().trim())
    }

    async function fetchCreate() {
        try {
            setLoading(true)
            toast.loading("Creando...")

            if (name.trim() === "") throw new Error("Ingrese un nombre para el rol de usuario.")

            const permissions = getFinalList()
            if (permissions.length === 0) throw new Error("Seleccione al menos un permiso para el rol de usuario.")

            const data = {
                name,
                permissions
            }

            await axios.post("/api/userRoles", data)

            setLoading(false)
            toast.dismissAll()
            toast.success("Rol de usuario creado exitosamente.")
            router.push("/admin/usuarios/roles")
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchRoles() {
        try {
            setLoading(true)

            const response = await axios.get("/api/userRoles")
            setUserRoles(response.data)

            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        fetchRoles()
    }, [])

    function selectTemplate(userRole: UserRole) {
        if (selectedTemplate === userRole.id) {
            setSelectedTemplate(-1)
            setSelectedPermissions([])
        } else {
            setSelectedTemplate(userRole.id)
            setSelectedPermissions(userRole.permissions)
        }
    }

    return (
        <>
            <UserNavBar selected='roles' session={session}/>
            <div className='flex flex-col gap-1 p-5 mt-15'>
                <div className='flex flex-row gap-2'>
                    <button disabled={loading} onClick={() => router.push("/admin/usuarios/roles")} className='opacity-60 hover:opacity-100 disabled:cursor-not-allowed cursor-pointer'>
                        <ArrowLeft />
                    </button>
                    <h1 className='font-bold text-xl'>Crear nuevo rol de usuario</h1>
                </div>

                <label className='font-bold mt-2'>Nombre</label>
                <input value={name} onChange={(e) => setName(e.target.value)} onBlur={handleBlur} className='border p-1 rounded-md' placeholder='Nombre' />

                <button onClick={()=>setShowTemplates(!showTemplates)} className='flex flex-row gap-2 mt-3 items-center cursor-pointer'>
                    <p className='font-bold'>Usar rol como plantilla</p>
                    <ChevronRight className={`${showTemplates && "rotate-90"} transition-all duration-300`}/>
                </button>

                <div className={`${showTemplates ?  "max-h-250 pointer-events-auto" : " max-h-0 pointer-events-none"} overflow-hidden transition-all duration-300 grid grid-cols-7`}>
                    {userRoles.map((ur) => (
                        <button
                            onClick={() => selectTemplate(ur)}
                            key={ur.id}
                            className={`${selectedTemplate === ur.id ? "bg-green-500 hover:bg-green-600 text-white" : "bg-zinc-200 hover:bg-zinc-100"} transition-all py-1 px-2 rounded-md cursor-pointer `}
                        >
                            {ur.name}
                        </button>
                    ))}
                </div>

                <p className='mt-3'>{getFinalList().length} permiso(s) seleccionados.</p>
                <div className='border p-4 rounded-md border-zinc-300 flex flex-col gap-1'>

                    {permissions.map((cat, index) => {
                        const Icon = cat.icon

                        return (
                            <div key={cat.category} className={`flex flex-col gap-5 w-full ${index !== permissions.length - 1 && "border-b border-zinc-300"} ${index !== 0 && "pt-3"} `}>

                                <button onClick={() => toggleShowCategory(cat.category)} className={`flex flex-col gap-3 cursor-pointer w-full`}>
                                    <div className='flex flex-row justify-between'>
                                        <div className='flex flex-row gap-2 items-center'>
                                            <Icon />
                                            <p className='font-bold text-lg'>{cat.category}</p>
                                            <ChevronRight className={`transition-all duration-300 ${showingCategories.includes(cat.category) && "rotate-90"}`} />
                                        </div>
                                        <p>{getCategoryCount(cat.category)} de {cat.entities.length} entidades</p>
                                    </div>
                                </button>

                                <div
                                    className={`
                                        flex flex-col gap-4 overflow-hidden transition-all duration-300
                                        ${showingCategories.includes(cat.category) ? "pointer-events-auto max-h-[1000px] mb-3" : "max-h-0 pointer-events-none"}
                                    `}
                                >
                                    {cat.entities.map((ent) => {
                                        const EntityIcon = ent.icon

                                        return (
                                            <div key={ent.entity} className='flex flex-col gap-2 ml-5'>

                                                <div className='flex flex-row justify-between cursor-pointer'>
                                                    <div className='flex flex-row gap-2 justify-center items-center'>
                                                        <EntityIcon />
                                                        <p>{ent.name}</p>
                                                    </div>
                                                    <p className={`py-px px-2 rounded-md text-sm ${Number(getActionCount(cat.category, ent.entity)) > 0 ? "bg-green-500 text-white" : "bg-zinc-200"}`}>
                                                        {getActionCount(cat.category, ent.entity)}/{ent.actions.length}
                                                    </p>
                                                </div>

                                                <div className='flex flex-row gap-2'>
                                                    {ent.actions.map((act, index) => (
                                                        <button
                                                            onClick={() => togglePermission(ent.entity, act, cat.category)}
                                                            disabled={loading || isLocked(cat.category, ent.entity, act)}
                                                            className={`
                                                                    text-sm disabled:cursor-not-allowed cursor-pointer py-1 px-2 rounded-md transition-all 
                                                                    ${isLocked(cat.category, ent.entity, act) ?
                                                                    "bg-green-500 text-white opacity-60 cursor-not-allowed" :
                                                                    selectedPermissions.includes(ent.entity + "." + act) ?
                                                                        "bg-green-500 text-white hover:bg-green-600" :
                                                                        "bg-zinc-200 hover:bg-zinc-100"
                                                                }
                                                                `}
                                                            key={index}
                                                        >
                                                            {getActionName(act)}
                                                        </button>
                                                    ))}
                                                </div>

                                            </div>

                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}

                </div>

                <button onClick={fetchCreate} className='hover:underline cursor-pointer'>Aceptar</button>
            </div>
        </>
    )
}

export default NewUserRolePage