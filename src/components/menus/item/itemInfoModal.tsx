import { memo } from "react";

// COMPONENTS
import { Menu } from "@/components/style";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
import type { StoredItem } from "@/schema/item/itemSchema";

const ItemInfoModal = memo(function ItemInfoModal({ menu }:{ menu:any }) {
    const itemInfoMenu = useMenusStore(s => s.menus.get('itemInfo'));

    const item:StoredItem|null|undefined = useItemsStore(s => {
        if (!itemInfoMenu || !itemInfoMenu.id) return null;
        const id:string = itemInfoMenu.id;

        if (!s.items || !s.items.has(id)) return null;

        const item = s.items.get(id);
        if (!item) return null;

        return item;
    })

    return (
        <Menu id={'itemInfo'} menu={menu} isFloating={true}>
            <div className='flex flex-col w-60 h-60'>
                <p className='white'>{ item?.name ?? '' }</p>
            </div>
        </Menu>
    )
});

export default ItemInfoModal;