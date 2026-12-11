import { CalendarPlus2 } from 'lucide-react';

function Header(){
    return (
        <div className="flex flex-col items-center">
            <div className='flex items-center gap-2 text-[#123052] font-bold text-4xl'><CalendarPlus2 size={30}/><h1>To-do List</h1></div>
            <div className='text-[#727272] text-xs'><p></p>Organize seu dia de forma simples</div>
        </div>
    )
}

export default Header;