import { memo } from "react";

import type { StoredItem } from "@/schema/item/itemSchema";
import { priorityTypes } from "@/types";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { setItem, setItemProp } = useItemsStore.getState();
const { toggleMenu } = useMenusStore.getState();

const rowStyling = 'flex flex-row w-full h-6 justify-start'
const pStyling = 'flex text text-xs select-none ';

const ItemProperties = memo(function ItemProperties({ item }:{ item:StoredItem|null|undefined }) {
    if (!item) return <></>;

    return (
        <div className='flex flex-row w-full min-h-40 h-40 space-x-2 border-t-1 border-zinc-900 overflow-hidden'>
            <div className='flex flex-col w-100 space-y-2 border-r-1 border-zinc-900'>
                <p className='flex text text-sm font-bold items-center justify-start px-2 py-1'>Description</p>
                { /* DESCRIPTION */ }
                <textarea className='flex w-full h-full ring-1 p-2 text-sm'
                    value={item.description ?? ''}
                    onChange={(e:any) => {
                        if (!item || !item._id) return;
                        setItem(item._id, { 'description': e.target.value });
                    }}
                />
            </div>

            <div className='flex flex-col h-full border-r-1 border-zinc-900 px-2 py-1'>
                <div className={rowStyling}>
                    <p className={pStyling +'min-w-32 w-32'}>Created by</p>
                    <div className='flex-1' />
                    <p className={pStyling +'max-w-40 w-40 hover:underline truncate'}
                        onClick={() => {

                        }}
                    >
                        { item.author }
                    </p>
                </div>

                <div className={rowStyling}>
                    <p className={pStyling +'min-w-32 w-32'}>Creation date</p>
                    <div className='flex-1' />
                    <p className={pStyling}>{ item.createdAt && new Date(item.createdAt).toLocaleDateString() }</p>
                </div>
            </div>

            <div className='flex flex-col w-100 h-full border-r-1 border-zinc-900 px-2 py-1'>
                <div className={rowStyling}>
                    <p className={pStyling}>Priority</p>
                    <div className='flex-1' />

                    <div className='panel2 flex w-32 ring-1 rounded-sm items-center px-2 cursor-pointer'
                        onClick={(e:any) => { toggleMenu('priorities', { el:e.currentTarget }); }}
                    >
                        <p className={pStyling}>{ priorityTypes[item?.priority ?? 0].name }</p>
                    </div>
                </div>

                <div className={rowStyling}>
                    <p className={pStyling}>Progress</p>
                    <div className='flex-1' />

                    <div className='panel2 flex w-32 ring-1 rounded-sm items-center px-2 cursor-pointer'
                        onClick={(e:any) => { toggleMenu('progresses', { el:e.currentTarget }) }}
                    >
                        <p className={pStyling}>{ item.progress }</p>
                    </div>
                </div>

                <div className={rowStyling}>
                    <p className={pStyling}>Date due</p>
                    <div className='flex-1' />
                    <input 
                        type={'date'}
                        value={Number(item.dateDue)}
                        onChange={(e:any) => {
                            if (!item || !item._id) return;
                            setItem(item._id, { 'dateDue': e.target.value })
                        }}
                    />
                </div>  
            </div>
        </div>
    )
});

export default ItemProperties;