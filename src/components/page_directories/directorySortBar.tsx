import { memo, type Dispatch, type SetStateAction } from "react";

// STATE
import { type Entry } from "@/state";
import { ArrowDropDown } from "@mui/icons-material";

const DirectorySortBar = memo(function InventoriesSortBar({ entries, entryWidths, sort, sortDirection, setSort, setResizing, setPreviousMouse }:{ 
    entries:Array<Entry>,
    entryWidths:Array<number>
    sort:string,
    sortDirection:string,
    setSort:(id:string) => void,
    setResizing:Dispatch<SetStateAction<number|null>>,
    setPreviousMouse:Dispatch<SetStateAction<number|null>>
}) {
    return (
        <div className={'flex flex-row min-h-7 h-7 divide-x-1 divide-zinc-700 border-b-1'}>
            <div className='flex min-w-[28px] w-[28px] h-full' />
        {
            entries.map((entry:Entry, idx:number) => {
                const width:number = entryWidths[idx] ?? 16;

                return (
                    <div className={'flex flex-row h-full items-center cursor-pointer ' +(entry.id==='name' && 'flex-grow')}
                        style={{ 
                            width: width,
                            minWidth: width,
                            maxWidth: '100%'
                        }}
                        onClick={() => {
                            setSort(entry.id);
                        }}
                    >
                        <p className='text flex w-full h-full text-xs font-bold px-1 truncate items-center select-none'>{ entry.name }</p>

                        { sort===entry.id? sortDirection==='ascending'? <ArrowDropDown className='-scale-100'/> : <ArrowDropDown className='' /> : <></> }

                        <div className='flex w-2 h-full bg-white'
                            style={{ cursor:'col-resize' }}
                            onPointerDown={(e:any) => { 
                                e.stopPropagation();
                                setPreviousMouse(e.clientX);
                                setResizing(idx);
                            }}
                            onPointerUp={(e:any) => {
                                e.stopPropagation();
                                setPreviousMouse(null);
                                setResizing(null);
                            }}
                            onClick={(e:any) => { e.stopPropagation(); }}
                            onDoubleClick={(e:any) => {
                                e.preventDefault();
                                e.stopPropagation();
                            }}
                        />
                    </div>
                )
            })
        }
            <div className='flex min-w-[15px] w-[15px] h-full' />
        </div>
    )
});

export default DirectorySortBar;