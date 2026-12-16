import { memo, useEffect, useState } from "react";

import { getItemData } from "../../../scripts/api/get/"

// COMPONENTS
import JsonEntries from "@/components/style/json/jsonEntries";
import { TableCellsIcon, NumberedListIcon, Bars3Icon, PlusIcon } from "@heroicons/react/24/outline";
import { DataObject } from "@mui/icons-material";

// STATE
import { useItemsJsonStore, useMenusStore, useUIStore } from "@/state";
const { setProps } = useItemsJsonStore.getState();
const { toggleMenu } = useMenusStore.getState();

const buttonStyling = 'flex h-full ring-1 rounded-sm items-center justify-center cursor-pointer ';
const iconStyling = 'icon flex max-w-4 w-4 max-h-4 h-4 items-center ';

const ItemJson = memo(function ItemJson({ _id }:{ _id:string }) {
    if (!_id) return <></>;

    const view = useUIStore(s => s.pageItemProps?.jsonView);
    const showPath = useUIStore(s => s.pageItemProps?.showPath);

    const json = useItemsJsonStore(s => s.itemsJson?.get(_id));

    return (
        <div className='flex flex-col w-full h-full space-y-2'>
            <div className='panel2 flex flex-row h-6 rounded-sm items-center space-x-2 px-2'>
                <div className={buttonStyling +'w-16 ' +(view==='entries'? 'selected' : 'hovered')}
                    onClick={() => { setProps(_id, { json_view:'entries' }); }}
                >
                    <p className='text text-sm'>Entries</p>
                </div>

                <div className={buttonStyling +'w-16 ' +(view==='json'? 'selected' : 'hovered')}
                    onClick={() => { setProps(_id, { json_view:'json' }); }}
                >
                    <p className='text text-sm'>Json</p>
                </div>

                <div className='flex-1' />

                <div className={buttonStyling +'min-w-6 w-6 ' +(showPath? 'selected' : 'panel2 hovered')}
                    onClick={() => { setProps(_id, { show_path:!showPath }); }}
                    data-tooltip-id={'page_item_tooltip'} data-tooltip-content={"Show full paths"}
                >
                    <p className='text text-xs'>/</p>
                </div>

                <div className={buttonStyling +'min-w-6 w-6 hovered'}
                    onClick={(e:any) => {}}
                    data-tooltip-id={'page_item_tooltip'} data-tooltip-content={"Add entry"}
                >
                    <PlusIcon className={iconStyling} />
                </div>

                <div className={buttonStyling +'min-w-6 w-6 hovered'}
                    onClick={(e:any) => { toggleMenu('jsonOptions', { el:e.currentTarget, props:{ id } })}}
                >
                    <Bars3Icon className={iconStyling}/>
                </div>
            </div>

            {
                (view==='entries' && json)? <JsonEntries dataId={_id} input={json} styling={'h-180'} showPath={showPath} />
                : <></>
            }
        </div>
    )
});

export default ItemJson;