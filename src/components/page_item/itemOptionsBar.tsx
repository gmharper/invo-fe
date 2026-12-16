import { memo, useContext } from "react";

// COMPONENTS
import { ItemSelector, ItemTabs } from ".";
import { ArrowLeftIcon, StarIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import { ArrowDropDown } from "@mui/icons-material";
import OpenOptionsButton from "../style/openOptionsButton";
import { ItemTypeSelector } from "../style/item";

// STATE
import type { StoredItem } from "@/schema/item/itemSchema";
import { useItemsStore, useMenusStore, useUIStore, useUserStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setItem, setItemProp } = useItemsStore.getState();
const { setProperty } = useUIStore.getState();
const { setFavourites } = useUserStore.getState();

const ItemOptionsBar = memo(function ItemOptionsBar({ item }:{ item:StoredItem|null|undefined }) {
    const isFavourited:boolean|undefined = useUserStore(s => { 
        if (!s.favourites || !s.favourites.items || !item || !item._id) return false;

        return s.favourites?.items?.includes(item._id);
    });

    function onColorChanged(props:any) {
        if (!item || !item._id || !props || !props.color || !props.color.hex) return;

        const { setItem } = useItemsStore.getState();

        setItem(item?._id, { color:props.color.hex });
    };

    return (
        <div className='flex w-full px-2 py-2'>
            <div className='flex flex-row w-full max-h-6 h-6 items-center space-x-2'>
                <div className='panel2 flex max-w-6 w-6 h-full ring-1 rounded-md p-1 cursor-pointer'
                    onClick={() => {
                        
                    }}
                >
                    <ArrowLeftIcon className='icon select-none' />
                </div>

                { item &&
                <>
                    { /* ITEM COLOR */ }
                    <div className='panel2 w-4 h-4 ring-1 rounded-full cursor-pointer'
                        style={{
                            backgroundColor: item?.color ?? 'transparent'
                        }}
                        onClick={(e:any) => {
                            toggleMenu('colorPicker', { el:e.currentTarget, onClick:onColorChanged, props:{ id:item._id, color:item?.color ?? 'transparent'} })
                        }}
                    />

                    { /* NAME */ }
                    <input className='input flex w-100 h-full ring-1 rounded-md text-sm px-2'
                        value={item?.name ?? ''}
                        onChange={(e:any) => {
                            if (!item || !item._id) return;
                            setItem(item._id, { name:e.target.value });
                        }}
                    />

                    {/* <ItemTypeSelector 
                        itemId={item?._id ?? null} 
                        selectedType={item?.type ?? null} 
                        showName={true} 
                        styling='w-32' 
                        onSelect={(key:string) => {
                            if (!item || !item._id) return;
                            setItem(item._id, { type:key });
                        }} 
                    /> */}

                    <div className='flex-1' />

                    { /* FAVOURITE */ }
                    <div className='flex w-5 h-5 items-center cursor-pointer'
                        onClick={() => {
                            if (!item || !item._id) return;

                            setFavourites('items', item?._id);
                        }}
                    >
                    {
                        isFavourited ? <StarIconSolid className='icon flex items-center justify-center'/>
                        : <StarIcon className='icon flex items-center justify-center'/>
                    }
                    
                    </div>

                    <OpenOptionsButton styling='max-w-6 w-6 h-full'
                        fn={(e:any) => { 
                            if (!item || !item._id) return;
                            toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:item._id } })
                        }} 
                    />
                </>
                }
            </div>
        </div>
    )
});

export default ItemOptionsBar;