import TopNavBar from '../public/TopNavBar'
import {Calendar, Hospital} from 'lucide-react'

const options = [
  {
    name: "Cuartos",
    path: "cuartos",
    permission: "Rooms.Read",
    icon: Hospital
  },
  {
    name: "Agenda",
    path: "calendario",
    permission: "Events.Read",
    icon: Calendar
  }
]

const basePath = "/admin/agenda/"


function ScheduleNavBar({selected}:{selected:string}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected}/>
  )
}

export default ScheduleNavBar