import { deactivateSession, getSessionByToken } from "@/controllers/sessionController";
import { AuthenticatedUser } from "@/lib/types";
import { cookies } from "next/headers";
import { permissionPages } from "@/lib/permissions";

export async function getUserSession(permissions:string[]) {
    const cookieStore = await cookies()
    const cookie = cookieStore.get("sessionTokenRV")
    if (!cookie) return null

    const session = await getSessionByToken(cookie.value)
    if (!session) return null
    if (!session.user.userRole) return null
    if (!session.user.active) return null
    if (session.user.pendingPasswordSetup) return null

    const now = new Date()

    if(now>=session.expiresAt){
        await deactivateSession(session.id)
        return null
    }

    let valid = false
    permissions.forEach((p)=>{
        if(session.user.userRole?.permissions.includes(p)) valid = true
    })

    if(!valid) return null

    const authenticatedUser: AuthenticatedUser = {
        id: session.user.id,
        username: session.user.username,
        doctorId: session.user.doctorId,
        email: session.user.email,
        role: {
            name: session.user.userRole.name,
            permissions: session.user.userRole.permissions
        }
    }

    return authenticatedUser
}

export async function getUserDefaultPage() {
    const cookieStore = await cookies()
    const cookie = cookieStore.get("sessionTokenRV")
    if (!cookie) return null

    const session = await getSessionByToken(cookie.value)
    if (!session) return null
    if (!session.user.userRole) return null
    if (!session.user.active) return null
    if (session.user.pendingPasswordSetup) return null

    const now = new Date()

    if(now>=session.expiresAt){
        await deactivateSession(session.id)
        return null
    }

    const filteredPermissions = session.user.userRole.permissions.filter((p)=>p.includes(".Read"))
    if(!filteredPermissions) return null
    const parts = filteredPermissions[0].split(".")
    const entity = parts[0]
    const foundEntity = permissionPages.find((p)=>p.permission===entity)
    if(!foundEntity) return null
    return foundEntity.page
}