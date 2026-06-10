// IMPORTS
import { useRef, useState, memo } from "react";

// COMPONENTS
import { PlusIcon, EllipsisHorizontalIcon, TrashIcon } from "@heroicons/react/24/outline";

// TYPES
import itemTypes from '@/types/itemTypes'
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state";
import ButtonRound from "../../../style/buttonRound";


const slotTypes = {
    'slot':     { id: 'slot', name: 'Slot' },
    'add':      { id: 'add', name: 'Add' }
};

const { toggleMenu } = useMenusStore.getState();
const { deleteSlot } = useInventoriesStore.getState();

const GridSlot = memo(function GridSlot({ inventoryId, idx, name, type, icon, item, slotHover }:{
    inventoryId:string,
    idx:number,
    name:string|undefined,
    type:string|undefined,
    icon:string|undefined,
    item:string|null|undefined
    slotHover:boolean,
}):React.JSX.Element {
    const slotRef = useRef(null);
    const optionsRef = useRef(null)

    const [imageLoading, setImageLoading] = useState(false)
    const [imageError, setImageError] = useState(false)
    const imageRef = useRef(null);

    return (
        <>
            <div className={'relative flex min-h-16 h-16 min-w-16 w-16 border-0 rounded-xl '}
                draggable={false}
                onDragStart={(e:any) => { e.preventDefault() }}
                onDragOver={(e:any) => { e.preventDefault() }}
            >
                <div className='relative flex flex-col min-h-full w-full p-1 items-center'
                    draggable={false}
                >
                    { /* ITEM NAME */ }
                    <p className='flex w-full text-black text-xs no-select overflow-ellipsis leading-none items-center justify-center'>
                        { name ?? '' }
                    </p>

                    <div className='flex-1' draggable={false}/>

                    { /* ITEM ICON */ }
                    { type &&
                    <div className='absolute bottom-0 w-8 h-3 ring-1 ring-gray-300 rounded-md bg-gray-200'
                        draggable={false}
                    >
                        { Object.keys(itemTypes).includes(type)? itemTypes[type].iconComponent : itemTypes['any'].iconComponent}
                    </div> 
                    }
                </div>
            { slotHover &&
                <ButtonRound 
                    handlePress={(e:any) => {
                        e.stopPropagation()
                        toggleMenu('slotOptions', e.currentTarget);
                    }}
                    icon={<EllipsisHorizontalIcon className='w-full h-full text-black font-bold'/>}
                    styling={'absolute -top-2 left-1'}
                />
            }
            {
                slotHover &&
                <ButtonRound 
                    handlePress={(e:any) => {
                        e.stopPropagation()
                        deleteSlot(inventoryId, idx)
                    }}
                    icon={<TrashIcon className='text-black font-bold'/>}
                    styling={'absolute -top-2 right-1'}
                />
            }
            </div>
        </>
    )
});

export default GridSlot;