import React from 'react'
import { useForm } from 'react-hook-form'
function Addtask({addnewTask}) {
    const {register,handleSubmit,reset}=useForm();
const  onFormSubmit=(taskObj)=>{
    console.log(taskObj)
    addnewTask(taskObj)
    reset()
}
  return (
    <div><h1>Addtask</h1>
    <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className='mb-3'>
             <input className='border-2' type="text" placeholder='enter task ' {...register("taskName",{})}/>
        </div>
        <button className='bg-amber-200'>submit</button>
    </form>

    </div>
  )
}

export default Addtask