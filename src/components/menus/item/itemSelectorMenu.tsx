import { memo, useEffect, useState } from "react";

import { getIconComponent } from "@/types/itemTypes";

// STATE
import { Menu, MenuEntry } from '@/components/style';
import { useItemsStore, useMenusStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu }:{
    menu:any
}) {
    const items = useItemsStore(s => s.items);

    const itemSelectorMenu:any|undefined|null = useMenusStore(s => s.menus.get('itemSelector'));

    const [search, setSearch] = useState<string|null>(null);
    const [filteredItems, setFilteredItems] = useState<Array<[string, any]>>([...items])

    const filterItems = () => {
        if (!search || (search==="")) {
            setFilteredItems([...items]);
            return;
        };

        const newItems = [...items].filter(([key, item]:[key:string, item:any]) => {
            if (!search) return true;
            if (!item || !item._id || !item.name) return false;

            return (item._id.includes(search) || item.name.includes(search));
        });

        setFilteredItems(newItems);
    };

    useEffect(() => {
        filterItems();
    }, [search]);

    return (
        <Menu id='itemSelector' menu={menu}>
            <div className='flex flex-col w-60 max-h-100'>
                {/* SEARCH */}
                <input className='input ring-1'
                    value={search ?? ''} 
                    onChange={(e:any) => {
                        setSearch(e.target.value);
                    }}
                    onPointerDown={(e:any) => {
                        e.stopPropagation();
                    }}
                />

                <div className='flex flex-col w-full h-full overflow-y-scroll'>
                { 
                    filteredItems.map(([key, item]:[key:string, item:any]) => {
                        return (
                            <MenuEntry 
                                id={'itemSelector'}
                                text={item?.name} 
                                icon={getIconComponent(item.type, 'flex max-w-4 w-4 max-h-4 h-4 items-center justify-center')} 
                                isSelected={key===(itemSelectorMenu.props?.selected)}
                                onClick={() => {
                                    itemSelectorMenu.onClick(key);
                                }}
                            />
                        )
                    })
                }
                </div>
            </div>
        </Menu>
    )
});

export default ItemSelectorMenu;