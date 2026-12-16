import type { StoredItem } from "@/state";

import ItemsList from "@/components/style/itemsList/itemsList";
import { useState } from "react";

function CustomPropsList({ item }:{
    item:StoredItem
}):React.JSX.Element {
    if (!item || !item.hasOwnProperty('customProps')) return <></>;    

    const [selectedIdx, setSelectedIdx] = useState<number|null>(null);
    const [hoverIdx, setHoverIdx] = useState<number|null>(null);
    
    const ListItem = (item:any, idx:number) => {
        return (
            <div className={'flex flex-row w-full items-center justify-left space-x-1 pl-1 py-[1px] ' +(selectedIdx===idx? 'bg-zinc-600' : '')}
                onClick={() => { setSelectedIdx(idx)}}
                onMouseEnter={() => { setHoverIdx(idx) }}
                onMouseLeave={() => { setHoverIdx(null) }}
            >
                <input className='text-xs rounded-sm'
                    value={ item?.name ?? '' }
                    onChange={(_e:any) => {  }}
                />

                <div className='flex-1' />

                <div onClick={(_e:any) => {
                    // setTypesMenuAnchor(e.currentTarget)
                    // setTypesMenuOpen(true)
                }}>
                    <p className='white text-xs'>{ }</p>
                </div>

                { (hoverIdx===idx)?
                <div className='flex w-4 h-full cursor-pointer items-center' 
                    onClick={() => { }}
                >
                    <p className='white text-xs'>{ 'x' }</p>
                </div>
                : <div className='flex w-4 h-full'/>
                }
            </div>
        )
    };

    return (
        <div>
            <ItemsList items={Array.from(item?.customProps ?? [])} entryComponent={ListItem}/>
        </div>
    )
};

export default CustomPropsList;