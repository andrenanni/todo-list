function TaskStats({totalTasks, totalComplet}){
    return (
        <div>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 font-bold text-[#123052]">
                <div className="flex justify-center bg-white shadow-sm items-center min-h-15 rounded-2xl"><p>Total: {totalTasks}</p></div>
                <div className="flex justify-center bg-white shadow-sm items-center min-h-15 rounded-2xl"><p>Pendentes: {totalTasks-totalComplet}</p></div>
                <div className="flex justify-center bg-white shadow-sm items-center min-h-15 rounded-2xl sm:col-span-2 md:col-span-1"><p>Concluídas: {totalComplet}</p></div>
            </div>
        </div>
    )
}

export default TaskStats;