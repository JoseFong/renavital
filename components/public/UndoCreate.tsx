"use client"

import { Check, X } from "lucide-react"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"


function UndoCreate({
    title,
    action,
    open,
    setOpen
}: {
    title: string
    action: () => void
    open: boolean
    setOpen: (open: boolean) => void
}) {
    const [mounted,setMounted] = useState(false)

    useEffect(()=>{
        setMounted(true)
    },[])

    useEffect(() => {
        if (!open) return

        const timeout = setTimeout(() => {
            setOpen(false)
        }, 15000)

        return () => clearTimeout(timeout)
    }, [open, setOpen])

    function executeAction() {
        action()
        setOpen(false)
    }

    if(!mounted) return null

    return createPortal(
        <div
            className={`
                fixed left-1/2 -translate-x-1/2
                ${open ? "top-4" : "-translate-y-[150%]"}
                transition-all duration-300
                bg-white shadow-[0_0_15px_rgba(0,0,0,0.15)]
                rounded-xl overflow-hidden
                cursor-pointer
                z-999
            `}
            onClick={() => setOpen(false)}
        >
            <div className="flex items-center gap-2 py-3 px-4 relative">
                <div className="bg-green-500 w-6 h-6 rounded-full p-1 flex items-center justify-center">
                    <Check color="white" />
                </div>

                <p>{title}</p>

                <div className="self-stretch w-px bg-zinc-400 rounded-full"></div>

                <button
                    onClick={executeAction}
                    className="cursor-pointer hover:text-blue-700 transition-all"
                >
                    Deshacer
                </button>
            </div>

            {open && (
                <div className="h-[3px] bg-green-500 undo-progress"></div>
            )}

        </div>,
        document.body
    )
}

export default UndoCreate