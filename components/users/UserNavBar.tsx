import TopNavBar from '../public/TopNavBar'
import {UserLock, UserPen} from 'lucide-react'

const options = [
  {
    name: "Usuarios",
    path: "usuarios",
    permission: "Users.Read",
    icon: UserPen
  },
  {
    name: "Roles de Usuario",
    path: "roles",
    permission: "UserRoles.Read",
    icon: UserLock
  }
]

const basePath = "/admin/usuarios/"


function UserNavBar({selected}:{selected:string}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected}/>
  )
}

export default UserNavBar