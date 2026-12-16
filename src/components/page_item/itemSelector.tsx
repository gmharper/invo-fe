import { memo } from "react";

import { getIconComponent } from "@/types/itemTypes";

import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

const ItemSelector = memo(function ItemSelector({ selectedItem }:{ selectedItem:string|null }) {
    const item:any|null|undefined = useItemsStore(s => { 
        if (!selectedItem || !s.items.has(selectedItem)) return null;

        const Item = s.items.get(selectedItem);
        if (!Item) return null;

        return Item;
    });

    return (
        <div className='panel2 flex flex-row w-64 h-7 ring-1 rounded-md items-center px-2 cursor-pointer'
            onClick={(e:any) => {
                toggleMenu('itemSelector', { el:e.currentTarget, props:{ selected:selectedItem } });
            }}  
        >
            <div className='flex w-6 h-6 items-center p-1'>
            { getIconComponent(item?.type, 'icon flex w-5 h-full items-center') }
            </div>

            <p className='text flex w-full h-full items-center font-bold px-2 truncate pointer-events-none select-none'>{ item?.name ?? 'No item selected' }</p>

            <div className='flex-1' />

            <ArrowDropDown className='icon text-black flex h-full p-[1px] items-center' />
        </div>
    )
});

export default ItemSelector;