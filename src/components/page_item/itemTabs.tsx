import { memo, useState } from "react";

// COMPONENTS
import { TabButton } from "@/components/style";
import { PlusIcon } from "@heroicons/react/24/outline";

import { type ItemDataRecord } from "@/schema/item/itemSchema";

// STATE
import { useMenusStore, useUIStore, useItemsStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { openMenu } = useMenusStore.getState();
const { setItem } = useItemsStore.getState();

const tabStyling:string = 'flex h-6 ring-1 rounded-t-lg items-center justify-center cursor-pointer px-2 hover:bg-zinc-800 '

const ItemTabs = memo(function ItemTabs({ _id, itemType, dataTabs, selectedData }:{ 
    _id:string|null,
    itemType?:string, 
    dataTabs:Map<string, ItemDataRecord>,
    selectedData:string|null
}) {
    const selectedTab = useUIStore(s => s.pageItemProps?.selectedTab);

    const tabs:Record<string,any> = {
        'properties':   { name:'Properties' },
        'data':         { name:'Data' },
        'comments':     { name:'Comments' },
        'history':      { name:'History' }
    };

    const Tab = ({ tabId, text }:{ tabId:string, text:string }) => {
        return (
            <div className={tabStyling +(selectedTab===tabId? 'accent' : 'hover:bg-zinc-800 ')}
                onClick={() => { setProperty('pageItemProps', { selectedTab:tabId })}}
            >
                <p className='text text-xs select-none'>{ text }</p>
            </div>
        )
    };

    const DataTab = ({ tabId, text }:{ tabId:string, text:string }) => {
        return (
            <div className={tabStyling +'w-16 ' +((selectedTab==='data' && selectedData===tabId)? 'accent ' : 'hover:bg-zinc-800 ')}
                onClick={() => { 
                    setProperty('pageItemProps', { selectedTab:'data' });
                    setItem(_id, { 'selectedData':tabId });
                }}
            >
                <p className='text text-xs select-none'>{ text }</p>
            </div>
        )
    };

    return (
        <div className='flex flex-row w-full px-3 space-x-2 border-b-1 border-zinc-900'>
            { /* CREATE NEW TAB */ }
            <div className={tabStyling +'w-8'}
                onClick={(e:any) => {
                    if (!_id || itemType==="") return;
                    openMenu('itemNewDataTab', { open:true, el:e.currentTarget, id:_id });
                }}
            >
                <PlusIcon className='icon flex w-4 h-4' />
            </div>

            {
                [...dataTabs].map(([_id, dataTab]:[_id:string, dataTab:any]) =>
                    <DataTab tabId={_id} text={dataTab.name} />
                )
            }

            <div className='flex-1' />

            <Tab tabId={'custom_props'} text={'Custom props'} />
            <Tab tabId={'comments'} text={'Comments'} />
            <Tab tabId={'history'} text={'History'} />
        </div>
    )
});

export default ItemTabs;