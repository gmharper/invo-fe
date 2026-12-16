import { memo, useContext } from "react";
import { AppContext } from "@/App";
import { useNavigate } from "react-router";

// COMPONENTS
import OpenOptionsButton from "@/components/style/openOptionsButton";
import { ItemTypeSelector } from "@/components/style/item";
import { ArrowRightIcon, StarIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

// STATE
import { useItemsStore, useMenusStore, useUIStore, useUsersStore } from "@/state";
import type { StoredItem } from "@/schema/item/itemSchema";
const { toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();
const { setItem } = useItemsStore.getState();
const { setUserFavourites } = useUsersStore.getState();

const ItemOptionsBar = memo(function ItemOptionsBar({ itemId, item }:{ itemId:string|null|undefined, item:StoredItem }) {
    const { loggedInUsername } = useContext(AppContext);

    const navigate = useNavigate();

    const isFavourited:boolean|null|undefined = useUsersStore(s => {
        if (!loggedInUsername || !itemId || !s.users.has(loggedInUsername)) return null;

        const user = s.users.get(loggedInUsername);
        if (!user || !user.favourites || !user.favourites.items) return null;
        
        return user?.favourites.items.includes(itemId);
    })

    function onColorChanged(props:any) {
        if (!itemId || !props || !props.color || !props.color.hex) return;

        const { setItem } = useItemsStore.getState();

        setItem(itemId, { color:props.color.hex });
    };

    return (
        <div className='flex flex-row w-full min-h-6 h-6 space-x-2 items-center'>
            { /* ITEM COLOR */ }
            <div className='flex min-w-4 w-4 h-4 ring-1 rounded-full cursor-pointer'
                style={{
                    backgroundColor: item?.color ?? 'transparent'
                }}
                onClick={(e:any) => {
                    if (!item._id) return;

                    toggleMenu('colorPicker', { el:e.currentTarget, onClick:onColorChanged, props:{ id:item._id, color:item?.color ?? 'transparent'} })
                }}
            />

            { /* ITEM NAME */ }
            <input className='input flex w-100 h-full ring-1 rounded-md text-sm px-2'
                value={item?.name ?? ''}
                onChange={(e:any) => {
                    if (!item || !item._id) return;
                    setItem(item._id, { name:e.target.value });
                }}
            />

            { /* ITEM TYPE */ }
            {/* <ItemTypeSelector itemId={item?._id ?? null} selectedType={item?.type ?? null} showName={true} styling='w-32' /> */}

            { /* FAVOURITED */ }
            <div className='flex min-w-6 w-6 h-6 cursor-pointer'
                onClick={() => {
                    if (!itemId || !loggedInUsername) return;
                    setUserFavourites(loggedInUsername, 'items', itemId);
                }}
            >
                { isFavourited? <StarIconSolid/> : <StarIcon /> }
            </div>

            <div className='flex-1' />

            { /* ITEM OPTIONS */ }
            <OpenOptionsButton styling='flex min-w-6 w-6 h-full ' 
                fn={(e:any) => { 
                    if (!itemId) return;
                    toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:itemId } })
                }} 
            />

            { /* OPEN ITEM PAGE */ }
            <div className='flex min-w-6 w-6 ring-1 rounded-md p-1 cursor-pointer'
                onClick={() => {
                    setProperty('pageItemProps', { selectedItem:itemId });
                    navigate("/item")
                }}
            >
                <ArrowRightIcon />
            </div>
        </div>
    )
});

export default ItemOptionsBar;
