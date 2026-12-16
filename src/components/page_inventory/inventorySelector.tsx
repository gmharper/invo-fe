import { memo } from "react";

// COMPONENTS
import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state";
import { getIconComponent } from "@/types/inventoryTypes";
const { toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

const InventorySelector = memo(function InventorySelector({ selectedInventory, type }:{ selectedInventory:string|null, type:string }) {
    const inventory:any|null|undefined = useInventoriesStore(s => { 
        if (!selectedInventory || !s.inventories.has(selectedInventory)) return null;

        const inventory = s.inventories.get(selectedInventory);
        if (!inventory) return null;

        return inventory;
    });

    return (
        <div className='panel2 flex flex-row w-64 max-h-full h-full ring-1 rounded-md items-center px-2 cursor-pointer hovered'
                onClick={(e:any) => {
                    toggleMenu('inventorySelector', { el:e.currentTarget, props:{ selected:selectedInventory }, onClick:(props:any) => {
                            if (type==='pageInventory') setProperty('pageInventoryProps', { selectedInventory:props.id });
                        } 
                    });
            }}  
        >
            <div className='flex w-6 h-6 items-center'>
            { getIconComponent(inventory?.type, 'icon flex w-5 h-full items-center') }
            </div>

            <p className='text flex w-full h-full items-center font-bold px-2 truncate pointer-events-none select-none'>{ inventory?.name ?? 'No inventory selected' }</p>

            <div className='flex-1' />

            <ArrowDropDown className='icon text-black flex h-full p-[1px] items-center' />
        </div>
    )
});

export default InventorySelector;