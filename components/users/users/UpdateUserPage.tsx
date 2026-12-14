"use client"

import { Doctor, UserRole } from "@/app/generated/prisma/client"
import UserNavBar from "@/components/users/UserNavBar"
import { isValidEmail } from "@/lib/validations"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { use, useEffect, useRef, useState } from "react"
import toast, { useToaster } from "react-hot-toast"
import countryCodes from "@/lib/countryCodes.json"
import { AuthenticatedUser } from "@/lib/types"

function UpdateUserPage({session}:{session:AuthenticatedUser}) {
    const router = useRouter()

    const loaded = useRef(false)

    const params = useParams()
    const id = params.id

    const [loading,setLoading] = useState(false)

    const [doctors,setDoctors] = useState<Doctor[]>([])
    const [userRoles,setUserRoles] = useState<UserRole[]>([])

    const initUser = {
        username: "",
        email: "",
        countryCode: "",
        phone: "",

        requireEmailCode: false,
        restrictByIp: false,

        doctorId: "",
        userRoleId: "",

        passwordResetCodeLife: 60
    }

    const [user,setUser] = useState<{
        username: string,
        email: string,
        countryCode: string,
        phone: string,

        requireEmailCode: boolean,
        restrictByIp: boolean,

        doctorId: string,
        userRoleId: string,

        passwordResetCodeLife: number
    }>(initUser)

    async function fetchUser(){
        try{
            const response = await axios.get("/api/users/"+id)
            const data = response.data
            setUser({
                ...data,
                userRoleId: data.userRoleId ? data.userRoleId.toString() : "",
                doctorId: data.doctorId ? data.doctorId.toString() : ""
            })
        }catch(e:any){
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchUserRoles(){
        try{
            const response = await axios.get("/api/userRoles")
            const data = response.data
            
            setUserRoles(response.data)
        }catch(e:any){
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchDoctors(){
        try{
            const response = await axios.get("/api/doctors")
            setDoctors(response.data)
        }catch(e:any){
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(()=>{
        if(loaded.current) return
        fetchDoctors()
        fetchUserRoles()
        fetchUser()
        loaded.current = true
    },[])

    function changePasswordResetCodeLife(change:number){
        let aux = user.passwordResetCodeLife

        aux = aux + change
        if(aux<=1){
            aux = 1
        }

        setUser((prev)=>({
            ...prev,
            passwordResetCodeLife: aux
        }))
    }

    function handleBlur(e:any){
        setUser(prev=>({
            ...prev,
            [e.target.name]: e.target.value.trim()
        }))
    }

    function handleChange(e:any){
        setUser(prev=>({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    function toggleCheckBoxes(e:any){
        if(e.target.name==="requireEmailCode"){
            if(user.requireEmailCode){
                setUser((prev)=>({
                    ...prev,
                    requireEmailCode: false
                }))
            }else{
                setUser((prev)=>({
                    ...prev,
                    requireEmailCode: true
                }))
            }
        }

        if(e.target.name==="restrictByIp"){
            if(user.restrictByIp){
                setUser((prev)=>({
                    ...prev,
                    restrictByIp: false
                }))
            }else{
                setUser((prev)=>({
                    ...prev,
                    restrictByIp: true
                }))
            }
        }
    }

    async function fetchUpdateUser(){
        try{
            setLoading(true)
            toast.loading("Cargando...",{id:"1"})

            if(user.username.trim()==="") throw new Error("Ingrese un nombre de usuario")
            if(user.username.trim().includes(" ")) throw new Error("El nombre de usuario no permite espacios.")
            
            if(user.email.trim()==="") throw new Error("Ingrese un correo electrónico")
            if(!isValidEmail(user.email.trim())) throw new Error("Ingrese un correo electrónico con un formato válido.")

            if(user.userRoleId==="") throw new Error("Seleccione un rol de usuario.")

            if(user.countryCode==="") throw new Error("Seleccione un código de país válido.")
            
            if(user.phone.trim()==="") throw new Error("Ingrese un número de teléfono.")

            const data = {
                username: user.username,
                email: user.email,
                userRoleId: Number(user.userRoleId),
                doctorId: user.doctorId==="" ? null : Number(user.doctorId),
                restrictByIp: user.restrictByIp,
                requireEmailCode: user.requireEmailCode,
                passwordResetCodeLife: user.passwordResetCodeLife,
                phone:user.phone,
                countryCode: user.countryCode
            }

            await axios.patch("/api/users/"+id,data)

            setLoading(false) 
            toast.dismissAll()
            toast.success("Usuario actualizado exitosamente.")
            router.push("/admin/usuarios/usuarios")
        }catch(e:any){
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message,{id:"1"})
        }
    }

    return (
        <>
            <UserNavBar selected="usuarios" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <h1 className="font-bold text-lg">Crear nuevo usuario</h1>
                <label className="font-bold">Nombre de usuario<span className="font-bold text-red-500">*</span></label>
                <input name="username" placeholder="Nombre de usuario" value={user.username} onChange={handleChange} onBlur={handleBlur}/>

                <label className="font-bold">Correo electrónico<span className="font-bold text-red-500">*</span></label>
                <input name="email" placeholder="Correo electrónico" value={user.email} onChange={handleChange} onBlur={handleBlur}/>

                <label className="font-bold">Número de teléfono<span className="font-bold text-red-500">*</span></label>
                <div className="flex flex-row gap-1">
                    <select name="countryCode" className="border p-1" value={user.countryCode} onChange={handleChange}>
                        <option value={""}>-</option>
                        {countryCodes.map((cc,index)=>(
                            <option value={cc.code} key={index}>
                                {cc.emoji}{" ("}{cc.code}{") "}{cc.name}
                            </option>
                        ))}
                    </select>
                    <input name="phone" onChange={handleChange} className="border p-1" placeholder="Teléfono" value={user.phone} onBlur={handleBlur}/>
                </div>

                <label className="font-bold">Rol de usuario<span className="font-bold text-red-500">*</span></label>
                <select name="userRoleId" value={user.userRoleId} onChange={handleChange}>
                    <option value={""}>Seleccione un rol de usuario</option>
                    {userRoles.map((ur)=>(
                        <option key={ur.id} value={ur.id}>{ur.name}</option>
                    ))}
                </select>

                <label className="font-bold">Médico asociado a esta cuenta</label>
                <select name="doctorId" value={user.doctorId} onChange={handleChange}>
                    <option value={""}>Seleccione una opción (opcional)</option>
                    {doctors.map((d)=>(
                        <option key={d.id} value={d.id}>{d.firstName}{" "}{d.lastName}{" "}{d.secondLastName??""}</option>
                    ))}
                </select>

                <div className="flex flex-row gap-1">
                    <label className="font-bold">¿Pedir código de confirmación por correo cada que inicie sesión?</label>
                    <input name="requireEmailCode" type="checkbox" checked={user.requireEmailCode} onChange={toggleCheckBoxes}/>
                </div>

                <div className="flex flex-row gap-1">
                    <label className="font-bold">¿Limitar la IP de inicio de sesión solo a las IPs permitidas?</label>
                    <input name="restrictByIp" type="checkbox" checked={user.restrictByIp} onChange={toggleCheckBoxes}/>
                </div>

                <label className="font-bold">Dias para reactivación de contraseña<span className="font-bold text-red-500">*</span></label>
                <p className="text-sm">(Cada cuantos días se reiniciará el código para reiniciar la contraseña)</p>
                <div className="flex flex-row gap-1">
                    <button onClick={()=>changePasswordResetCodeLife(1)} disabled={loading} className="border p-1 rounded-md cursor-pointer disabled:cursor-not-allowed">+</button>
                    <p className="border p-1 rounded-md">{user.passwordResetCodeLife}</p>
                    <button onClick={()=>changePasswordResetCodeLife(-1)} disabled={loading} className="border p-1 rounded-md cursor-pointer disabled:cursor-not-allowed">-</button>
                </div>

                <button disabled={loading} onClick={fetchUpdateUser} className="underline cursor-pointer disabled:cursor-not-allowed">Aceptar</button>
                <button disabled={loading} onClick={()=>router.push("/admin/usuarios/usuarios")} className="underline cursor-pointer disabled:cursor-not-allowed">Regresar</button>
            </div>
        </>
    )
}

export default UpdateUserPage