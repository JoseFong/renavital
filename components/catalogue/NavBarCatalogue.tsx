import React from 'react'
import TopNavBar from '../public/TopNavBar'
import {Cross, GraduationCap, List, Package } from 'lucide-react'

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


function NavBarCatalogue({selected}:{selected:string}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected}/>
  )
}

export default NavBarCatalogue