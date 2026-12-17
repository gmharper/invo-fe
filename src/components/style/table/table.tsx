import { memo, useEffect, useState } from "react";

// COMPONENTS
import { TableSortBar, TableCell } from ".";

// STATE
import { type StoredTable, type Column, type Row } from "@/schema/table/tableSchema";
import { useMenusStore, useTablesStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setRow, setColumn } = useTablesStore.getState();

interface ResizingProps {
    type: 'row'|'column',
    idx: number
};

const Table = memo(function Table({ table, readOnly=false, styling='' }:{ table:StoredTable, readOnly?:boolean, styling?:string }) {
    if (!table || !table._id || !table.props || !table.entries || !table.columns || !table.cells) return <></>;

    const props = table.props;
    const rows = table.rows;
    const columns = table.columns;
    const cells = table.cells;
    const entries = table.entries;

    const maxRow:number = table.entries.length;
    //const maxCol:number = table.columns.length;

    //const [filteredEntries, setFilteredEntries] = useState<Array<any>>([...entries]);

    const sort:number|null = props.sort
    const sortDirection:string|null = props.sort_direction;

    const [selecting, setSelecting] = useState<boolean>(false);
    const [editing, setEditing] = useState<string|null>(null);
    const [resizing, setResizing] = useState<ResizingProps|null>(null);
    const [selected, setSelected] = useState<Set<string>>(new Set());

    const [colWidths, setColWidths] = useState<Array<number|undefined>>(columns? columns.map((column:Column) => (column && column.width && !(isNaN(column.width)))? column.width : 100) : []);
    const [rowHeights, setRowHeights] = useState<Array<number|undefined>>(rows? rows.map((row:Row) => (row && row.height && !(isNaN(row.height)))? row.height : 25) : []);

    useEffect(() => {
        const onPointerUp = () => {
            setSelecting(false);
        };

        if (selecting) window.addEventListener('pointerup', onPointerUp);
        else window.removeEventListener('pointerup', onPointerUp);

        return (() => {
            window.removeEventListener('pointerup', onPointerUp);
        });
    }, [selecting]);

    useEffect(() => {
        const onPointerDown = () => {
            setEditing(null);
        };

        if (editing) window.addEventListener('pointerDown', onPointerDown);
        else window.removeEventListener('pointerDown', onPointerDown);

        return (() => {
            window.removeEventListener('pointerDown', onPointerDown);
        });
    }, [editing]);

    const [startMousePos, setStartMousePos] = useState(0);
    useEffect(() => {
        const onPointerMove = (e:any) => {
            if (!resizing || isNaN(resizing.idx) || resizing.idx < 0) return;
            const { idx, type } = resizing
            
            if (type==='row') {
                if (!rowHeights || idx >= rowHeights.length) return;
                const dy = e.clientY - startMousePos;
                
                const newRowHeights = [...rowHeights];
                const rowHeight = rowHeights[idx];
                if (!rowHeight) return;
                
                newRowHeights[idx] = rowHeight +dy;
                setRowHeights(newRowHeights);
            }
            
            else if (type==='column') {
                if (!colWidths || idx >= colWidths.length) return;
                const dx = e.clientX - startMousePos;
                
                const newColWidths = [...colWidths];
                const colWidth = colWidths[idx];
                if (!colWidth) return;

                newColWidths[idx] = colWidth +dx;
                setColWidths(newColWidths);
            };
        };

        const onPointerUp = () => {
            if (!resizing) return;

            const { idx, type } = resizing
            setResizing(null);
            if (!idx || isNaN(idx) || idx < 0) return;
            if (!table || !table._id) return;

            if (type==='row') {
                const newHeight = rowHeights[idx];
                setRow(table._id, idx, { height:newHeight });
            }

            else if (type==='column') {
                const newWidth = colWidths[idx];
                setColumn(table._id, idx, { width:newWidth });
            };
        };

        if (resizing) { 
            setSelecting(false);
            setEditing(null);

            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
        }
        else { 
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        }

        return (() => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        });
    }, [resizing]);

    // UNHANDLED INPUTS
    useEffect(() => {
        const onKeyPress = (e:KeyboardEvent) => {
            if (e.ctrlKey) switch (e.key) {
                case 'a':
                case 'A':
                case 'c':
                    if (!table.props?.focused_cell) return;
                    break;
                case 'C':
                    if (!table.props?.focused_cell) return;
                    break;
                case 'v':
                    if (!table.props?.focused_cell) return;
                    break;
                case 'V':
                    if (!table.props?.focused_cell) return;
            }

            else switch (e.key) {
                case 'Delete':
                    if (table.props && table.props.focused_cell) {
                        // const inputEl:HTMLInputElement|null = document.getElementById(focused +"_input");
                        // if (!inputEl) return;

                        // inputEl.value = '';
                    };
            };
        };

        window.addEventListener('keydown', onKeyPress, { capture: true });

        return (() => {
            window.removeEventListener('keydown', onKeyPress);
        })
    }, []);

    return (
        <div className={'ignore flex flex-col h-full divide-y-1 divide-zinc-900 ring-1 ring-zinc-900 rounded-md overflow-x-scroll ' +styling}>
            { /* SORT BAR */ }
            <TableSortBar 
                tableId={table._id} 
                sort={sort} 
                sortDirection={sortDirection} 
                columns={columns}
                // @ts-ignore
                columnWidths={colWidths} 
                maxRow={maxRow} 
                setResizing={setResizing} 
                setStartMousePos={setStartMousePos} 
            />

            <div className='flex flex-col w-full h-full divide-y-1 divide-zinc-900 overflow-y-scroll'>
            {
                (cells.length > 0) && cells.map((_cell:any, rowIdx:number) => {
                    return (
                        <div className='flex flex-row divide-x-1 divide-zinc-900'
                            style={{
                                height: (rowHeights[rowIdx]) ?? 25
                            }}
                        >
                            <div className='flex flex-col w-16 h-full'
                                onClick={() => {
                                    // SELECT ROW
                                    const length = columns.length;
                                    const newSelected = new Set(selected);

                                    for (let i=0; i<length; i++) {
                                        const index:string = rowIdx +"|" +i;
                                        newSelected.add(index);
                                    };

                                    setSelected(newSelected);
                                }}
                                onContextMenu={(e:any) => {
                                    e.preventDefault();
                                    e.stopPropagation();

                                    toggleMenu('rowContext', { el:e.currentTarget, props: { id:table._id, idx:rowIdx } });
                                }}
                            >
                                <p className='text flex w-full h-full text-xs justify-center items-center px-1 truncate select-none'>{ rowIdx }</p>
                                { /* RESIZER */ }
                                <div className='flex w-full h-1 bg-transparent' 
                                    style={{
                                        cursor: 'row-resize'
                                    }}
                                    onPointerDown={(e:any) => {
                                        e.preventDefault();
                                        e.stopPropagation();

                                        setStartMousePos(e.clientY);
                                        setResizing({ type:'row', idx:rowIdx });
                                    }}
                                    onDoubleClick={(e:any) => {
                                        e.preventDefault();
                                        e.stopPropagation();

                                        const newRowHeights = rowHeights
                                        newRowHeights[rowIdx] = 25;

                                        setRowHeights(newRowHeights);
                                    }}
                                />
                            </div>
                        {
                            columns.map((_column:any, colIdx:number) => {
                                const entry = entries[rowIdx][colIdx];

                                return (
                                    <TableCell 
                                        // @ts-ignore
                                        tableId={table._id}
                                        props={props} 
                                        cell={cells[rowIdx][colIdx]} 
                                        entry={entry}
                                        rowIdx={rowIdx} 
                                        colIdx={colIdx}
                                        editing={editing}
                                        setEditing={setEditing}
                                        selecting={selecting}
                                        setSelecting={setSelecting}
                                        width={colWidths[colIdx] ?? 80}
                                    />
                                )
                            })
                        }
                        </div>
                    )
                })
            }
            </div>
        </div>
    )
});

export default Table;