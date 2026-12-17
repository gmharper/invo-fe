import { memo, type Dispatch, type SetStateAction } from "react";

import getVirtualElement from "@/scripts/utility/getVirtualElement";

import type { TableProps, Cell } from "@/schema/table/tableSchema";

// STATE
import { useMenusStore, useTablesStore } from "@/state";
import numberToLetter from "@/scripts/utility/numberToLetter";
const { toggleMenu } = useMenusStore.getState();
const { setProp, setEntry } = useTablesStore.getState();

const TableCell = memo(function TableCell({ tableId, props, cell, entry, rowIdx, colIdx, editing, setEditing, selecting, setSelecting, width='80px' }:{ 
    tableId:string,
    props:TableProps,
    cell:Cell,
    entry:any,
    rowIdx:number,
    colIdx:number,
    editing:string|null, 
    setEditing:Dispatch<SetStateAction<string|null>>,
    selecting:boolean,
    setSelecting:Dispatch<SetStateAction<boolean>>,
    width?:string|number
}) {
    const index:string = numberToLetter(colIdx +1) + rowIdx;

    return (
        <div className={'flex min-h-full h-full '
            +(props?.focused_cell===index && 'ring-3 ')}
            style={{
                minWidth: 16,
                width: width ?? 100,
                backgroundColor: props?.selected.has(index)? 'gray' : 'transparent',
                // @ts-ignore
                "--tw-ring-color": 'white'
            }}
            onPointerDown={() => {
                setEditing(null);
                setSelecting(true);

                setProp(tableId, { selected: new Set() });
            }}
            onPointerUp={(e:any) => {
                e.stopPropagation();

                setSelecting(false);
                setProp(tableId, { focused_cell:index });
            }}
            onPointerOver={() => {
                if (selecting) {

                };
            }}
            onContextMenu={(e:any) => {
                e.preventDefault();
                setEditing(null);

                const mouse = getVirtualElement(e.clientX, e.clientY);

                toggleMenu('cellContext', { el:mouse });
            }}
            onDoubleClick={(e:any) => {
                e.preventDefault();
                
                setEditing(index);
            }}
        >
            <input className='flex w-full h-full text-xs truncate px-1 select-none'
                style={{
                    backgroundColor: cell.cell_color,
                    color: cell.font_color,
                    fontSize: cell.text_size ?? 11,
                    fontWeight: cell.bold? 'bold' : 'normal',
                    fontStyle: cell.italic? 'italic' : 'normal',
                    textDecorationLine: (cell.underline && cell.linethrough)? 'underline line-through' : cell.underline? 'underline' : cell.linethrough? 'line-through' : '',
                    // @ts-ignore
                    textAlign: ["left", "center", "right"].includes(cell.horizontal_align)? cell.horizontal_align : 'left',
                    pointerEvents: editing===index? 'auto' : 'none'
                }}
                readOnly={!(editing===index)}
                value={String(entry)}
                onChange={(e:any) => {
                    setEntry(tableId, rowIdx, colIdx, e.target.value);
                }}
                onDoubleClick={(e:any) => {
                    e.preventDefault();
                }}
            />
        </div>
    )
});

export default TableCell;