"use client"
import { Fragment, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import axios from "axios"
import { createPortal } from "react-dom"
import { BadgePercent, Box, Calendar, ChevronRight, Cog, Home, LucideIcon, PersonStandingIcon, Receipt, ShowerHead, User, UserMinus } from "lucide-react"


const menu = [
    {
        name: "Inicio",
        icon: Home,
        path: "/"
    },
    {
        name: "Cotizador",
        icon: Receipt,
        children: [
            {
                name: "Histórico",
                path: "/cotizaciones/historico"
            },
            {
                name: "Nueva cotización",
                path: "/cotizaciones/nueva"
            }
        ]
    },
    {
        name: "Catálogo",
        icon: Box,
        children: [
            {
                name: "Productos",
                path: "/admin/catalogo/productos"
            },
            {
                name: "Clasificaciones",
                path: "/admin/catalogo/clasificaciones"
            },
            {
                name: "Procedimientos Médicos",
                path: "/admin/catalogo/procedimientos"
            },
            {
                name: "Especialidades",
                path: "/admin/catalogo/especialidades"
            }
        ]
    },
    {
        name: "Personas",
        icon: PersonStandingIcon,
        children: [
            {
                name: "Médicos",
                path: "/admin/personas/medicos"
            },
            {
                name: "Pacientes",
                path: "/admin/personas/pacientes"
            }
        ]
    },
    {
        name: "Agenda",
        icon: Calendar,
        children: [
            {
                name: "Cuartos",
                path: "/admin/agenda/cuartos"
            },
            {
                name: "Calendario",
                path: "/admin/agenda/calendario"
            }
        ]
    },
    {
        name: "Configuraciones",
        icon: Cog,
        children: [
            {
                name: "Procedimientos",
                path: "/admin/configuraciones/procedimientos"
            },
            {
                name: "Anestesias",
                path: "/admin/configuraciones/anestesia"
            },
            {
                name: "Estancias",
                path: "/admin/configuraciones/estancia"
            },
            {
                name: "Configuraciones",
                path: "/admin/configuraciones/configuraciones"
            },
            {
                name: "Conceptos",
                path: "/admin/configuraciones/conceptos"
            },
            {
                name: "Reglas",
                path: "/admin/configuraciones/reglas"
            }
        ]
    },
    {
        name: "Códigos de descuento",
        icon: BadgePercent,
        path: "/admin/codigos"
    },
    {
        name: "Usuarios",
        icon: User,
        children: [
            {
                name: "Usuarios",
                path: "/admin/usuarios/usuarios"
            },
            {
                name: "Roles de Usuario",
                path: "/admin/usuarios/roles"
            }
        ]
    }
]


function SideBarMenu({
    open,
    setOpen
}: {
    open: any,
    setOpen: any
}) {

    const router = useRouter()

    const [mounted, setMounted] = useState(false)

    const [openMenu, setOpenMenu] = useState(false)

    const [loading, setLoading] = useState(false)

    const [shCurrent, setShCurrent] = useState("")

    useEffect(() => {
        if (open) {
            setTimeout(() => {
                setOpenMenu(true)
            }, 75);
        }
    }, [open])

    useEffect(() => {
        function handleEsc(e: KeyboardEvent) {
            if (e.key === "Escape") {
                close()
            }
        }

        if (open) {
            document.addEventListener("keydown", handleEsc)
        }

        return () => {
            document.removeEventListener("keydown", handleEsc)
        }
    }, [open])


    function toggleShowing(target: string) {
        if (shCurrent === target) {
            setShCurrent("")
        } else {
            setShCurrent(target)
        }
    }

    function goToPage(destination: string) {
        router.push(destination)
        close()
    }

    useEffect(() => {
        setMounted(true)
    }, [])

    function close() {
        setOpenMenu(false)
        setTimeout(() => {
            setOpen(false)
        }, 100);
    }

    if (!mounted) return null

    async function fetchLogout(){
        try{
            setLoading(true)
            toast.loading("Cerrando sesión...")

            await axios.get("/api/login")

            setLoading(false)
            toast.dismissAll()
            router.push("/login")
        }catch(e:any){
            setLoading(false)
            toast.dismissAll()
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    return createPortal(
        <div onClick={close} className={`${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} transition-all duration-75 w-screen h-screen flex flex-row fixed bg-black/10 backdrop-blur-xs top-0 left-0 z-999`}>
            <div onClick={(e) => e.stopPropagation()} className={`${!openMenu && "-translate-x-full"} transition-all duration-300 bg-zinc-100 h-full flex flex-col p-8 gap-2 justify-between`}>
                <div className="flex flex-col gap-2">
                    {menu.map((m, index) => {
                        const Icon = m.icon

                        return (
                            <Fragment key={index}>
                                <button
                                    disabled={loading}
                                    onClick={() => {
                                        if (m.children) {
                                            toggleShowing(m.name)
                                        } else {
                                            goToPage(m.path)
                                        }
                                    }}
                                    className="mt-4 cursor-pointer flex flex-row gap-2 hover:text-blue-600"
                                >
                                    <Icon />
                                    {m.name}
                                    {m.children && <ChevronRight className={`${shCurrent === m.name && "rotate-90"} transition-all`} />}
                                </button>
                                {m.children &&
                                    <div className={`${shCurrent === m.name ? "max-h-250" : "max-h-0 pointer-events-none"} overflow-hidden transition-all flex flex-col gap-2`}>
                                        {m.children.map((c, index) => (
                                            <button disabled={loading} onClick={() => goToPage(c.path)} key={index} className="w-full pl-4 cursor-pointer flex flex-row gap-2 hover:text-blue-600">
                                                {c.name}
                                            </button>
                                        ))}
                                    </div>
                                }
                            </Fragment>
                        )
                    })}
                </div>
                <button disabled={loading} onClick={fetchLogout} className="text-start cursor-pointer hover:text-blue-600 flex flex-row gap-2 items-center">
                    <UserMinus/>
                    Cerrar Sesión
                </button>
            </div>
        </div>,
        document.body
    )
}


export default SideBarMenu