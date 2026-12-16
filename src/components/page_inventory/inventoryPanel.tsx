// IMPORTS

// COMPONENTS
import { InventoryOptionsBar, InventoryProperties } from '.';
import { TagsBar } from '@/components/style';
import { Slot } from "./index";
import { PlusIcon } from "@heroicons/react/24/outline";
import { CircularProgress } from "@mui/material";
import { Tooltip } from 'react-tooltip';
import { FloatingPortal } from "@floating-ui/react";

import type { StoredInventory } from "@/schema/inventory/inventorySchema";

// STATE
import { useInventoriesStore, useUIStore } from "@/state"
const { addSlots } = useInventoriesStore.getState();

const tw_cols:any = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
    7: 'grid-cols-7',
    8: 'grid-cols-8',
    9: 'grid-cols-9',
    10: 'grid-cols-10',
    11: 'grid-cols-11',
    12: 'grid-cols-12',
    13: 'grid-cols-13',
    14: 'grid-cols-14',
    15: 'grid-cols-15',
    16: 'grid-cols-16'
};

function InventoryPanel ({ inventoryId }:{
    inventoryId:string|null|undefined
}):React.JSX.Element {
    const hydrated = useInventoriesStore(s => s.hydrated);

    const selectedTab:string|undefined = useUIStore(s => s.pageInventoryProps?.selectedTab);
    const gridType = useUIStore(s => s.pageInventoryProps?.gridType);

    const inventory:StoredInventory|null = useInventoriesStore(s => {
        if (!inventoryId || !s.inventories.has(inventoryId)) return null;

        const inventory = s.inventories.get(inventoryId);
        if (!inventory) return null;

        return inventory;
    });

    return (
        <div className='relative flex flex-col w-full h-full items-center justify-center overflow-hidden'
            onDragOver={(e:any) => { e.preventDefault() }}
        >
        { !hydrated? <CircularProgress />
            :   
            <>
                <div className='flex flex-col w-full h-full space-y-2 px-8 py-3'>
                    <InventoryOptionsBar inventoryId={inventoryId ?? null} inventory={inventory ?? null} selectedTab={selectedTab} gridType={gridType ?? "grid"} />

                    <TagsBar 
                        isEditor={false} 
                        type={"inventory"} 
                        _id={inventory?._id ?? null} 
                        tags={inventory?.tags ?? new Set()} 
                        setTags={() => {}}
                    />

                    <>
                        { selectedTab==='items'?
                        <div className='flex w-full h-full overflow-x-hidden items-start justify-center py-2 px-1'>
                        { inventory && inventory.slots && inventory.slots.length > 0 &&
                            <div className={`grid ` +(gridType==='entry'? 'grid-cols-2 gap-x-3 gap-y-3 w-full' : gridType==='row'? 'grid-cols-1 w-full' : `gap-x-2 gap-y-2 ${tw_cols[inventory?.columns ?? 3]}`) } >
                            { inventory.slots.map((_slot, i) => 
                                <Slot
                                    inventoryId={inventoryId ?? null}
                                    idx={i}
                                    displayType={gridType ?? "grid"}
                                />
                            ) }
                                <div className='max-w-16 max-h-16 w-16 h-16 bg-white rounded-xl place-items-center overflow-hidden cursor-pointer focus:bg-blue hover:border-yellow ' 
                                    onClick={() => { 
                                        if (!inventoryId || !inventory || !inventory.slots) return;

                                        const idx = inventory.slots.length;

                                        const newSlot = {
                                            id:`${inventoryId}_${idx}`,
                                            idx:idx,
                                            tag:null,
                                            item:null
                                        };

                                        addSlots(inventoryId, [newSlot]);
                                    }}
                                    data-tooltip-id='inventory_panel_tooltip' data-tooltip-content='Add Slot'
                                >
                                    <PlusIcon className='text-zinc-500'/>
                                </div>
                            </div>
                        }
                        </div>
                        : selectedTab==='properties' ?
                        <InventoryProperties inventoryId={inventoryId ?? null} inventory={inventory} />
                        : <></>
                    }
                    </>  
                </div>
            </>
        }
            <FloatingPortal>
                <Tooltip id='inventory_panel_tooltip' place='bottom' />
            </FloatingPortal>

            { /* GHOST SLOT */ }
            {/* <div className={'absolute top-0 left-0 flex w-16 h-16 bg-white rounded-md cursor-none select-none ' +(holdingSlot? 'visible' : 'invisible')}
                ref={ghostSlotRef}
            >
            </div> */}
        </div>
    )
}

export default InventoryPanel