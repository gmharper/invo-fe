import { memo } from "react";

import { splitCell, logClipboard, letterToNumber } from "@/scripts/utility";

// COMPONENTS
import { ItalicIcon, NumberedListIcon, StrikethroughIcon, TableCellsIcon, UnderlineIcon } from "@heroicons/react/24/outline";
import { AlignHorizontalLeft, ArrowDropDown, ContentCopy, ContentPaste, DataObject } from "@mui/icons-material";
import { Tooltip } from "react-tooltip";

// STATE
import { type Cell, type StoredTable } from "@/schema/table/tableSchema";
import { useMenusStore, useTablesStore } from "@/state";
const { setProp, setCell } = useTablesStore.getState();
const { toggleMenu } = useMenusStore.getState();

const buttonStyling = 'flex w-6 h-6 hover:ring-1 rounded-xs items-center justify-center cursor-pointer ';
const iconStyling = 'icon flex max-w-4 w-4 max-h-4 h-4 items-center ';

const TableOptionsBar = memo(function TableOptionsBar({ table }:{ 
    table:StoredTable, 
}) {
    const focusedCell:string|null|undefined = table.props?.focused_cell;

    const cellSplit = focusedCell? splitCell(focusedCell) : null;
    const cellIndeces = cellSplit? [letterToNumber(cellSplit[0]) -1, cellSplit[1]] : null;

    const cell:Cell|null = (table && table._id && cellIndeces)? useTablesStore().getCell(table._id, cellIndeces[1], cellIndeces[0]) : null;

    return (
        <div className='flex flex-row w-full h-6 max-h-6 space-x-2'>
            { /* SIZE */ }
            <div className='panel2 flex h-full ring-1 rounded-sm cursor-pointer'
                onClick={(e:any) => {
                    toggleMenu('sizeSelector', { el:e.currentTarget });
                }}
            >
                <p className='text text-xs flex w-full h-full items-center justify-center select-none px-2'>{ '100%' }</p>
                <div className='flex-1' />
                <ArrowDropDown className='icon flex w-4 h-4'/>
            </div>
            
            <div className='flex h-full ring-1 rounded-sm items-center px-2'>
                { /* COPY */ }
                <div className={buttonStyling}>
                    <ContentCopy className={iconStyling +'cursor-pointer'}/>
                </div>

                <p className='text flex w-3 h-full text-sm items-center justify-center'>|</p>
                
                { /* PASTE */ }
                <div className={buttonStyling}>
                    <ContentPaste className={iconStyling}/>
                </div>
            </div>

            { /* FONT */ }
            <div className='panel2 flex flex-row min-w-24 h-full ring-1 rounded-sm cursor-pointer'
                onClick={(e:any) => {
                    toggleMenu('fontSelector', { el:e.currentTarget });
                }}
            >
                <p className='text flex h-full text-sm items-center px-1 select-none truncate'>{ 'Arial' } </p>
                <div className='flex-1' />
                <ArrowDropDown className='flex w-4 h-4 items-center' />
            </div>

            { /* FONT STYLING */ }
            <div className={'panel2 flex h-full ring-1 rounded-sm items-center px-2 '}>
                { /* BOLD */ }
                <div className={buttonStyling +(cell?.bold? 'selected' : 'panel2 hovered')}
                    onClick={() => {
                        if (!table._id || !cell || !cellIndeces) return;

                        setCell(table._id, cellIndeces[1], cellIndeces[0], { bold:!cell.bold });
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={'Bold (Ctrl+B)'}
                >
                    <p className='text font-bold h-full items-center justify-center'>B</p>
                </div>

                { /* ITALIC */ }
                <div className={buttonStyling +(cell?.italic? 'selected' : 'panel2 hovered')}
                    onClick={() => {
                        if (!table._id || !cell || !cellIndeces) return;

                        setCell(table._id, cellIndeces[1], cellIndeces[0], { italic:!cell.italic });
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={'Italic (Ctrl+I)'}
                >
                    <ItalicIcon className={iconStyling} />
                </div>

                { /* STRIKETHROUGH */ }
                <div className={buttonStyling +(cell?.linethrough? 'selected' : 'panel2 hovered')}
                    onClick={() => {
                        if (!table._id || !cell || !cellIndeces) return;

                        setCell(table._id, cellIndeces[1], cellIndeces[0], { linethrough:!cell.linethrough });
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={'Strikethrough (Alt+Shift+5)'}
                >
                    <StrikethroughIcon className={iconStyling} />
                </div>

                { /* UNDERLINE */ }
                <div className={buttonStyling +(cell?.underline? 'selected' : 'panel2 hovered')}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={'Underline (Ctrl+U'}
                    onClick={() => {
                        if (!table._id || !cell || !cellIndeces) return;

                        setCell(table._id, cellIndeces[1], cellIndeces[0], { underline:!cell.underline });
                    }}
                >
                    <UnderlineIcon className={iconStyling} />
                </div>

                { /* FONT COLOR */ }
                <div className={buttonStyling}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={"Font Colour"}
                    onClick={() => {
                        if (!table._id || !cellIndeces) return;

                        //setCell(table._id, cellIndeces[1], cellIndeces[0], { text_color: })
                    }}
                >

                </div>
            </div>

            <div className='flex flex-row h-full ring-1 rounded-sm items-center px-2'>
                { /* TEXT ALIGNMENT */ }
                <div className={buttonStyling}>
                    <AlignHorizontalLeft className={iconStyling} />
                </div>
            </div>

            <div className={buttonStyling}
                onClick={() => { logClipboard() }}
            >
                <p className='text flex w-full h-full text-sm items-center'>Log</p>
            </div>

            <div className='flex-1' />


            { /* FOCUSED CELL */ }
            <div className='panel2 flex w-24 h-full ring-1 rounded-full'>
                <p className='text flex w-full h-full text-sm justify-center items-center select-none'>{ table.props?.focused_cell }</p>
            </div>
            
            { /* FORMAT */ }
            <div className='panel2 flex h-full'>
                <div className={'flex h-full ring-1 rounded-l-md cursor-pointer ' +(table.props?.format==='plain' ? 'selected' : 'hovered')}
                    onClick={() => {
                        if (!table._id) return;

                        setProp(table._id, { format:'plain' });
                    }}
                >
                    <p className='text flex h-full text-sm justify-center items-center px-2 select-none'>Plain</p>
                </div>

                <div className={'flex h-full ring-1 rounded-r-md cursor-pointer ' +(table.props?.format==='formatted' ? 'selected' : 'hovered')}
                    onClick={() => {
                        if (!table._id) return;

                        setProp(table._id, { format:'formatted' });
                    }}
                >
                    <p className='text flex h-full text-sm justify-center items-center px-2 select-none'>Formatted</p>
                </div>
            </div>
            
            <div className='panel2 flex flex-row h-full rounded-sm items-center space-x-1 px-2'>
                <div className={buttonStyling +(table.props?.view==='table'? 'selected' : 'panel2 hovered')}
                    onClick={() => { 
                        if (!table || !table._id) return;
                        setProp(table._id, { view:'table' }); 
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={"Table view"}
                >
                    <TableCellsIcon className={iconStyling} />
                </div>

                <div className={buttonStyling +(table.props?.view==='entries'? 'selected' : 'panel2 hovered')}
                    onClick={() => { 
                        if (!table || !table._id) return;
                        setProp(table._id, { view:'entries'}); 
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={"Entries view"}
                >
                    <NumberedListIcon className={iconStyling} />
                </div>

                <div className={buttonStyling +(table.props?.view==='json'? 'selected' : 'panel2 hovered')}
                    onClick={() => { 
                        if (!table || !table._id) return;
                        setProp(table._id, { view:'json'}); 
                    }}
                    data-tooltip-id="table_options_tooltip" data-tooltip-content={"Json view"}
                >
                    <DataObject className={iconStyling} />
                </div>
            </div>
            <Tooltip id={'table_options_tooltip'} place='bottom' />
        </div>
    )
});

export default TableOptionsBar;