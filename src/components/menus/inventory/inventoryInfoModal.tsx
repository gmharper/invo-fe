import { memo } from "react";

// COMPONENTS
import { Menu } from "@/components/style";

// STATE
import { useInventoriesStore, useMenusStore } from "@/state";
import type { StoredInventory } from "@/schema/inventory/inventorySchema";

const InventoryInfoModal = memo(function InventoryInfoModal({ menu }:{ menu:any }) {
    const inventoryInfoMenu = useMenusStore(s => s.menus.get('inventoryInfo'));

    const inventory:StoredInventory|null|undefined = useInventoriesStore(s => {
        if (!inventoryInfoMenu || !inventoryInfoMenu.id) return null;

        const id:string = inventoryInfoMenu.id;
        if (!s.inventories || !s.inventories.has(id)) return null;

        const inventory = s.inventories.get(id);
        if (!inventory) return null;

        return inventory;
    });

    return (
        <Menu id={'inventoryInfo'} menu={menu} isFloating={false}>
            <div className='flex flex-col w-60 h-60 pointer-events-none select-none'>
                <p className='white'>{ inventory?.name ?? '' }</p>
            </div>
        </Menu>
    )
});

export default InventoryInfoModal;