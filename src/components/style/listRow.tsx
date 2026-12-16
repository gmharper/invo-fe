// IMPORTS
import { useState } from "react"

// COMPONENTS
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline"

// TYPES
type ListRowProps = {
    text:string,
    children: Array<React.JSX.Element>,
    object?:any,
    width?:string,
    height?:string
}

function ListRow({ text, children=[], object={}, width='min-w-24 w-24 ', height='min-h-6 h-6 ' }:ListRowProps):React.JSX.Element {
    const [expanded, setExpanded] = useState(false)

    return (
        <div className='flex flex-col w-full space-y-1 px-4'>
            <div className={'flex flex-row w-full space-x-2 items-start ' +(height)}>
                <div className={'flex h-6 bg-zinc-300 rounded-md items-center justify-center border-1 border-gray-500 ' +(width)}>
                    <p className={'text-gray-700 text-xs font-bold'}>{ text }</p>
                </div>

                { children.map((child:React.JSX.Element) => {
                    return child
                })}

        { (object && Object.keys(object).length>0)?
            expanded?
            <button className='bg-white w-8' onClick={() => { setExpanded(false)}}>
                <ChevronDownIcon className='text-black'/>
            </button> :

            <button className='bg-white w-8' onClick={() => { setExpanded(true) }}>
                <ChevronRightIcon className='text-black'/>
            </button>
            : <></>
        }

        </div>

        { (object && Object.keys(object).length>0 && expanded)?
            <div className='flex flex-col max-h-64'>
            { Object.keys(object).map((key:string, i:number) =>
                <div className={'flex flex-row w-full h-6 ml-8 space-x-2 items-center ' +(height) +(i%2===0? 'bg-zinc-700' : 'bg-zinc-800')}>
                    <div className={'flex h-full items-center justify-center ' +(width)}>
                        <p className={'text-black text-xs font-bold'}>{ key }</p>
                    </div>

                    <div className={'flex-1 h-full items-center justify-left ' +(width)}>
                        <p className={'text-black text-xs font-bold text-left align-middle'}>{ String(object[key]) }</p>
                    </div>
                </div>

            )}
            </div>
            : <></>
        }
        </div>
    )
}

export default ListRow