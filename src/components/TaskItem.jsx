import { Trash, Pencil, PencilOff } from "lucide-react";
import { useState } from "react";
import { Check, X } from 'lucide-react';

function TaskItem({task, onToggleTask, onDeleteTask, EditTaskId, isEditing, onEditTask, setIsEditing, handleCancel}){

const [edit, setEdit] = useState(task.title)

// passa para o App o novo titulo e o ID da tarefa editada
function editTask(e){
    e.preventDefault();
    onEditTask(edit, task.id)
    setIsEditing(false)
}

// chama função no TaskList e retorna o state do edit para o anterior
function cancel(){
    handleCancel()
    setEdit(task.title)
}

console.log(task)

    return (
        <div>
            {isEditing ? 
                <form className="flex justify-between gap-3 w-full" onSubmit={editTask}>
                    <input className="w-full border rounded-lg p-2 pl-4 focus:outline-none focus:border-[#E2E2E2] focus:ring-[#E2E2E2] placeholder:text-[#7C7C7C]" type="text" value={edit} onChange={(e) => setEdit(e.target.value)}></input>
                    <button className=" cursor-pointer text-[#174070]" type="submit"><Check /></button>
                    <button className=" cursor-pointer text-red-500" type="button" onClick={cancel}><X /></button>
                </form> : 
                <div className="flex justify-between border-b-2 border-[#E2E2E2] p-2 last:border-b-0">
                    <div className="flex items-center gap-2">
                        <input className="h-5 w-5 appearance-none rounded-full border-2 border-[#E2E2E2] checked:border-[#4DB173] checked:bg-[#4DB173] cursor-pointer" type="checkbox" onChange={() => onToggleTask(task.id)}/>
                        {task.completed ? (<p className="line-through text-[#4DB173]">{task.title}</p>) : (<p>{task.title}</p>)}
                    </div>
            
                    <div className="flex items-center gap-2">
                        {task.completed ? (<PencilOff className="text-gray-300" size={20}/>) : (<Pencil className="cursor-pointer" size={20} onClick={() => EditTaskId(task.id)} />) }
                        <Trash className="cursor-pointer text-red-500" size={20} onClick={() => onDeleteTask(task.id)}/>
                    </div>
                </div>
            }
        </div>
    )
}

export default TaskItem;