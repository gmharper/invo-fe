import { useContext } from "react"
import type { Inventory, InventorySlot } from "../../classes"
import { AppContext } from "../../App"

type Props = {
    slots:Array<any>,
    columns:number,
    size:string,
    interactable:boolean,
    onSlotClicked:Function
}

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
}

function MiniInventory({ slots=[], columns=6, size='w-4 h-4 ', interactable=false, onSlotClicked=()=>{} }:Props) {
    return (
        <div className={'grid p-2 gap-1 select-none ' +(tw_cols[columns])}>
        { slots && slots.length > 0?
            slots.map((slot:any, i:number) => {
                return (
                    <>
                    {   i<200? interactable?
                            <div className='cursor-pointer' onClick={() => { onSlotClicked(i)}}/>
                            :
                            <div className={'' +size +(slot.hasOwnProperty('item') && slot.item? 'bg-green-500' : 'bg-zinc-700') } />
                        : <></>
                    }
                    </>
                )})
            : <></>
        }
        </div>
    )
}

export default MiniInventory