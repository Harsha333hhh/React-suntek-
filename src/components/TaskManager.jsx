import React from 'react'
import TasksCount from './TasksCount'
import Taskslist from './Taskslist'
import Addtask from './Addtask'
import { useState } from 'react'
function TaskManager() {
    let [tasks,setTasks]=useState([])

    const addnewTask=(taskObj)=>{
        setTasks([...tasks,taskObj])
    }

  return (
    <div className='text-4xl mb-10'>
        <h1>TaskManager</h1>
        <div className='flex justify-around'>
            <Addtask addnewTask={addnewTask}/>
            <TasksCount tasks={tasks}/>
            <Taskslist tasks={tasks}/>
        </div>
        </div>
  )
}

export default TaskManager