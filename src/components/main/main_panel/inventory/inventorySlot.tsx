// IMPORTS
import { useContext, useEffect, useState, type Dispatch, type SetStateAction, memo, use } from "react"

// COMPONENTS
import { GridSlot, RowSlot } from './'

import { InventorySlot, Item } from "../../../../classes"
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state"
import { useItemsStore } from "@/state/itemsStore"


const colors:any = {
    '0': 'bg-white ',
    '1': 'bg-orange-400 ',
    '2': 'bg-green-500 ',
    '3': 'bg-gray-500 '
};

const { setSelectedSlotIdx, setSelectedItem } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();
const { getSlot } = useInventoriesStore.getState();

const Slot = memo(function Slot({ 
        inventoryId, idx, slotId, itemId, displayType, 
    }:{
        inventoryId:string|null, 
        idx:number, 
        slotId:string|null|undefined,
        itemId:string|null|undefined
        displayType:string,
    }):React.JSX.Element {
    const name:string|undefined = useItemsStore(s => s.items.get(itemId ?? '')?.name);
    const type:string|undefined = useItemsStore(s => s.items.get(itemId ?? '')?.type);
    const icon:string|undefined = useItemsStore(s => s.items.get(itemId ?? '')?.icon);
    const progress:number|undefined = useItemsStore(s => s.items.get(itemId ?? '')?.progress);

    const isSelected:boolean = useUIStore(s => s.selectedSlotIdx===idx);

    const [slotHover, setSlotHover] = useState(false)

    const [imageLoading, setImageLoading] = useState(false)
    const [imageError, setImageError] = useState(false)

    console.log('<Slot> rerender', idx, name)

    return (
        <div className={'flex rounded-xl place-items-center cursor-pointer ring-1 ring-gray-300 select-none '
                +colors[String(progress)]
                +(isSelected? 'ring-2 ring-sky-300 ' : 'hover:ring-2 hover:ring-fuchsia-500 ')
            }
            key={inventoryId + '_' +idx}
            draggable={false}
            onDragOver={(e:any) => { e.preventDefault() }}
            onDragStart={(e:any) => { e.preventDefault() }}
            onClick={() => { 
                setSelectedSlotIdx(idx)
                setSelectedItem(itemId ?? null)
            }}
            onPointerOver={ () => { setSlotHover(true) }}
            onPointerOut={ () => { setSlotHover(false) }}
            onPointerDown={(e:any) => { 
                e.preventDefault()
                e.stopPropagation()
                if (!idx) return;
                // start dragging
            }}
            onPointerUp={(e:any) => { 
                e.preventDefault()
                e.stopPropagation()
                // end dragging
            }}
        >
        {
            displayType==='grid'?
            <GridSlot 
                inventoryId={inventoryId ?? ''} 
                idx={idx} 
                name={name} 
                type={type} 
                icon={icon}
                item={itemId}
                slotHover={slotHover}
            />
            : displayType==='row'?
            <RowSlot 
                inventoryId={inventoryId ?? ''} 
                idx={idx} 
                name={name} 
                type={type} 
                icon={icon}
                item={itemId}
                slotHover={slotHover}
            />
            : <></>
        }
        </div>
    )
});

export default Slot;