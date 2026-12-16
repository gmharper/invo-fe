import { memo } from "react";

import { getIconComponent, itemTypes } from "@/types/itemTypes";
import { getIconComponent as getInventoryIcon } from "@/types/inventoryTypes";

// COMPONENTS
import { FilebarSearch, FilebarSortBar, FilebarEntry, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";

// STATE
import { useInventoriesStore, useItemsStore, useUIStore, useMenusStore } from "@/state";
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";
const { setProperty } = useUIStore.getState();
const { setItem } = useItemsStore.getState();
const { toggleMenu } = useMenusStore.getState();

const parentEntryStyling = 'panel2 hovered flex flex-row w-full max-h-5 h-5 ring-1 rounded-sm items-center cursor-pointer px-2';
const pStyling = 'text flex w-full h-full items-center text-xs truncate select-none';

const displayTypeLookup:Record<string, string> = {
    'all':              'All',
    'byType':           'By type',
    'byPriority':       'By Priority',
    'byInventory':      'By inventory',
    'byAuthor':         'By author'
};

const FilebarItem = memo(function FilebarItem({}:{}) {
    const hydrated = useItemsStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.itemProps);

    const inventories = useInventoriesStore(s => s.inventories);
    const items = useItemsStore(s => s.items);
    
    const selected = useUIStore(s => s.pageItemProps?.selectedItem);
    const sort = props?.sort ?? null
    const direction = props?.sort_direction ?? "ascending";
    const search = props?.search ?? null;
    const displayType = props?.displayType ?? "all";
    
    const filtered = sortAndFilter(items, sort, direction, search)

    return (
        <div className='bar flex w-full h-full border-r-1 border-zinc-900'>
        {
            !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
            :
            <div className='flex flex-col w-full h-full'>
                <FilebarSearch 
                    placeholder={"Search items..."}
                    value={search}
                    onChange={(value) => {
                        const newProps = { ...props, search:value };
                        setProperty('filebarPanel', { itemProps:newProps });
                    }}
                />

                { /* DISPLAY TYPE SELECTOR */ }
                <div className='flex px-2'>
                    <div className='menu_button panel2 flex flex-row w-32 h-5 ring-1 rounded-sm items-center cursor-pointer px-2'
                        onClick={(e:any) => { toggleMenu('itemByType', { el:e.currentTarget, 
                            onClick:(props:any) => { 
                                if (!props || !props.id) return;

                                const newProps = { ...props, displayType:props.id };
                                setProperty('filebarPanel', { itemProps:newProps });
                            } }); 
                        }}
                    >
                        <p className='text flex w-full h-full items-center text-xs select-none'>{ displayTypeLookup[displayType] }</p>
                        <div className='flex-1' />
                        <ArrowDropDown className='icon flex max-w-5 w-5 h-full select-none' />
                    </div>

                </div>

                { displayType==='all' &&
                    <FilebarSortBar 
                        sort={sort}
                        direction={direction}
                        props={props}
                        onSort={(props) => { setProperty('filebarPanel', { itemProps:props }); }}
                    />
                }

                <div className='divider flex w-full h-[1px]' />

                <div className='flex flex-col w-full h-full overflow-y-scroll p-1'>
                { 
                    displayType==='all'?
                    [...filtered].map(([itemId, item]:[itemId:string, item:any]) => {
                        return <FilebarEntry
                            id={itemId}
                            // icon={getIconComponent(item.type, 'icon flex max-w-3 w-3 h-full text-xs items-center justify-center')}
                            name={item.name}
                            hint={item.data && [...item.data].length}
                            isSelected={selected===itemId}
                            onSelect={(id) => { 
                                if (typeof(id)==='number') return;
                                setProperty('pageItemProps', { selectedItem:id });
                                
                                const openFiles = useUIStore.getState().openFiles;
                                if (!openFiles) return;
                                if (openFiles.has(id)) return;

                                const newOpenFiles = new Map(openFiles);
                                newOpenFiles.set(id, { id, type:"item", name:item.name ?? "", pinned:false });
                                setProperty('openFiles', newOpenFiles);
                            
                            }}
                            onNameChange={(_id, value) => { setItem(itemId, { name:value }) }}
                            onRightClick={(e, _id) => { 
                                toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:itemId } }) 
                            }}
                        />
                    }
                    )
                    : displayType==='byType'?
                    Object.entries(itemTypes).map(([type, value]:[type:string, value:any]) => {
                        return (
                            <div className='flex flex-col w-full p-1'>
                                <div className={parentEntryStyling}>
                                    <p className={pStyling}>{ value.name }</p>
                                </div>

                                { [...filtered].map(([itemId, item]:[key:string, item:any]) => {
                                    if (item.type !== type) return <></>;

                                    return (
                                        <div className='flex pl-4'>
                                            <FilebarEntry 
                                                id={itemId}
                                                name={item.name}
                                                hint={item.data && [...item.data].length}
                                                onRightClick={(e, _id) => {
                                                    toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:itemId } })
                                                }}
                                            />
                                        </div>
                                    )
                                })

                                }
                            </div>
                        )
                    })
                    : displayType==='byInventory'?
                    [...inventories].map(([_inventoryId, inventory]:[inventoryId:string, inventory:any]) => {
                        let expanded = true

                        return (
                            <div className='flex flex-col w-full'>
                                <div className={parentEntryStyling}
                                    onClick={() => { expanded = !expanded }}
                                >
                                    { getInventoryIcon(inventory.type, 'icon flex max-w-3 w-3 h-full text-xs items-center justify-center')}
                                    <p className={pStyling}>{ inventory.name }</p>
                                    { expanded? <ArrowDropDown /> : <ArrowRight /> }
                                </div>

                                { expanded &&
                                    inventory.slots.map((slot:any) => {
                                        if (!slot.item) return <></>;
                                        const item = filtered.get(slot.item) ?? null;
                                        if (!item) return <></>;

                                        return (
                                            <div className='flex pl-4'>
                                                <FilebarEntry
                                                    id={item?._id ?? ''}
                                                    hint={item.data && [...item.data].length}
                                                    icon={getIconComponent(item?.type, 'icon flex max-w-3 w-3 h-full text-xs items-center justify-center')}
                                                    name={item?.name ?? ""}
                                                    isSelected={selected===slot.item}
                                                    onSelect={(id) => { setProperty('pageItemProps', { selectedItem:id })}}
                                                    onNameChange={(_id, value) => { setItem(slot.item, { name:value }) }}
                                                    onRightClick={(e, _id) => {
                                                        toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:slot.item } })
                                                    }}
                                                />
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        )
                    })
                    : displayType==='byAuthor' &&
                    <></>
                }
                </div>
            </div>
        }
        </div>
    )
});

export default FilebarItem;