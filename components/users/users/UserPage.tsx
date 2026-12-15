"use client"
import UndoCreate from "@/components/public/UndoCreate"
import UserNavBar from "@/components/users/UserNavBar"
import UpdateUserStatus from "@/components/users/users/UpdateUserStatus"
import { AuthenticatedUser, UserInfo } from "@/lib/types"
import axios from "axios"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useReducer, useRef, useState } from "react"
import toast from "react-hot-toast"

function UserPageContent({session}:{session:AuthenticatedUser}) {
  const router = useRouter()

  const loaded = useRef(false)

  const [loading, setLoading] = useState(false)

  const searchParams = useSearchParams()
  const success = searchParams.get("success")
  const created = searchParams.get("created")

  const [users, setUsers] = useState<UserInfo[]>([])

  const [selectedUser, setSelectedUser] = useState<UserInfo>()
  const [isStatusOpen, setIsStatusOpen] = useState(false)

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

  const publicUrl = process.env.NEXT_PUBLIC_APP_URL!

  function sendMessage(u: UserInfo) {
    const message = `¡Hola! 

Te compartimos tu link de activación para acceder a RenaVital:

Link de activación: ${publicUrl}/account/activate/${u.code}

Por favor, ingresa a este link para completar la activación de tu cuenta.

Si tienes algún problema durante el proceso, no dudes en contactarnos.

¡Bienvenido(a) a RenaVital!

Este link puede ser utilizado para reestablecer su contraseña en caso de olvidarla y tiene una vigencia de ${u.passwordResetCodeLife} dia(s) a partir de la activación de esta cuenta. No lo compartas con otras personas.`

    const whatsappUrl = `https://wa.me/${u.countryCode}${u.phone}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, "_blank")
  }

  function sendResetMessage(u: UserInfo) {
    const message = `Hola,
    
    Tu link para reactivar tu contraseña es ${publicUrl}/account/activate/${u.code}


    `
  }

  async function fetchUsers() {
    try {
      const response = await axios.get("/api/users")
      setUsers(response.data)
    } catch (e: any) {
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  async function fetchDeleteUser() {
    try {
      setLoading(true)
      toast.loading("Eliminando...")

      await axios.delete("/api/users/" + created)

      setLoading(false)
      toast.dismissAll()
      toast.success("Usuario eliminado exitosamente.")
      fetchUsers()
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  useEffect(() => {
    if (loaded.current) return
    fetchUsers()
    if (success === "true" && created) {
      setIsConfirmationOpen(true)
    }
    loaded.current = true
  }, [])

  function isPasswordResetCodeValid(u: UserInfo) {
    if (!u.lastPasswordReset || u.lastPasswordReset === "") return true

    const lastResetDate = new Date(u.lastPasswordReset)
    const now = new Date()

    const diff = Math.floor((now.getTime() - lastResetDate.getTime()) / (1000 * 60 * 60 * 24))

    if (diff > u.passwordResetCodeLife) return false
    return true
  }

  async function fetchResetPasswordLink(u:UserInfo) {
    try {
      setLoading(true)
      toast.loading("Generando nuevo enlace...")

      await axios.post("/api/users/"+u.id+"/reset-password-link")

      setLoading(false)
      toast.dismissAll()
      toast.success("Enlace generado exitosamente.")
      fetchUsers()
    } catch (e: any) {
      setLoading(false)
      toast.dismissAll()
      toast.error(e.response?.data?.message ?? e.message)
    }
  }

  const permissions = session.role.permissions

  return (
    <>
      <UserNavBar selected="usuarios" session={session}/>
      <div className="flex flex-col gap-1 p-5 mt-15">
        <h1 className="font-bold text-lg">Usuarios</h1>
        <button disabled={loading || !permissions.includes("Users.Create")} onClick={() => router.push("/admin/usuarios/usuarios/nuevo")} className="underline cursor-pointer disabled:cursor-not-allowed">Registrar nuevo usuario</button>
        <table>
          <thead>
            <tr>
              <th className="border p-1">Nombre de usuario</th>
              <th className="border p-1">Correo</th>
              <th className="border p-1">Rol de usuario</th>
              <th className="border p-1">Médico asociado</th>
              <th className="border p-1">Estado</th>
              <th className="border p-1">Reestablecer contraseña</th>
              <th className="border p-1">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.sort((a,b)=>a.username.localeCompare(b.username)).map((u) => (
              <tr key={u.id}>
                <td className="border p-1">{u.username}</td>
                <td className="border p-1">{u.email}</td>
                <td className="border p-1">{u.userRole?.name ?? "-"}</td>
                <td className="border p-1">
                  {u.doctor ? u.doctor.firstName + " " + u.doctor.lastName + " " + (u.doctor.secondLastName ?? "") : "-"}
                </td>

                <td className="border p-1">
                  {u.pendingPasswordSetup ?
                    <div className="flex flex-col gap-1">
                      <p>Esperando activación del usuario</p>
                    </div>
                    :
                    <button disabled={loading || !permissions.includes("Users.Activate")} onClick={() => { setSelectedUser(u); setIsStatusOpen(true) }} className="underline cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                      {u.active ? "Activo" : "Inactivo"}
                    </button>
                  }
                </td>

                <td className="border p-1">
                  {isPasswordResetCodeValid(u) ? 
                    <button onClick={()=>sendMessage(u)} className="underline cursor-pointer disabled:cursor-not-allowed">Enviar enlace de reestablecimiento.</button> :
                    <>
                      <p className="text-red-500 font-bold">Vencido.</p>
                      <button disabled={loading || !permissions.includes("Users.Update")} onClick={()=>fetchResetPasswordLink(u)} className="underline cursor-pointer disabled:cursor-not-allowed">Generar nuevo enlace de reestablecimiento.</button>
                    </>
                  }
                </td>

                <td className="border p-1">
                  <button disabled={loading || !permissions.includes("Users.Read")} onClick={() => router.push("/admin/usuarios/usuarios/" + u.id)} className="underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">Ver</button>
                  {" · "}
                  <button disabled={loading || !permissions.includes("Users.Update")} onClick={() => router.push("/admin/usuarios/usuarios/" + u.id + "/editar")} className="underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <UndoCreate title={"Usuario registrado exitosamente."} action={fetchDeleteUser} open={isConfirmationOpen} setOpen={setIsConfirmationOpen} />
      {selectedUser &&
        <>
          <UpdateUserStatus open={isStatusOpen} setOpen={setIsStatusOpen} user={selectedUser} reload={fetchUsers} />
        </>
      }
    </>
  )
}

function UserPage({session}:{session:AuthenticatedUser}){
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <UserPageContent session={session}/>
    </Suspense>
  )
}

export default UserPage