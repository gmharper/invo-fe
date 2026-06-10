import { memo, useEffect, useRef, useState } from "react";
import { Z } from "@/tools";

import { bodyStyling, colStyling, entryStyling, selectedStyling, pStyling, Search } from "@/components/style/menuStyling";
import { useItemsStore, useMenusStore, type ItemPartial } from "@/state";

const { closeMenu } = useMenusStore.getState();

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu, selectItem, selectedItem }:{
    menu:any,
    selectItem?:(itemId:string) => void,
    selectedItem?:string|null
}):React.JSX.Element {
    const { open, el } = useMenusStore(s => s.menus['itemSelector']);
    const searchRef = useRef<HTMLElement|null>(null);

    const itemsPartial:Map<string, ItemPartial> = useItemsStore(s => s.itemsPartial);

    const [filteredItems, setFilteredItems] = useState<Set<string>>(new Set());

    const [searchValue, setSearchValue] = useState<string>('');

    function onSearchValueSet(value:string) {
        setSearchValue(value);
        filterItems(value);
    };

    function filterItems(value:string) {
        if (!itemsPartial) return;

        const filtered:Array<string> = Array.from(itemsPartial).filter(([key, item]:[key:string, item:ItemPartial]) => {
            if (!key || !item || !item.hasOwnProperty('name') || !item.name) return false;

            return (key.includes(value) || item?.name?.includes(value));
        }).map(([key]) => key);

        setFilteredItems(new Set(filtered));
    };

    useEffect(() => {
        if (open) { 
            requestAnimationFrame(() => {
                setSearchValue('');
                setFilteredItems(new Set(itemsPartial.keys()));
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
                    filteredItems && Array.from(filteredItems).map((itemId:string) => 
                        <div className={entryStyling +(selectedItem===itemId ? 'bg-blue-500' : '')}
                            onClick={(e) => {
                                e.stopPropagation();

                                //selectItem(itemId);
                                closeMenu('itemSelector')
                            }}
                        >
                            <p className={pStyling}>{ itemsPartial.get(itemId)?.name }</p>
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