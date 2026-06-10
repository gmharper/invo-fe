import type { Dispatch, SetStateAction } from "react"

type ButtonProps = {
    id:string,
    text:string,
    selected:string,
    setSelected:Dispatch<SetStateAction<string>>
}

function TabButton({ id, text, selected, setSelected }:ButtonProps) {
    return (
        <div className='flex flex-col min-w-20 h-full rounded-md space-y-1 justify-end items-center cursor-pointer select-none'
            onClick={() => { setSelected(id) }}
        >   
            <div className={'' +((selected===id)? 'rounded-full ring-1 ring-gray-500 px-3' : 'px-3')}>
                <p className='white text-sm align-middle select-none'>{ text }</p>
            </div>

            { (selected===id)?
                <div className='w-4 h-1 bg-sky-500 rounded-full' />
                : <></>
            }
        </div>
    )
}

export default TabButton