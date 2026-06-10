import { type RefObject } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const common = 'pointer-events-none select-none ';

const bodyStyling = 'flex flex-row darker rounded-md p-1 space-x-1 ring-1 ring-zinc-800 ';
const colStyling = 'flex flex-col w-full h-full ';
const rowStyling = 'flex flex-row w-full h-4 items-center '
const entryStyling = 'flex flex-row w-full h-5 pl-2 py-1 rounded-sm items-center cursor-pointer pointer-events-auto hover:bg-zinc-600 ';
const pStyling = 'flex w-full h-full whitest text-xs items-center px-1 ' +common;
const hintStyling = 'flex text-right h-full gray text-xs items-center px-1 ' +common;

const selectedStyling = (option:string, selectedOption:string):string => {
    return entryStyling +(option===selectedOption? 'bg-blue-400' : 'hover:bg-zinc-600');
};

function Search({ value, onValueSet, ref }:{
    value:string|null,
    onValueSet:(value:string) => void,
    ref?:RefObject<HTMLElement|null>
}):React.JSX.Element {
    return (
        <div className='flex flex-row darker w-full h-6 rounded-full ring-1 ring-zinc-800 overflow-hidden p-[4px] px-2'>
            <MagnifyingGlassIcon className='flex h-full'/>

            <div className='w-1' />
            <input className='w-full px-2'
                value={value ?? ''}
                style={{
                    caretColor: 'white'
                }}
                ref={ref}
                onChange={(e) => {
                    onValueSet(e.target.value);
                }}
            />
        </div>
    )
};

export {
    bodyStyling, colStyling, rowStyling, entryStyling, pStyling, hintStyling,
    selectedStyling,
    Search
};