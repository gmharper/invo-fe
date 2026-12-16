import { memo } from "react";

import type { StoredItem } from "@/schema/item/itemSchema";

import { progressTypes } from "@/types/progressTypes";
import { priorityTypes } from "@/types/priorityTypes";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { setItem } = useItemsStore.getState();
const { toggleMenu } = useMenusStore.getState();

const rowStyling = 'flex flex-row w-full h-7 items-center space-x-2';
const selectorStyling = 'panel2 flex w-40 h-full ring-1 rounded-md items-center cursor-pointer px-2'
const pStyling = 'text flex w-32 h-full text-sm items-center';

const ItemTicket = memo(function ItemTicket({ item }:{ item:StoredItem|null|undefined }) {
    if (!item) return <></>

    const progress:any = progressTypes[item.progress ?? 0]
    const priority:any = priorityTypes[0]

    return (
        <div className='panel2 flex flex-col w-full h-180 ring-1 rounded-md space-y-2 p-2'>
            { /* TICKET ASSIGNEE */ }
            <div className={rowStyling}>
                <p className={pStyling}>Assignees</p>

                <div className={selectorStyling}>
                    <p className={pStyling}></p>
                </div>
            </div>

            { /* TICKET PROGRESS */ }
            <div className={rowStyling}>
                <p className={pStyling}>Progress</p>

                <div className={selectorStyling}
                    onClick={(e:any) => { toggleMenu('progresses', { el:e.currentTarget }); }}
                >
                    <p className={pStyling}>{ progress.name }</p>
                </div>
            </div>

            { /* TICKET PRIORITY */ }
            <div className={rowStyling}>
                <p className={pStyling}>Priority</p>
                <div className={selectorStyling}
                    onClick={(e:any) => { toggleMenu('priorities', { el:e.currentTarget }); }}
                >
                    <p className={pStyling}>{ priority.name }</p>
                </div>
            </div>

            { /* TICKET DATE DUE */ }
            <div className={rowStyling}>
                <p className={pStyling}>Date due</p>
                <input className='input flex w-40 h-full ring-1 rounded-md text-black text-sm cursor-pointer px-2'
                    type='date'
                    onChange={(e:any) => {  }}
                />
            </div>

            <div className='flex-1' />

            <div className='flex w-full h-64 ring-1 rounded-md overflow-hidden'>
                <div className='flex w-full h-full overflow-x-scroll'>

                </div>
            </div>
        </div>
    )
});

export default ItemTicket;