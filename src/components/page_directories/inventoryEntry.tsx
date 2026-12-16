import { memo, useState } from "react";
import { useNavigate } from "react-router";

import { getIconComponent } from "@/types/inventoryTypes";
import { permissionTypes } from "@/types";

import getInventorySize from "@/scripts/utility/getInventorySize";
import getVirtualElement from "@/scripts/utility/getVirtualElement";

// COMPONENTS
import { Expander, EntryOptions, entryStyling, subEntryStyling, pStyling, iconStyling } from ".";

// STATE
import { useInventoriesStore, useMenusStore, useUIStore, type Entry } from "@/state";
const { setProperty } = useUIStore.getState();
const { openMenu, closeMenu } = useMenusStore.getState();

const InventoryEntry = memo(function ({ id, idx, inventory, entries, entryWidths, isSelected }:{ 
    id:string, 
    idx:number, 
    inventory:any, 
    entries:Array<Entry>,
    entryWidths:Array<number>,
    isSelected:boolean
}) {
    const navigate = useNavigate();

    const [expanded, setExpanded] = useState<boolean>(false);
    const [itemIds, setItemIds] = useState<Array<string>>([]);

    const size = getInventorySize(id);

    function onExpand() {
        if (expanded || !id) { 
            setExpanded(false);
            setItemIds([]);
            return
        };

        const inventory = useInventoriesStore.getState().inventories.get(id);
        if (!inventory || !inventory.slots) return setItemIds([]);

        const itemIds = inventory.slots.map((slot:any) => { 
            if (slot && slot.item) return slot.item;
            else return '';
        });
        setItemIds(itemIds);
        setExpanded(true);
    };

    return (
        <div className='flex flex-col'>
            <div className={entryStyling(isSelected, idx)}
                key={'inventories_' +id}
                id={'inventories_' +id}
                onClick={() => {
                    const newSelected = useUIStore.getState().pageInventoriesProps?.selected;
                    if (!newSelected) return
                    
                    if (isSelected) {
                        if (!newSelected.has(id)) return;
                        newSelected.delete(id);
                        setProperty('pageInventoriesProps', { selected: newSelected });
                        return;
                    } else {
                        newSelected.add(id);
                        setProperty('pageInventoriesProps', { selected: newSelected });
                    };
                }}
            >
                <Expander expanded={expanded} onExpand={onExpand}/>
            {
                entries.map((entry:Entry, idx:number) => {
                    const width:number = entryWidths[idx] ?? 16;
                    
                    switch (entry.id) {
                        case 'type':
                            return (
                                <div className={subEntryStyling +'justify-center '}
                                    style={{ width, minWidth:width }}
                                    data-tooltip-id="directories_tooltip" data-tooltip-content={inventory?.type}
                                >
                                    { getIconComponent(inventory.type, iconStyling) }
                                </div>    
                            )
                        case 'name':
                            return (
                                <div className={subEntryStyling}
                                    style={{ width:'100%' }}
                                    onContextMenu={(e:any) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        openMenu('inventoryOptions', { open:true, el:e.currentTarget, props:{ id, idx }})
                                    }}
                                >
                                    <p className={pStyling +'hover:underline cursor-pointer'}
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                            navigate(`/inventory`);
                                        }}
                                    >
                                        { inventory.name }
                                    </p>
                                </div>
                            )
                        case 'description':
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling}>
                                        { inventory.description }
                                    </p>
                                </div>
                            )
                        case 'permissions':
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling}>{ permissionTypes[inventory.permissions ?? 0].name }</p>
                                </div>
                            )
                        case 'size':
                            return (
                                <div className={'flex flex-row h-full px-1 space-x-1 '}
                                    style={{ width, minWidth:width }}
                                    onPointerEnter={(e:any) => {
                                        const {x, y} = e.currentTarget.getBoundingClientRect();
                                        const virtualElement = getVirtualElement(x, y);

                                        openMenu('miniInventory', { open:true, el:virtualElement, id });
                                    }}
                                    onPointerLeave={() => { closeMenu('miniInventory') }}
                                >
                                { size &&
                                    <>
                                        <p className={pStyling +'hover:underline '}>{ String(size[0] ?? 0) }</p>
                                        <p className={pStyling}>/</p>
                                        <p className={pStyling +'hover:underline '}>{ String(size[1] ?? 0) }</p>
                                    </>
                                }
                                </div>
                            )
                        case 'author':
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling +'hover:underline cursor-pointer'}
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                            navigate(`/${inventory.author}`);
                                        }}
                                    >
                                        { inventory.author }
                                    </p>    
                                </div>
                            )
                        case 'created_at':
                            return <p className={'text flex h-full text-xs truncate select-none '} style={{ width, minWidth:width }}>{ inventory.created_at }</p>
                        case 'options':
                            return <EntryOptions width={width} 
                                onOpenMenu={(e:any) => openMenu('inventoryOptions', { open:true, el:e.currentTarget, props:{ id:inventory._id }})} 
                            />
                    };

                    return <></>
                })
            }
            </div>
            {
                expanded && 
                    <div className='flex-col'>
                    {
                        itemIds && itemIds.map((id:string, idx:number) =>
                            <div className='flex flex-row w-full min-h-4 h-4 px-2'>
                                <p className='text flex min-w-8 w-8 text-xs text-left select-none'>{ idx +1 }</p>
                                <p className='text text-xs text-left truncate select-none cursor-pointer hover:underline'
                                    onClick={() => {
                                        if (id) {
                                            setProperty('pageItemProps', { selected: id });
                                            navigate("/item");
                                        };
                                    }}
                                >{ id.length===0? 'empty slot' : id }</p>
                            </div>
                        )
                    }
                    </div>
            }
        </div>
    )
});

export default InventoryEntry;