import Header from './components/Header'
import TaskStats from './components/TaskStats'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import AddedTask from './components/AddedTask'
import { useEffect, useState } from 'react'

function App() {

const [tasks, setTasks] = useState(reloadTasks);

// Recebe a tarefa cria um ID que nunca se repete, mantem o que já estava la e adiciona uma nova tarefa.
function handleAddTask(task){
  const newTask = {
  id: crypto.randomUUID(),
  title: task,
  completed: false
};
  setTasks((prevTask) => [...prevTask, newTask])
}

// Altera o estado de completo da tarefa
function handleToggleTask(idTask){
  setTasks((prevTasks) => 
    prevTasks.map((task) => {
      if (task.id === idTask) {
        return {...task, completed: !task.completed};
      }
      return task;
    }))
}

// Exclui uma tarefa da lista
function handleDeleteTask(idTask){
  setTasks((prevTask) =>
    prevTask.filter((task) => task.id !== idTask
    ))
}

// Altera o titulo da tarefa na tela
function handleEditTask(edit, taskID){
  setTasks((prevTask) => prevTask.map((task) => {
    if (task.id === taskID){
      return {...task, title: edit}
    }
    return task;
  }))
}

// Salva no localStorage do navegador toda vez que tasks tiver alguma alteração
useEffect(() =>{
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

// Verifica se tem tarefas salvas no localStorage do navegador se tiver converte como array e mostra
function reloadTasks(){
  console.log(localStorage.getItem("tasks"));
  if (localStorage.getItem("tasks") != null){
    return(JSON.parse(localStorage.getItem("tasks")))
  } else {
    return [];
  }
}

// Conta quantas tarefas estão marcadas como completed
const completeTask = (tasks.filter((task) => task.completed === true).length)

  return (
    <div className='w-screen min-h-screen overflow-hidden flex items-center bg-[#EBEEF5] p-5'>
      <div className='flex flex-col gap-5 w-full max-w-5xl mx-auto px-4'>
        <Header/>
        <TaskStats totalTasks={tasks.length} totalComplet={completeTask}/>
        <div className='w-full flex flex-col p-5 gap-3 bg-white rounded-2xl '>
          <TaskForm onAddTask={handleAddTask}/>
          {tasks.length > 0 ? <TaskList newTask={tasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} onEditTask={handleEditTask}/> : <AddedTask/>} {/* Mensagem caso nenhuma tarefa exista */}
        </div>
        <h3 className='font-normal text-[#727272] text-[10px] text-center'>Developed and coded with ☕ by André Nanni – Creative Dev</h3>
      </div>
    </div>
  )
}

export default App
