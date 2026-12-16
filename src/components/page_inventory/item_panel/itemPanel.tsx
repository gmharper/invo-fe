// IMPORTS
import { memo, useContext, useState } from "react";
import { AppContext } from '@/App';

// SCRIPTS
import { getLastModified } from '@/scripts/utility';

// COMPONENTS
import { AnyPanel, 
    ItemOptionsBar,
    TextPanel, ApiPanel, TicketPanel, FunctionPanel,
    CustomPropsList,
    NewItemPanel
} from ".";

import HistoryPanel from "../../misc/historyPanel";
import CommentsPanel from "../../misc/commentsPanel";

import { CircularProgress } from "@mui/material";
import { PanelRow, ListRow, TabButton, TagsBar } from '@/components/style';
import { Tooltip } from "react-tooltip";

import { Link } from "@mui/icons-material";

// STATE
import { useUIStore, useInventoriesStore, useItemsStore } from "@/state";
import type { StoredItem } from "@/schema/item/itemSchema";
const { setProperty } = useUIStore.getState();
const { setItemProp } = useItemsStore.getState();

const selectorStyling = 'panel2 flex w-40 min-h-full h-full ring-1 rounded-sm items-center cursor-pointer px-2'

const ItemPanel = memo(function ItemPanel ({ inventoryId }:{
    inventoryId:string|null|undefined
}):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext);

    const hydrated:boolean = useItemsStore(s => s.hydrated);

    const slotIdx:number|undefined = useUIStore(s => s.pageInventoryProps?.selectedSlot);
    const selectedItem:string|null|undefined = useInventoriesStore(s => { 
        if (!inventoryId || slotIdx===undefined || slotIdx < 0) return null;

        const inventory = s.inventories.get(inventoryId);
        if (!inventory || !inventory.hasOwnProperty('slots') || !inventory.slots || slotIdx >= inventory.slots.length) return null;

        return inventory.slots[slotIdx].item;
    })

    const item:StoredItem|null|undefined = useItemsStore(s => {
        if (!selectedItem || !s.items || !s.items.has(selectedItem)) return null;

        const item = s.items.get(selectedItem);
        if (!item) return null;

        return item;
    });

    const selectedTab = useUIStore(s => s.pageInventoryProps?.selectedItemTab);

    const [itemError, setItemError] = useState(null);

    // For testing, delete later
    const [customProps, setCustomProps] = useState([]);

    function setSelectedTab(tab:string) {
        setProperty('pageInventoryProps', { selectedItemTab: tab });
    };
    
    return (
        <div className='flex relative w-full h-full border-l-1 border-zinc-900'>
            <div className='bar flex w-full h-full items-center justify-center p-3'>
            {  !hydrated? <CircularProgress />
                :
                !item? (slotIdx !== null && slotIdx !== undefined) ? <NewItemPanel inventoryId={inventoryId} slotIdx={slotIdx} /> : <></>
                : <div className='flex flex-col w-full h-full space-y-2'>
                    <ItemOptionsBar itemId={selectedItem} item={item} />

                    { /* Tags */}
                    <TagsBar isEditor={false} type='item' _id={item?._id} tags={item?.tags ?? []} />

                    { /* TAB BAR */ }
                    <div className='flex flex-row w-full h-8 px-2'>
                        <TabButton id={'properties'} text={'Properties'} selected={selectedTab} setSelected={setSelectedTab}/>
                        <TabButton id={'data'} text={'Data'} selected={selectedTab} setSelected={setSelectedTab}/>
                        <div className='flex-1' />
                        <TabButton id={'comments'} text={'Comments'} selected={selectedTab} setSelected={setSelectedTab}/>
                        <TabButton id={'history'} text={'History'} selected={selectedTab} setSelected={setSelectedTab}/>
                    </div>

                    <div className='divider mb-4 -mx-3'/>

                    { (selectedTab==='properties')?
                        <>
                            { /* ICON */ }
                            <PanelRow name='Icon' styling='h-6'>
                                <div className='panel2 flex flex-row w-full'>
                                    <img src={ item?.icon ?? "" } className='max-h-64'/>

                                    <div className='flex-1'/>

                                    <button className='flex w-8 h-full bg-white items-center justify-center' 
                                        onClick={() => {}}
                                        data-tooltip-id='set_icon_url_tooltip' data-tooltip-content='Set Icon url'
                                    >
                                        <Link className='flex text-black'/>
                                    </button>
                                </div>
                            </PanelRow>
                            
                            { /* DESCRIPTION */ }
                            <PanelRow name='Description' />
                            <textarea className='flex w-full min-h-16 h-18 max-h-60 text-xs ring-1 rounded-md p-2 align-top overflow-ellipsis'
                                value={item?.description ?? ""}
                                placeholder={'enter a description...'}
                                onChange={(e:any) => { 
                                    if (!selectedItem) return;
                                    setItemProp(selectedItem, 'description', e.target.value);
                                }}
                            />

                            <div className='divider my-1 -mx-3'/>

                            <TicketPanel item={item} collaborators={[]} />

                            <div className='divider h-[1px] my-1 -mx-3'/>

                            { /* AUTHOR & DATE CREATED */ }
                            <PanelRow name='Author'>
                                <div className='panel2 flex w-full h-full ring-1 rounded-md items-center px-1'>
                                    <p className='text truncate text-sm pointer-events-none select-none'>{ item?.hasOwnProperty('author')? item?.author : '' }</p>
                                </div>
                            </PanelRow>

                            <PanelRow name='Date created'>
                                <div className='panel2 flex w-full h-full ring-1 rounded-md items-center px-1'>
                                    <p className='text truncate text-sm pointer-events-none select-none'>{ item?.createdAt? new Date(item?.createdAt).toLocaleDateString() : '' }</p>
                                </div>
                            </PanelRow>

                        </>
                        : selectedTab==='data' ? <></>
                        : selectedTab==='comments' ? <CommentsPanel comments={[{}, {}, {}]} />
                        : selectedTab==='history' ? <HistoryPanel history={item?.history ?? []} />
                        : <></>
                    }

                    <div className='divider my-1 -mx-3'/>

                    { /* CUSTOM PROPS */ }
                    <ListRow text='CUSTOM PROPS' width='w-32 ' />
                    <div className='flex flex-col w-full'>
                        <CustomPropsList items={customProps} setItems={(items:any) => { setCustomProps(items) }}/>
                    </div>

                    <div className='flex-1' />

                    { /* LAST MODIFIED */ }
                    <p className='text flex w-full text-xs text-left'>
                        { item.hasOwnProperty('history') ? getLastModified(item?.history) : '' }
                    </p>
                </div>
            }

                { /* Tooltips */ }
                <Tooltip id='slot_index_tooltip' place='bottom' />
                <Tooltip id='completed_tooltip' place='bottom' />
                <Tooltip id='set_icon_url_tooltip' place='bottom' />
            </div>

        </div>
    )
});

export default ItemPanel;