// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";

// STATE
import { useInventoriesStore } from "@/state";

function InventoriesModal({ menu }:{ menu:any }) {
    const inventories = useInventoriesStore(s => s.inventories);

    return (
        <Menu id='inventories' menu={menu}>
            <div className='flex flex-col w-120 p-1'>
            {
                [...inventories].map(([_key, inventory]:[key:string, inventory:any]) =>
                    <MenuEntry text={inventory.name} />
                )
            }
            </div>
        </Menu>
    )
};

export default InventoriesModal;