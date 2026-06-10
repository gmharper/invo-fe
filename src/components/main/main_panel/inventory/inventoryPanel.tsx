// IMPORTS
import { useCallback, useState, useRef } from "react"
import { Inventory, InventorySlot } from '@/classes'
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state"

// COMPONENTS
import { ButtonRound } from '@/components/style';
import { Slot } from "./index";

import { PlusIcon, Squares2X2Icon, Bars4Icon, EllipsisHorizontalIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline"
import { Tooltip } from 'react-tooltip'

// TYPE DECLARATIONS
type InventoryProps = {
    inventory:Inventory,
    setInventory:any,
    selectedSlotIdx:number,
    setSelectedSlotIdx:any
};

type InventoryAction = [
    slot_from:InventorySlot, 
    slot_to:InventorySlot
];

const tw_cols:any = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
    7: 'grid-cols-7',
    8: 'grid-cols-8',
    9: 'grid-cols-9',
    10: 'grid-cols-10',
    11: 'grid-cols-11',
    12: 'grid-cols-12',
    13: 'grid-cols-13',
    14: 'grid-cols-14',
    15: 'grid-cols-15',
    16: 'grid-cols-16'
};

const { setSelectedSlotIdx } = useUIStore.getState();
const { openMenu, toggleMenu } = useMenusStore.getState();
const { addSlot, deleteSlot } = useInventoriesStore.getState();

function InventoryPanel ({ inventoryId }:{
    inventoryId:string|null,
}):React.JSX.Element {
    const [displayType, setDisplayType] = useState('grid')
    const [inventoryLoading, setInventoryLoading] = useState(false)

    const columns:number|undefined = useInventoriesStore(s => {
        if (!(s.inventories instanceof Map)) return undefined;
        if (!s.inventories?.get(inventoryId ?? '') || !s.inventories?.get(inventoryId ?? '')?.hasOwnProperty('columns')) return undefined;

        return s.inventories?.get(inventoryId ?? '')?.columns
    });

    const slots:Array<InventorySlot>|undefined = useInventoriesStore(s => {
        if (!(s.inventories instanceof Map)) return undefined;
        if (!s.inventories?.get(inventoryId ?? '') || !s.inventories?.get(inventoryId ?? '')?.hasOwnProperty('slots')) return undefined;

        return s.inventories?.get(inventoryId ?? '')?.slots
    })

    // DRAG AND DROP
    const ghostSlotRef = useRef(null)
    function setGhostSlot(props:any) {
        if (props.hasOwnProperty('x') && props.hasOwnProperty('y')) {
            //ghostSlotRef.current.style.transform = `translate3d(${props.x}px, ${props.y}px, 0)`
        };
    };

    console.log('<InventoryPanel> rerender')

    return (
        <div className='flex flex-col w-full h-full overflow-hidden p-3'
            onDragOver={(e:any) => { e.preventDefault() }}
        >
            <div className='flex flex-row h-8 px-8 items-center'>
                <div className='flex flex-row w-16 h-6 items-center'>
                    { /* Grid View */ }
                    <div className={'flex-1 h-full rounded-l-2xl px-2 py-1 border-r-1 border-zinc-700 cursor-pointer ' +(displayType==='grid'? 'bg-sky-300' : 'bg-white')}
                        onClick={() => { setDisplayType('grid') }}
                        data-tooltip-id='list_type_tooltip' data-tooltip-content='Grid View'
                    >
                        <Squares2X2Icon className='w-full h-full text-black'/>
                    </div>

                    { /* Row View */ }
                    <div className={'flex-1 h-full rounded-r-2xl px-2 py-1 cursor-pointer ' +(displayType==='row'? 'bg-sky-300' : 'bg-white')}
                        onClick={() => { setDisplayType('row') }}
                        data-tooltip-id='list_type_tooltip' data-tooltip-content='Row View'
                    >
                        <Bars4Icon className='w-full h-full text-black'/>
                    </div>
                </div>

                <div className='w-4'/>

                <ButtonRound icon={<EllipsisHorizontalIcon className='text-black' />} 
                    handlePress={(e:any) => {
                        toggleMenu('inventoryOptions', e.currentTarget);
                    }} 
                />
            </div>
        { inventoryLoading? 
            <div><p className='text-black'>Loading...</p></div>
            :
            <>
                { /* Inventory */ }
                <div className='flex w-full h-full overflow-x-hidden items-start justify-center py-2 px-1'>
                { slots && slots.length > 0 &&
                    <div className={`grid gap-y-2 gap-x-2 ` +(displayType==='row'? 'grid-cols-1 w-full' : `${tw_cols[columns ?? 3]}`) } >
                    { slots.map((slot, i) => 
                        <Slot
                            inventoryId={inventoryId}
                            idx={i}
                            slotId={slot.id}
                            itemId={slot.item}
                            displayType={displayType}
                        />
                    ) }
                        <div className='max-w-16 max-h-16 w-16 h-16 bg-white rounded-xl place-items-center overflow-hidden cursor-pointer focus:bg-blue hover:border-yellow ' 
                            onClick={() => { addSlot('') }}
                            data-tooltip-id='add_slot_tooltip' data-tooltip-content='Add Slot'
                        >
                            <PlusIcon className='text-zinc-500'/>
                        </div>
                    </div>
                }
                </div>
            </>
        }   
            <Tooltip id='list_type_tooltip' place='bottom'/>
            <Tooltip id='add_slot_tooltip' place='bottom'/>

            { /* GHOST SLOT */ }
            {/* <div className={'absolute top-0 left-0 flex w-16 h-16 bg-white rounded-md cursor-none select-none ' +(holdingSlot? 'visible' : 'invisible')}
                ref={ghostSlotRef}
            >
            </div> */}
        </div>
    )
}

export default InventoryPanel