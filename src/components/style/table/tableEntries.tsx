import { memo, useEffect, useState } from "react";

import { primitiveTypes } from "@/types";

// COMPONENTS
import { ArrowDropDown, ArrowRight, DragIndicator } from "@mui/icons-material";
import { XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import type { Cell, Column } from "@/schema/table/tableSchema";
import { useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();


const TableEntries = memo(function TableEntries({ columns, cells }:{ columns:Array<Column>, cells:Array<Array<Cell>> }) {
    if (!cells || !Array.isArray(cells)) return <></>;

    const [grabbing, setGrabbing] = useState<{ type:string, idxFrom?:number }|null>(null);

    useEffect(() => {
        const onPointerUp = () => {
            document.body.style.cursor = "";
            setGrabbing(null);
        };

        if (grabbing) { 
            document.body.style.cursor = "grabbing";
            window.addEventListener('pointerup', onPointerUp);
        }
        else window.removeEventListener('pointerup', onPointerUp);

        return (() => {
            window.removeEventListener('pointerup', onPointerUp);
        });
    }, [grabbing]);

    function CellEntry({ rowIdx, colIdx, cell }:{ rowIdx:number, colIdx:number, cell:Cell }) {
        if (!cell) return <></>;

        const type:string = typeof(cell.value);

        return (
            <div className={'flex flex-row h-7 items-center ' +((colIdx%2 === 0)? 'list1' : 'list2')} >
                { /* ID */ }
                {
                    <input className='flex text-xs w-30 h-full items-center truncate select-none px-1'
                        value={(colIdx >= columns.length)? "" : columns[colIdx].id ?? ""}
                        onChange={() => {}}
                    />
                }

                { /* NAME */ }
                <input className='flex text-xs w-full h-full items-center truncate select-none px-1' 
                    type={type==='number'? 'number' : 'text'}
                    value={cell.value ?? ""}
                    onChange={() => {

                    }}
                    onClick={(e:any) => {
                        e.stopPropagation();
                    }}
                />

                { /* TYPE SELECTOR */ }
                {
                    type &&
                    <div className='panel2 flex min-w-24 w-24 h-full items-center ring-1 rounded-md cursor-pointer'
                        onClick={(e:any) => {
                            toggleMenu('primitiveTypes', { el:e.currentTarget });
                        }}
                    >
                        <p className='text flex w-full h-full text-xs items-center select-none px-2'>{ primitiveTypes[type].name ?? type }</p>
                        <div className='flex-1'/>
                        <ArrowDropDown />
                    </div>
                }

                { /* MOVE ENTRY */ }
                <div className='flex min-w-4 w-4 h-full items-center'
                    style={{
                        cursor: 'grab'
                    }}
                    onClick={(e:any) => {
                        e.stopPropagation();
                    }}
                    onPointerDown={(e:any) => {
                        e.stopPropagation();

                        //setGrabbing({ type:"cell", idxFrom:idx });
                    }}
                    onPointerUp={(e:any) => {
                        e.stopPropagation();
                        setGrabbing(null);
                    }}
                >
                    <DragIndicator className='gray flex max-h-4 items-center justify-center' />
                </div>
            </div>
        )
    };

    function RowEntry({ rowIdx, row, styling='' }:{ rowIdx:number, row:Array<Cell>, styling?:string }) {
        const [open, setOpen] = useState<boolean>(false);

        if (!row) return <></>;

        //const isArray:boolean = Array.isArray(row);
        const type:string = typeof(row);

        return (
            <div className='flex flex-col w-full max-w-200 items-center'>
                <div className={'flex flex-row w-full h-7 items-center ring-1 space-x-1 px-2 py-1 ' +styling}
                    onClick={() => {
                        if (type==='object') setOpen(!open);
                    }}
                >
                    { /* ID */ }
                    <p className='text flex w-30 h-full items-center truncate select-none px-1'>{ String(rowIdx) ?? "" }</p>

                    <div className='flex-1' />

                    { /* LENGTH */ }
                    { type==='object' && <p className='gray flex text-sm min-w-8 w-8 h-full items-center justify-end select-none'>{ row? "(" +(Array.isArray(row)? row.length : Object.keys(row).length) +")" : "" }</p>}
                    
                    { /* DELETE ROW */ }
                    <div className='flex min-w-4 w-4 h-full items-center'>
                        <XMarkIcon className='icon flex h-full items-center justify-center' />
                    </div>
                    
                    { /* ENTRY DROPDOWN ARROW */ }
                    <div className='flex min-w-4 w-4 h-full items-center'>
                        { type==='object' && (open? <ArrowDropDown className='icon flex h-full items-center justify-center'/> : <ArrowRight className='icon flex h-full items-center justify-center' />) }
                    </div>

                    { /* MOVE ENTRY */ }
                    <div className='flex min-w-4 w-4 h-full items-center'
                        style={{
                            cursor: 'grab'
                        }}
                        onClick={(e:any) => {
                            e.stopPropagation();
                        }}
                        onPointerDown={(e:any) => {
                            e.stopPropagation();

                            setGrabbing({ type:"row", idxFrom:rowIdx });
                        }}
                        onPointerUp={(e:any) => {
                            e.stopPropagation();
                            setGrabbing(null);
                        }}
                    >
                        <DragIndicator className='gray flex max-h-4 items-center justify-center' />
                    </div>
                </div>
                
                { /* ENTRY DROPDOWN */ }
                <div className='flex flex-col w-full pl-8'>
                { type==='object' && open && 
                    (
                        row.map((cell:any, idx:number) => 
                            <CellEntry 
                                rowIdx={rowIdx}
                                colIdx={idx} 
                                cell={cell} 
                            />
                        )
                    )
                }
                </div>
            </div>
        )
    };

    return (
        <div className='flex flex-col w-full h-160 space-y-2 overflow-y-scroll'>
            {
                cells.map((value:any, idx:number) => 
                    <RowEntry 
                        rowIdx={idx} 
                        row={value} 
                        styling={'rounded-md bg-zinc-800'} 
                    /> 
                )
            }
        </div>
    )
});

export default TableEntries;