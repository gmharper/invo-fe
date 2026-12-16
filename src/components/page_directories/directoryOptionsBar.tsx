import { memo, useEffect, useState } from "react";

// COMPONENTS
import { ViewSelector, FiltersDropdown, OpenOptionsButton } from "@/components/style";
import DirectorySearch from "./directorySearch";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { useUIStore, useMenusStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

const DirectoryOptionsBar = memo(function DirectoryOptionsBar({ directory, view, length, selected }:{
    directory:string,
    view:string,
    length:number,
    selected:number,
}) {
    const directories:Record<string, any> = {
        //'collections':    { name: 'Collections', page:'pageCollectionsProps' }
        'inventories':      { name:'Inventories', page:'pageInventoriesProps', single:'inventory' },
        'items':            { name:'Items', page:'pageItemsProps', single:'item' },
        'workflows':        { name:'Workflows', page:'pageWorkflowsProps', single:'workflow' },
        'machines':         { name:'Machines', page:'pageMachinesProps', single:'machine' },
        'nodegroups':       { name:'Nodegroups', page:'pageNodegroupsProps', single:'nodegroup' },
        'favourites':       { name:'Favourites', page:'pageFavouritesProps', single:'favourite' }
    };

    const setSearch = (value:string|null) => {
        if (!value) setProperty('pageDirectoryProps', { search:null })
        else setProperty('pageDirectoryProps', { search:value });
    };

    useEffect(() => {
        setProperty('pageDirectoryProps', { search:null });
    }, []);

    return (
        <div className='flex flex-row w-full h-6 space-x-2 px-4'>
            <div className='flex flex-row w-full h-6 items-center '>
                <p className='text flex h-full text-md px-1 items-center truncate'>{'Your ' +directories[directory].name}</p>
                <p className='text flex h-full text-md px-1 items-center truncate'>{ '(' +length +')'}</p>

                { (selected > 0) && 
                <div className='panel2 flex flex-row h-full ring-1 rounded-full px-2 py-1'>
                    <p className='text flex h-full text-sm px-1 items-center'>{ 'Selected: ' +selected }</p>
                    <div className='panel2 flex h-full rounded-full cursor-pointer hover:ring-1'
                        onClick={() => { setProperty(directories[directory].page, { selected: new Set() }) }}
                    >
                        <XMarkIcon className='flex h-full items-center select-none'/>
                    </div>
                </div>
                }
            </div>

            <div className='flex-1' />

            <DirectorySearch type={directory} setSearch={setSearch} />

            <ViewSelector 
                text={view}
                fn={(e:any) => toggleMenu('directoryViewSelector', { el:e.currentTarget, props:{ type:directory } })}
            />

            <FiltersDropdown fn={(e:any) => toggleMenu('directoryFilters', { el:e.currentTarget, props:{ type:directory } })}/>
            
            { (directory !== 'favourites' && directory !== 'nodegroups') &&
                <div className='menu_button panel2 flex min-w-6 w-6 h-6 ring-1 rounded-md p-1 cursor-pointer'
                    onClick={(e:any) => { toggleMenu('directoryCreate', { el:e.currentTarget, props:{ type:directories[directory].single }})}}
                >
                    <PlusIcon />
                </div>
            }

            <OpenOptionsButton styling='min-w-6 w-6 h-6' fn={(e:any) => toggleMenu('directoryOptions', { el:e.currentTarget, type:directory })}/>
        </div>
    )
});

export default DirectoryOptionsBar;