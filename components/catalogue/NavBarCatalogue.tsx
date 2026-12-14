import React from 'react'
import TopNavBar from '../public/TopNavBar'
import {Cross, GraduationCap, List, Package } from 'lucide-react'
import { AuthenticatedUser } from '@/lib/types'

const options = [
  {
    name: "Productos",
    path: "productos",
    permission: "Products.Read",
    icon: Package
  },
  {
    name: "Clasificaciones",
    path: "clasificaciones",
    permission: "Classifications.Read",
    icon: List
  },
  {
    name: "Procedimientos Médicos",
    path: "procedimientos",
    permission: "MedicalProcedures.Read",
    icon: Cross
  },
  {
    name: "Especialidades",
    path: "especialidades",
    permission: "Specialties.Read",
    icon: GraduationCap
  }
]

const basePath = "/admin/catalogo/"


function NavBarCatalogue({selected,session}:{selected:string,session:AuthenticatedUser}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected} session={session}/>
  )
}

export default NavBarCatalogue