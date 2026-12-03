"use client"
import UndoCreate from '@/components/public/UndoCreate'
import { useState } from 'react'

function page() {
    const [showToast,setShowToast] = useState(false)

    function action(){
        alert("a")
    }

    return (
        <div className='flex p-5 flex-col gap-1'>
            <button className='text-start' onClick={()=>setShowToast(true)}>show</button>
            <UndoCreate title='Paciente creado exitosamente.' action={action} open={showToast} setOpen={setShowToast}/>
        </div>
    )
}

export default page