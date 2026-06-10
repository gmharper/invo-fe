// IMPORTS
import { memo } from "react"

// COMPONENTS
import { PlusIcon, EllipsisHorizontalIcon, TrashIcon } from "@heroicons/react/24/outline";

// TYPES
import itemTypes from "@/types/itemTypes";
import { useInventoriesStore, useMenusStore } from "@/state";

const { toggleMenu } = useMenusStore.getState()
const { deleteSlot } = useInventoriesStore.getState()

const RowSlot = memo(function RowSlot({ inventoryId, idx, name, type, icon, item, slotHover }:{
    inventoryId:string,
    idx:number,
    name:string|undefined,
    type:string|undefined,
    icon:string|undefined,
    item:string|null|undefined,
    slotHover:boolean,
}):React.JSX.Element {
    console.log(Boolean(item))

    return (
        <div className='flex flex-row w-full h-8 p-1 items-center space-x-1'>
            { /* Item Icon */ }
            <div className='flex h-full rounded-md p-1'>
                { type && Object.keys(itemTypes).includes(type)? itemTypes[type].iconComponent : itemTypes['any'].iconComponent}
            </div>

            { /* Item Name */ }
            <div className='flex h-full place-items-center'>
                <p className='flex h-full text-black'>
                    { name ?? '' }
                </p>
            </div>    
            
            <div className='flex-1' />
            
            { slotHover &&
                <button className='flex w-6 ring-1 ring-gray-300 rounded-full p-1'
                    onClick={(e) => { 
                        e.stopPropagation();
                        toggleMenu('slotOptions', e.currentTarget);
                    }}>
                    <EllipsisHorizontalIcon className='w-full h-full text-black font-bold'/>
                </button>
            }
            { slotHover &&
                <button className='flex w-6 ring-1 ring-gray-300 rounded-full p-1'
                    onClick={(e) => { 
                        e.stopPropagation();
                        deleteSlot(inventoryId, idx);
                    }}>
                    <TrashIcon className='w-full h-full text-black font-bold'/>
                </button>
            }
        </div>
    )
});

export default RowSlot;