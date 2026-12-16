import { memo } from "react";

// COMPONENTS
import { ColumnsSelector } from ".";
import { Bars3Icon, Bars4Icon, IdentificationIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import { ArrowDropDown, ArrowDropUp } from "@mui/icons-material";

// STATE
import { useMenusStore, useUIStore, useInventoriesStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();
const { setInventory } = useInventoriesStore.getState();

const InventoryOptionsBar = memo(function InventoryOptionsBar({ inventoryId, inventory, selectedTab, gridType }:{
    inventoryId:string|null|undefined,
    inventory:any|null|undefined,
    selectedTab:string|null|undefined,
    gridType:string,
}) {
    return (
        <div className='flex flex-row w-full max-h-6 h-6 items-center space-x-2'>
            { /* INVENTORY NAME */ }
            <input className='input flex w-64 h-full text-sm ring-1 rounded-sm px-1'
                value={inventory?.name ?? ""}
                onChange={(e:any) => { 
                    if (!inventoryId) return;
                    setInventory(inventoryId, { name:e.target.value }); 
                }}
            />

            { inventoryId && 
            <>
                <div className='flex flex-row h-full '>
                    <div className={'flex items-center cursor-pointer rounded-l-md px-2 ring-1 ' +(selectedTab==='properties'? 'selected' : 'panel2 hovered')}
                        onClick={() => {
                            setProperty('pageInventoryProps', { selectedTab:'properties' });
                        }}
                    >
                        <p className={'text flex w-full h-full text-xs items-center pointer-events-none select-none' +(selectedTab==='properties'? '' : '')}>Properties</p>
                    </div>
                    
                    <div className={'flex items-center cursor-pointer px-2 ring-1 ' +(selectedTab==='items'? 'selected' : 'panel2 hovered')}
                        onClick={() => {
                            setProperty('pageInventoryProps', { selectedTab:'items'})
                        }}
                    >
                        <p className={'text flex w-full h-full text-xs items-center pointer-events-none select-none ' +(selectedTab==='items'? '' : '')}>Items</p>
                    </div>

                    <div className={'flex items-center cursor-pointer rounded-r-md px-2 ring-1 ' +(selectedTab==='rules'? 'selected' : 'panel2 hovered')}
                        onClick={() => {
                            setProperty('pageInventoryProps', { selectedTab:'rules'})
                        }}
                    >
                        <p className={'text flex w-full h-full text-xs items-center pointer-events-none select-none ' +(selectedTab==='rules'? '' : '')}>Rules</p>
                    </div>
                </div>

                <div className='w-4'/>
                
                { /* GRID TYPE */ }
                <div className='flex flex-row h-full'>
                    { /* GRID VIEW */ }
                    <div className={'flex w-8 h-full rounded-l-md ring-1 p-1 cursor-pointer ' +(gridType==='grid'? 'selected' : 'panel2 hovered')}
                        onClick={() => { 
                            setProperty('pageInventoryProps', { gridType: 'grid' })
                        }}
                        data-tooltip-id='inventory_panel_tooltip' data-tooltip-content='Grid view'
                    >
                        <Squares2X2Icon className='icon flex w-full h-full items-center pointer-events-none select-none'/>
                    </div>

                    { /* ROW VIEW */ }
                    <div className={'flex w-8 h-full ring-1 p-1 cursor-pointer ' +(gridType==='row'? 'selected' : 'panel2 hovered')}
                        onClick={() => { 
                            setProperty('pageInventoryProps', { gridType: 'row' });
                        }}
                        data-tooltip-id='inventory_panel_tooltip' data-tooltip-content='Row view'
                    >
                        <Bars4Icon className='icon flex w-full h-full items-center pointer-events-none select-none'/>
                    </div>

                    { /* ENTRY VIEW */ }
                    <div className={'flex w-8 h-full rounded-r-md ring-1 p-1 cursor-pointer ' +(gridType==='entry'? 'selected' : 'panel2 hovered')}
                        onClick={() => {
                                setProperty('pageInventoryProps', { gridType: 'entry' });
                            }}
                        data-tooltip-id='inventory_panel_tooltip' data-tooltip-content='Entry view'
                    >
                        <IdentificationIcon className='icon flex w-full h-full items-center pointer-events-none select-none' />
                    </div>
                </div>

                <ColumnsSelector inventoryId={inventoryId} />
                
                <div className='flex-1' />
                
                { /* OPEN OPTIONS */ }
                <div className='menu_button panel2 flex min-w-6 w-6 h-full ring-1 rounded-md p-1 cursor-pointer hovered'
                    onClick={(e:any) => {
                        toggleMenu('inventoryOptions', { open:true, el:e.currentTarget, props:{ id:inventoryId, name:inventory?.name } });
                    }}
                >
                    <Bars3Icon className='icon flex w-full h-full items-center'/>
                </div>
            </>
            }
        </div>
    )
});

export default InventoryOptionsBar;