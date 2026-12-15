"use client"
import { AuthenticatedUser } from '@/lib/types'
import TopNavBar from '../public/TopNavBar'
import {CircleQuestionMark} from 'lucide-react'

const options = [
  {
    name: "Ayuda",
    path: "ayuda",
    permission: "General",
    icon: CircleQuestionMark
  }
]

const basePath = "/admin/personas/"


function HelpNavBar({selected,session}:{selected:string,session:AuthenticatedUser}) {
  return (
    <TopNavBar options={options} basePath={basePath} selected={selected} session={session}/>
  )
}

export default HelpNavBar