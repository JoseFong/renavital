"use client"

import { UserRole } from "@/app/generated/prisma/client"
import AssignUsersToRole from "@/components/users/roles/AssignUsersToRole"
import UnassignUser from "@/components/users/roles/UnassignUser"
import UserNavBar from "@/components/users/UserNavBar"
import { AuthenticatedUser, UserInfo } from "@/lib/types"
import axios from "axios"
import { ArrowLeft, UserMinus, UserPlus } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function UserRoleManageUsers({session}:{session:AuthenticatedUser}) {
    const params = useParams()
    const id = params.id

    const [loading, setLoading] = useState(false)

    const router = useRouter()

    const [userRole, setUserRole] = useState<UserRole>()

    const [users, setUsers] = useState<UserInfo[]>([])
    const [selectedUsers, setSelectedUsers] = useState<number[]>([])

    const [isAssignUsersOpen, setIsAssignUsersOpen] = useState(false)
    const [isUnassignOpen, setIsUnassignOpen] = useState(false)
    const [selectedUser, setSelectedUser] = useState<UserInfo>()

    async function fetchUserRole() {
        try {
            setLoading(true)

            const response = await axios.get("/api/userRoles/" + id)

            setUserRole(response.data)
            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    async function fetchUsers() {
        try {
            setLoading(true)

            const response = await axios.get("/api/users")

            setUsers(response.data)
            const aux = response.data.filter((u: UserInfo) => u.userRoleId === Number(id)).map((u: UserInfo) => u.id)
            setSelectedUsers(aux)
            setLoading(false)
        } catch (e: any) {
            setLoading(false)
            toast.error(e.response?.data?.message ?? e.message)
        }
    }

    useEffect(() => {
        fetchUserRole()
        fetchUsers()
    }, [])

    if (!userRole) return null

    return (
        <>
            <UserNavBar selected="roles" session={session}/>
            <div className="flex flex-col gap-1 p-5 mt-15">
                <div className="flex flex-row gap-2 items-center">
                    <button onClick={() => router.push("/admin/usuarios/roles")} className="cursor-pointer opacity-60 hover:opacity-100">
                        <ArrowLeft />
                    </button>
                    <h1 className="font-bold text-xl">Gestionar usuarios del rol '{userRole.name}'</h1>
                </div>

                <div className="flex flex-row items-center justify-between mt-4">
                    <h1 className="font-bold">Usuarios asignados</h1>
                    <div className="py-1 px-2 bg-zinc-300 rounded-md">
                        {selectedUsers.length === 1 ? selectedUsers.length + " usuario" : selectedUsers.length + " usuarios"}
                    </div>
                </div>

                <div className="py-2 px-3 rounded-md border border-zinc-300">
                    {users.filter((u) => selectedUsers.includes(u.id)).map((u, index) => (
                        <div key={u.id} className={`flex flex-row w-full justify-between items-center ${index !== selectedUsers.length - 1 && "border-b border-zinc-300 pb-2"}`}>
                            <div className="flex flex-col">
                                <p className="text-lg">{u.username}</p>
                                <p className="text-sm">{u.email}</p>
                            </div>
                            <button onClick={()=>{setSelectedUser(u); setIsUnassignOpen(true)}} disabled={loading} className="hover:bg-red-500/30 transition-all p-2 rounded-lg cursor-pointer disabled:cursor-not-allowed">
                                <UserMinus color="red" />
                            </button>
                        </div>
                    ))}
                </div>

                <button disabled={loading} onClick={() => setIsAssignUsersOpen(true)} className="disabled:cursor-not-allowed p-2 items-center justify-center mt-1 flex flex-row gap-1 border border-zinc-300 rounded-md hover:bg-zinc-200 cursor-pointer transition-all">
                    <UserPlus />
                    <p>Agregar Usuarios</p>
                </button>
            </div>
            {selectedUser &&
                <UnassignUser open={isUnassignOpen} setOpen={setIsUnassignOpen} userRole={userRole} user={selectedUser} reload={fetchUsers} />
            }
            <AssignUsersToRole open={isAssignUsersOpen} setOpen={setIsAssignUsersOpen} userRole={userRole} users={users.filter((u) => !selectedUsers.includes(u.id))} reload={fetchUsers} />
        </>
    )
}

export default UserRoleManageUsers