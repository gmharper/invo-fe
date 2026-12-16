import type { Dispatch, SetStateAction } from "react";

function TabButton({ id, text='', selected, setSelected }:{
    id:string|null,
    text?:string,
    selected:string|null,
    setSelected:(id:string|null) => void
}) {
    return (
        <div className='flex flex-col min-w-20 h-full rounded-md space-y-1 justify-end items-center cursor-pointer select-none'
            onClick={() => { setSelected(id) }}
        >   
            <div className={' ' +((selected===id)? 'panel2 rounded-full ring-1 px-3' : 'px-3')}>
                <p className='text text-sm align-middle select-none'>{ text }</p>
            </div>

            { (selected===id)?
                <div className='w-4 h-1 bg-sky-500 rounded-full' />
                : <></>
            }
        </div>
    )
};

export default TabButton;