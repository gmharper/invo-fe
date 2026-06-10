import { memo, useEffect, useRef, useState } from "react";
import { Z } from "@/tools";

import { bodyStyling, colStyling, entryStyling, selectedStyling, pStyling, Search } from "@/components/style/menuStyling";
import { useInventoriesStore, useMenusStore, type InventoryPartial } from "@/state";

const { closeMenu } = useMenusStore.getState();

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu, selectItem, selectedItem }:{
    menu:any,
    selectItem?:(itemId:string) => void,
    selectedItem?:string|null
}):React.JSX.Element {
    const { open, el } = useMenusStore(s => s.menus['inventorySelector']);
    const searchRef = useRef<HTMLElement|null>(null);

    const inventoriesPartial:Map<string, InventoryPartial> = useInventoriesStore(s => s.inventoriesPartial);

    const [filteredInventories, setFilteredInventories] = useState<Set<string>>(new Set());

    const [searchValue, setSearchValue] = useState<string>('');

    function onSearchValueSet(value:string) {
        setSearchValue(value);
        filterItems(value);
    };

    function filterItems(value:string) {
        if (!inventoriesPartial) return;

        const filtered:Array<string> = Array.from(inventoriesPartial).filter(([key, inventory]:[key:string, inventory:InventoryPartial]) => {
            if (!key || !inventory || !inventory.hasOwnProperty('name') || !inventory.name) return false;

            return (key.includes(value) || inventory?.name?.includes(value));
        }).map(([key]) => key);

        setFilteredInventories(new Set(filtered));
    };

    useEffect(() => {
        if (open) { 
            requestAnimationFrame(() => {
                setSearchValue('');
                setFilteredInventories(new Set(inventoriesPartial.keys()));
            })
            menu.openMenu(el);
            if (searchRef.current) searchRef.current.focus();
        }
        else menu.closeMenu();
    }, [open]);

    return (
        <div className={bodyStyling +'w-[300px]'}
            style={{
                visibility: menu.open? 'visible' : 'hidden',
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }        
        >
            <div className={colStyling}>
                <div className={colStyling +'max-h-80 h-80 overflow-y-scroll'}>
                {
                    filteredInventories && Array.from(filteredInventories).map((inventoryId:string) => 
                        <div className={entryStyling +(selectedItem===inventoryId ? 'bg-blue-500' : '')}
                            onClick={(e) => {
                                e.stopPropagation();

                                //selectItem(itemId);
                                closeMenu('inventorySelector')
                            }}
                        >
                            <p className={pStyling}>{ inventoriesPartial.get(inventoryId)?.name }</p>
                        </div>    
                    )
                }
                </div>

                <Search value={searchValue} onValueSet={onSearchValueSet} ref={searchRef} />
            </div>
        </div>
    )
});

export default ItemSelectorMenu;