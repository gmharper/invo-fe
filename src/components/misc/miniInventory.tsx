import { useState } from "react"

import type { StoredSlot } from "../../schema/inventory/inventorySlotSchema";
import { FloatingPortal } from "@floating-ui/react";
import { useMenu } from "@/scripts/hooks";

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

function MiniInventory({ slots, columns=6, styling='w-4 h-4 ', interactable=false, onSlotClicked=(idx:number)=>{} }:{
    useInventory?:boolean
    slots:Array<StoredSlot>|Array<{ item:string, type:string }|null>,
    columns?:number,
    styling?:string,
    interactable?:boolean,
    onSlotClicked?:(idx:number)=>void
}) {
    const [slotHover, setSlotHover] = useState<any|null>(null);

    const slotModal = useMenu('bottom-start', 5);

    function SlotModal() {
        return (
            <FloatingPortal>
                <div className='panel2 absolute flex w-16 h-8 ring-1 rounded-sm'
                    ref={slotModal.refs.setFloating}
                    style={{
                        ...slotModal.floatingStyles
                    }}
                    {...slotModal.getFloatingProps()}
                >
                </div>
            </FloatingPortal>
        )
    };

    return (
        <div className={'grid p-2 gap-1 select-none ' +(tw_cols[columns ?? 6])}>
        { slots && slots.length > 0?
            slots.map((slot:any, i:number) => {
                return (
                    <div className='panel2 flex w-4 h-4 ring-1 cursor-pointer'
                        ref={slotModal.refs.setReference}
                        style={{
                            backgroundColor: (slot && slot.item)? 'green' : 'transparent'
                        }}
                        onClick={() => {}}
                        onPointerEnter={(_e:any) => {
                            if (!slot || !slot.item) return setSlotHover(null);

                            setSlotHover({ slot:slot });
                        }}
                        onPointerLeave={() => {
                            setSlotHover(null);
                        }}
                    />
                )})
            : <></>
        }
        { slotHover && <SlotModal /> }
        </div>
    )
};

export default MiniInventory;