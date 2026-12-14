import { AuthenticatedUser } from '@/lib/types'
import TopNavBar from '../public/TopNavBar'
import {PersonStanding, Stethoscope } from 'lucide-react'

const options = [
  {
    name: "Pacientes",
    path: "pacientes",
    permission: "Patients.Read",
    icon: PersonStanding
  },
  {
    name: "Médicos",
    path: "medicos",
    permission: "Doctors.Read",
    icon: Stethoscope
  }
]

const basePath = "/admin/personas/"


function PersonsNavBar({selected,session}:{selected:string,session:AuthenticatedUser}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected} session={session}/>
  )
}

export default PersonsNavBar