import { memo } from "react";

import { CircularProgress } from "@mui/material";

const EntrySlot = memo(function EntrySlot({ inventoryId, itemId, idx, item, loading, error }:{
    inventoryId:string,
    itemId:string|null|undefined,
    idx:number,
    item:any|null|undefined,
    loading:boolean,
    error:any|null  
}) {
    return (
        <div className='flex w-full h-32 ring-1 rounded-md items-center justify-center p-3'>
        { loading? <CircularProgress />
        : <div className='flex flex-row w-full h-full space-x-1'>
            { /* ITEM ICON */ }
            <div className='panel2 flex min-w-26 w-26 h-full ring-1 rounded-md'>
                <img src={item?.icon ?? ''}/>
            </div>

            <div className='flex flex-col w-full h-full'>
                { /* ITEM NAME */ }
                <p className='text w-full h-7 flex text-sm px-2 truncate select-none'>{ item?.name }</p>

                { /* ITEM DESCRIPTION */ }
                <textarea className='flex w-full max-h-full h-full text-xs p-2 select-none'
                    style={{
                        cursor:'default'
                    }}
                    readOnly={true}
                    value={item?.description ?? ""}
                />
            </div>
        </div>    
        }
        </div>
    )
});

export default EntrySlot;