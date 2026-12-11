import TaskItem from "./TaskItem";
import { useState } from "react";

function TaskList({newTask, onToggleTask, onDeleteTask, onEditTask}){

const [isEditing, setIsEditing] = useState(null)

//Guarda o ID da tarefa que foi clicada para ser editada
function editTask(id){
    setIsEditing(id)
}


function handleCancel(){
    setIsEditing(null)
}

    return (
        <div className="flex flex-col gap-3">
            <h3 className="text-[#123052] font-medium">Minhas tarefas</h3>
            <div className={`flex flex-col rounded-lg overflow-y-auto max-h-50 ${isEditing ? "border-0" : "border-2 border-[#E2E2E2]"}`}>
                {newTask.map((task) => (<TaskItem key={task.id} task={task} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} EditTaskId={editTask} isEditing={isEditing === task.id} setIsEditing={setIsEditing} onEditTask={onEditTask} handleCancel={handleCancel}/>))}
            </div>
        </div>
    )
}

export default TaskList;