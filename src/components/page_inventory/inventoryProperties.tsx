import { memo } from "react";

// COMPONENTS
import { PanelRow } from '@/components/style';

// STATE
import { useInventoriesStore } from "@/state";
const { setInventory } = useInventoriesStore.getState();
import type { StoredInventory } from "@/schema/inventory/inventorySchema";

const InventoryProperties = memo(function InventoryProperties({ inventoryId, inventory }:{
    inventoryId:string|null
    inventory:StoredInventory|null
}) {
    if (!inventoryId || !inventory) return <></>;

    return (
        <div className='flex flex-col w-full h-full space-y-1'>
            { /* PATH */ }
            <PanelRow name={'Path'} styling='h-6'>
                <input type='url' className='input flex w-64 ring-1 rounded-md px-2' 
                    value={inventory?.path ?? ""}
                    onChange={(e:any) => {
                        if (!inventoryId) return;
                        setInventory(inventoryId, { path:e.target.value });
                    }}
                />
            </PanelRow>
            
            { /* DESCRIPTION */ }
            <PanelRow name={'Description'} styling='h-32'>
                <textarea className='flex w-160 max-w-160 min-h-16 max-h-full text-xs ring-1 rounded-md p-2'
                    placeholder={"enter a description..."}
                    value={inventory?.description ?? ""} 
                    onChange={(e:any) => {
                        if (!inventoryId) return;
                        setInventory(inventoryId, { description:e.target.value });
                    }}
                />
            </PanelRow>

            <div className='divider h-[1px]'/>

            <PanelRow name={'Permissions'} styling='h-6 items-center'>

            </PanelRow>

            <div className='divider h-[1px]'/>

            { /* AUTHOR */ }
            <PanelRow name={'Author'} styling='h-6 items-center'>
                <p className='text text-sm h-full items-center truncate'>{ inventory.author }</p>
            </PanelRow>

            { /* DATE CREATED */ }
            <PanelRow name={'Date created'} styling='h-6 items-center'>
                <p className='text text-sm h-full items-center truncate'>{ inventory.createdAt && new Date(inventory?.createdAt).toLocaleDateString() }</p>
            </PanelRow>
        </div>
    )
});

export default InventoryProperties;