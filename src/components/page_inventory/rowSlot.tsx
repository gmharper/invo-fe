// IMPORTS
import { memo } from "react"

// COMPONENTS


// TYPES
import { getIconComponent } from "@/types/itemTypes";

// STATE
import { useInventoriesStore, useMenusStore } from "@/state";
import { CircularProgress } from "@mui/material";
const { toggleMenu } = useMenusStore.getState();
const { deleteSlot } = useInventoriesStore.getState();

const RowSlot = memo(function RowSlot({ inventoryId, itemId, idx, item, loading, error }:{
    inventoryId:string,
    itemId:string|null|undefined,
    idx:number,
    item:any|null|undefined,
    loading:boolean,
    error:any|null
}):React.JSX.Element {
    return (
        <div className='flex flex-row w-full h-8 p-1 items-center space-x-1'>
        { loading? <CircularProgress className='flex w-full h-full items-center justify-center' />
        : item?
            <>
            { /* Item Icon */ }
            <div className='flex h-full rounded-md p-1'>
                { getIconComponent(item.type, 'icon flex w-full h-full text-black items-center') }
            </div>

            { /* Item Name */ }
            <div className='flex h-full place-items-center'>
                <p className='text flex h-full text-black'>
                    { item.name ?? '' }
                </p>
            </div>    
            
            <div className='flex-1' />
            
            {/* { slotHover &&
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
            } */}
            </>
            : <></>
        }
        </div>
    )
});

export default RowSlot;