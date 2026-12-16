import { memo, useRef, useState } from "react";

import Menu from "@/components/style/menu/Menu";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();

import { colStyling, entryStyling, pStyling, Search } from "@/components/style/menuStyling";

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu, selectItem, selectedItem }:{
    menu:any,
    selectItem?:(itemId:string) => void,
    selectedItem?:string|null
}):React.JSX.Element {
    const searchRef = useRef<HTMLElement|null>(null);

    const items:Map<string, any> = useItemsStore(s => s.items);

    const [filteredInventories, setFilteredInventories] = useState<Set<string>>(new Set());

    const [searchValue, setSearchValue] = useState<string>('');

    function onSearchValueSet(value:string) {
        setSearchValue(value);
        filterItems(value);
    };

    function filterItems(value:string) {
        if (!items) return;

        const filtered:Array<string> = Array.from(items).filter(([key, item]:[key:string, item:any]) => {
            if (!key || !item || !item.hasOwnProperty('name') || !item.name) return false;

            return (key.includes(value) || item?.name?.includes(value));
        }).map(([key]) => key);

        setFilteredInventories(new Set(filtered));
    };

    return (
        <Menu id={'canvasInventorySelector'} menu={menu}>
            <div className='flex flex-col w-60'>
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
                            <p className={pStyling}>{ items.get(inventoryId)?.name }</p>
                        </div>    
                    )
                }
                </div>

                <Search value={searchValue} onValueSet={onSearchValueSet} ref={searchRef} />
            </div>
        </Menu>
    )
});

export default ItemSelectorMenu;