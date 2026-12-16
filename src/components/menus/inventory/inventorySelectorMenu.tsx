import { memo, useEffect, useState } from "react";

import { getIconComponent } from "@/types/inventoryTypes";

import { Menu, MenuEntry } from '@/components/style';

// STATE
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function InventorySelectorMenu({ menu }:{
    menu:any
}) {
    const inventories = useInventoriesStore(s => s.inventories);
    const inventorySelectorMenu = useMenusStore(s => s.menus.get('inventorySelector'));

    const [search, setSearch] = useState<string|null>(null);
    const [filteredInventories, setFilteredInventories] = useState<Array<[string, any]>>([...inventories]);

    const filterInventories = () => {
        if (!search || search==="") {
            setFilteredInventories([...inventories]);
            return;
        };

        const newInventories = [...inventories].filter(([key, inventory]:[key:string, inventory:any]) => {
            if (!search) return true;
            if (!inventory || !inventory.name) return false;

            return inventory.name.includes(search);
        });

        setFilteredInventories(newInventories);
    };

    useEffect(() => {
        filterInventories();
    }, [search]);

    useEffect(() => {
        filterInventories();
    }, [])

    return (
        <Menu id='inventorySelector' menu={menu}>
            <div className='flex flex-col w-70 max-h-120'>
                <input className='input ring-1'
                    value={search ?? ''} 
                    onChange={(e:any) => {
                        setSearch(e.target.value);
                    }}
                />

            { 
                filteredInventories.map(([key, inventory]:[key:string, inventory:any]) => {
                    return (
                        <MenuEntry 
                            id={'inventorySelector'} 
                            text={inventory?.name} 
                            icon={getIconComponent(inventory.type, 'flex w-5 h-5')}
                            isSelected={key===inventorySelectorMenu?.props?.selected}
                            onClick={() => { 
                                if (!inventorySelectorMenu || !inventorySelectorMenu.onClick) return;   
                                inventorySelectorMenu.onClick({ id:key }) 
                            }}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
};

export default InventorySelectorMenu;