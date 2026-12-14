import React from 'react'
import TopNavBar from '../public/TopNavBar'
import { Activity, Combine, Hospital, ListCheck, Syringe } from 'lucide-react'
import { AuthenticatedUser } from '@/lib/types'

const options = [
  {
    name: "Procedimientos",
    path: "procedimientos",
    permission: "Procedures.Read",
    icon: Activity
  },
  {
    name: "Anestesias",
    path: "anestesia",
    permission: "Anesthesias.Read",
    icon: Syringe
  },
  {
    name: "Estancias",
    path: "estancia",
    permission: "Stays.Read",
    icon: Hospital
  },
  {
    name: "Conceptos",
    path: "conceptos",
    permission: "Categories.Read",
    icon: ListCheck
  },
  {
    name: "Configuraciones",
    path: "configuraciones",
    permission: "Configurations.Read",
    icon: Combine
  }
]

const basePath = "/admin/configuraciones/"


function NavBarConfig({selected,session}:{selected:string,session:AuthenticatedUser}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected} session={session}/>
  )
}

export default NavBarConfig