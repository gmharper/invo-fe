import { memo, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { type Column } from "@/schema/table/tableSchema";

import numberToLetter from "@/scripts/utility/numberToLetter";
import getVirtualElement from "@/scripts/utility/getVirtualElement";

// COMPONENTS
import { ArrowDropDown, ArrowDropUp } from "@mui/icons-material";

// STATE
import { useMenusStore, useTablesStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setProp, setColumn } = useTablesStore.getState();


const TableSortBar = memo(function TableSortBar({ tableId, sort, sortDirection, columns, columnWidths, maxRow, setResizing, setStartMousePos }:{ 
    tableId:string|null,
    sort:number|null,
    sortDirection:string|null,
    columns:Array<Column>, 
    columnWidths:Array<number>,
    maxRow:number,
    setResizing:Dispatch<SetStateAction<any>>,
    setStartMousePos:Dispatch<SetStateAction<number>>
}) {
    const [selecting, setSelecting] = useState<boolean>(false);
    const [editing, setEditing] = useState<string|null>(null);
    
    function setSort(idx:number) {
        if (!tableId) return;
        
        if (sort===idx) {
            if (sortDirection==='ascending') { 
                setProp(tableId, { sort_direction:'descending' });
                return;
            }
            else { 
                setProp(tableId, { sort_direction:'ascending' });
                return;
            };
        } else {
            setProp(tableId, { sort:idx });
        };
    };
    
    if (!tableId) return <></>

    return (
        <div className='flex flex-row h-12 divide-x-1 divide-zinc-700'>
                <div className='flex w-16 h-full' />
            {
                [...columns].map((column:any, idx:number) => {
                    const tag = numberToLetter(idx +1);
                    const width = columnWidths[idx];

                    return (
                        <div className={'flex flex-row h-full items-center divide-y-1 '}
                            style={{
                                minWidth: 16,
                                width: width ?? 80
                            }}
                            onPointerDown={() => {
                                setEditing(null);
                                setSelecting(true);
                            }}
                            onPointerUp={() => {
                                setSelecting(false);
                            }}
                            onClick={() => { 
                                const selectedArray = Array.from({ length: maxRow }, (_, i) => `${tag}${i}`);
                                const newSelected = new Set(selectedArray);

                                setProp(tableId, { selected: newSelected });
                            }}
                            onContextMenu={(e:any) => {
                                e.preventDefault();

                                const mouse = getVirtualElement(e.clientX, e.clientY);
                                toggleMenu('columnContext', { el:mouse });
                            }}
                            onDoubleClick={(e:any) => {
                                e.preventDefault();
                                setEditing(tag);
                            }}
                        >
                            <div className='flex flex-col w-full h-10'>
                                <p className='gray flex w-full h-1/2 text-xs justify-center items-center select-none'>{ tag }</p>

                                <div className='flex flex-row w-full h-1/2'>
                                    <input className='flex w-full h-full text-xs px-1 justify-center items-center truncate select-none'
                                        style={{
                                            pointerEvents: (editing===tag)? 'auto' : 'none'
                                        }}
                                        value={column.id}
                                        readOnly={!(editing===tag)}
                                        onChange={() => {

                                        }}
                                        onContextMenu={(e:any) => {
                                            e.preventDefault();
                                        }}
                                    />
                                    <div className='flex-1'/>

                                    <div className='flex min-w-4 w-4 h-full rounded-xs items-center justify-center p-[0.5px] cursor-pointer hover:ring-1 group'
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                            setSort(column.id);
                                        }}
                                    >
                                        { (sort===column.id)? (sortDirection==='ascending')? 
                                            <ArrowDropUp className='flex max-w-full max-h-full items-center justify-center' /> 
                                            : <ArrowDropDown className='flex max-w-full max-h-full' /> 
                                            : <ArrowDropDown className='flex max-w-full max-h-full opacity-0 group-hover:opacity-100' />
                                        }
                                    </div>
                                </div>
                            </div>

                            { /* RESIZER */ }
                            <div className='flex min-w-2 w-2 h-full bg-transparent'
                                style={{
                                    cursor:'col-resize'
                                }}
                                onPointerDown={(e:any) => {
                                    e.preventDefault();
                                    e.stopPropagation();

                                    setStartMousePos(e.clientX);
                                    setResizing({ type:'column', idx:idx });
                                }}
                            />
                        </div>
                    )
                })
            }
            </div>
    )
});

export default TableSortBar;