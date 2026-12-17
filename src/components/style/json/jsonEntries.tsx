import { memo, useEffect, useState } from "react";

import { primitiveTypes } from "@/types";

// COMPONENTS
import { Tooltip } from "react-tooltip";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { ArrowDropDown, ArrowRight, DragIndicator } from "@mui/icons-material";

// STATE
import { useMenusStore, useItemsJsonStore } from "@/state";
import getVirtualElement from "@/scripts/utility/getVirtualElement";
const { toggleMenu } = useMenusStore.getState();
const { updateEntryId, updateEntryType, updateEntryValue, deleteEntry } = useItemsJsonStore.getState();

const JsonEntries = memo(function JsonEntries({ dataId, input, styling, isTable=false, readOnly=false, showPath=false }:{ dataId?:string, input:any, styling?:string, isTable?:boolean, readOnly?:boolean, showPath?:boolean }) {
    if (!input) return <></>;

    const inputType = Array.isArray(input)? 'array' : typeof(input)==='object' ? 'object' : 'other';

    const [grabbing, setGrabbing] = useState<{ type:string, idxFrom?:number }|null>(null);

    const getEntries = (type:string) => {
        let entries = ['copy', 'create_item'];

        if (!readOnly) {
            entries.push('add_above');
            entries.push('add_below');
            entries.push('paste');
            entries.push('delete');
        };

        if (type==='object') {
            entries.push('create_inventory');
        };

        return entries;
    };

    const onSetEntryId = (path:Array<string|number>, value:string) => {
        if (readOnly || !dataId || !path) return;

        updateEntryId(dataId, path, value);
    };

    const onSetEntryValue = (path:Array<string|number>, value:string) => {
        if (readOnly || !dataId || !path) return;

        updateEntryValue(dataId, path, value);
    };

    const onSetEntryType = (props:any) => {
        if (readOnly || !dataId || !props || !props.hasOwnProperty('path') || !props.path || !props.hasOwnProperty('type') || !props.type) return;

        const { path, type } = props;

        updateEntryType(dataId, path, type);
    };

    const onDeleteEntry = (path:Array<string|number>) => {
        if (readOnly || !dataId || !path) return;

        deleteEntry(dataId, path);
    };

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

    function Entry({ id, idx, value, entryType, styling='', path }:{ id:string|null, idx:number, value:any, entryType?:string, styling?:string, path:Array<string|number> }) {
        const [open, setOpen] = useState<boolean>(false);

        if (value===undefined) return <></>;

        const type:string = typeof(value);
        const isArray:boolean = Array.isArray(value);

        return (
            <div className='ignore flex flex-col w-full items-center'
                onContextMenu={(e:any) => {
                    e.preventDefault();
                    e.stopPropagation();

                    const mouse = getVirtualElement(e.clientX, e.clientY);
                    toggleMenu('jsonEntryOptions', { el:mouse, entries:getEntries(type), props:{ id, idx } })
                }}
            >
                <div className={'flex flex-row w-full h-7 items-center ring-1 space-x-1 px-2 py-1 ' +styling}
                    onClick={() => {
                        if (type==='object') setOpen(!open);
                    }}
                >
                    { /* ID */ }
                    { id &&
                        readOnly || isArray?
                        <div className='flex max-w-64 w-64 h-full items-center px-1 overflow-hidden'>
                            <p className='text flex text-xs h-full items-center overflow-clip select-none'>{ showPath? path.join("/") : id }</p>
                        </div>
                        :
                        <input className='flex text-xs max-w-64 w-64 h-full items-center truncate select-none px-1' 
                            readOnly
                            value={showPath? path.join("/") : id ?? ""}
                            onChange={(e:any) => {
                                // this will be a confirm dialog
                                //onSetEntryId(path, e.target.value);
                            }}
                            onClick={(e:any) => {
                                e.stopPropagation();
                            }}
                        />
                    }

                    { /* NAME */ }
                    {
                        type==='object'? <></>
                        : readOnly?
                        <div className='flex h-full items-center px-1 overflow-hidden'>
                            <p className='text flex text-xs h-full items-center overflow-clip select-none'>{ type==='object'? '' : String(value) }</p>
                        </div>
                        :
                        <input className='flex text-xs w-full h-full items-center truncate select-none px-1' 
                            type={type==='number'? 'number' : 'text'}
                            value={type==='object'? '' : String(value)}
                            onChange={(e:any) => {
                                e.stopPropagation();
                                onSetEntryValue(path, e.target.value);
                            }}
                            onClick={(e:any) => {
                                e.stopPropagation();
                            }}
                        />
                    }

                    <div className='flex-1' />

                    { /* LENGTH */ }
                    { type==='object' && 
                        <p className='gray flex text-sm min-w-8 w-8 h-full items-center justify-end select-none'>
                            { value? "(" +(isArray? value.length : Object.keys(value).length) +")" : "" }
                        </p>
                    }
                    
                    { /* TYPE SELECTOR */ }
                    {
                        readOnly?
                        <div className='panel2 flex min-w-20 w-20 h-full items-center ring-1 rounded-md'>
                            <p className='text flex w-full h-full text-xs items-center truncate select-none px-2'>
                                { isArray? 'Array': Object.keys(primitiveTypes).includes(type)? primitiveTypes[type].name : type }
                            </p>
                        </div>
                        :
                        <div className='panel2 flex min-w-20 w-20 h-full items-center ring-1 rounded-md cursor-pointer'
                            onClick={(e:any) => {
                                e.stopPropagation();
                                toggleMenu('primitiveTypes', { el:e.currentTarget, readOnly, props:{ id, idx }, onClick:onSetEntryType });
                            }}
                        >
                            <p className='text flex w-full h-full text-xs items-center select-none px-2'>
                                { isArray? 'Array': Object.keys(primitiveTypes).includes(type)? primitiveTypes[type].name : type }
                            </p>
                            <div className='flex-1'/>
                            <ArrowDropDown />
                        </div>
                    }

                    { /* ENTRY OPTIONS */ }
                    <div className='panel2 flex min-w-5 w-5 h-5 items-center justify-center ring-1 rounded-sm cursor-pointer hovered'
                        onClick={(e:any) => { 
                            e.stopPropagation();

                            const mouse = getVirtualElement(e.clientX, e.clientY);
                            toggleMenu('jsonEntryOptions', { el:mouse, entries:getEntries(type), props:{ id, idx } }); 
                        }}
                    >
                        <Bars3Icon className='icon flex w-4 h-4'/>
                    </div>

                    { /* DELETE ENTRY */ }
                    {
                        !readOnly &&
                        <div className='flex min-w-4 w-4 h-full items-center hovered cursor-pointer'
                            onClick={(e:any) => {
                                e.stopPropagation();
                                onDeleteEntry(path);
                            }}
                        >
                            <XMarkIcon className='icon flex h-full items-center justify-center' />
                        </div>
                    }
                    
                    { /* ENTRY DROPDOWN ARROW */ }
                    <div className='flex min-w-4 w-4 h-full items-center'>
                        { type==='object' && (open? <ArrowDropDown className='icon flex h-full items-center justify-center'/> : <ArrowRight className='icon flex h-full items-center justify-center' />) }
                    </div>

                    { /* MOVE ENTRY */ }
                    {
                        !readOnly &&
                        <div className='flex min-w-4 w-4 h-full items-center'
                            style={{
                                cursor: 'grab'
                            }}
                            onClick={(e:any) => {
                                e.stopPropagation();
                            }}
                            onPointerDown={(e:any) => {
                                e.stopPropagation();
                                if (!entryType) return;

                                setGrabbing({ type:entryType, idxFrom:idx });
                            }}
                            onPointerUp={(e:any) => {
                                e.stopPropagation();
                                setGrabbing(null);
                            }}
                        >
                            <DragIndicator className='gray flex max-h-4 items-center justify-center' />
                        </div>
                    }
                </div>
                
                { /* ENTRY DROPDOWN */ }
                <div className='flex flex-col w-full pl-8'>
                { type==='object' && open && 
                    (
                        isArray? value.map((nestedValue:any, idx:number) => <Entry id={null} idx={idx} value={nestedValue} styling={((idx%2 === 0)? 'list1 ' : 'list2 ')} path={[...path, idx]} />) : 
                        Object.entries(value).map(([key, value], idx:number) => <Entry id={key} idx={idx} value={value} styling={((idx%2 === 0)? 'list1 ' : 'list2 ')} path={[...path, key]} />)
                    )
                }
                </div>
            </div>
        )
    };

    return (
        <div className={'flex flex-col w-full h-full space-y-1 overflow-y-scroll ' +styling}>
        {   inputType==='array'?
            input.map((value:any, idx:number) =>
                <Entry id={String(idx)} idx={idx} value={value} styling={'rounded-md bg-zinc-800'} path={[idx]} />
            )

            : inputType==='object'?
            Object.entries(input).map(([key, value]:[key:string, value:any], idx:number) =>
                <Entry id={key} idx={idx} value={value} styling={'rounded-md bg-zinc-800'} path={[key]} />
            )

            : <></>
        }
            <Tooltip id={'entry_tooltip'} place='bottom' />
        </div>
    )
});

export default JsonEntries;