import TopNavBar from '../public/TopNavBar'
import {BadgePercent} from 'lucide-react'

const options = [
  {
    name: "Códigos de Descuento",
    path: "codigos",
    permission: "Codes.Read",
    icon: BadgePercent
  }
]

const basePath = "/admin/codigos/"


function CodesNavBar({selected}:{selected:string}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected}/>
  )
}

export default CodesNavBar