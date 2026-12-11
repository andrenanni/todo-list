import { useState } from "react";

function TaskForm({ onAddTask }){
    
    const [task, setTask] = useState("") // State do input
    const [error, setError] = useState("")

    function handleSubmit(e){
        if (!task.trim()){ // Verifica se o usuario tentou adicionar sem digitar texto ou apenas com espaços
        setError("Digite uma tarefa antes de adicionar!")
        e.preventDefault(); // Impede que o navegador recarrege a pagina quando o formulario for enviado
        return;
    }
        e.preventDefault(); // Impede que o navegador recarrege a pagina quando o formulario for enviado
        onAddTask(task) // Passando para props o argumente de task
        setTask("")
    }

    return (
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <h3 className="text-[#123052] font-medium">Adicionar tarefa</h3>
            <input className="border border-[#E2E2E2] rounded-lg p-2 pl-4 focus:outline-none focus:border-[#E2E2E2] focus:ring-1 focus:ring-[#E2E2E2] placeholder:text-[#7C7C7C]" type="text" value={task} onChange={(e) => {setTask(e.target.value); setError("")}} placeholder="Digite uma nova tarefa..."></input>
            {error && <p className="text-red-500">{error}</p> }
            <button className="bg-[#174070] hover:bg-[#13355b] active:bg-[#123052] text-white font-semibold rounded-lg p-2 cursor-pointer" type="submit">+ Adicionar tarefa</button>
        </form>
    )
}

export default TaskForm;