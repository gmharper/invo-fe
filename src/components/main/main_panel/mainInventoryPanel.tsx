// IMPORTS
import { useContext, useEffect, useReducer, useState } from 'react'

// COMPONENTS
import InventoryInfoPanel from '../inventory_info_panel/inventoryInfoPanel'
import { InventoryPanel } from './inventory/'
import ItemPanel from '../item_panel/itemPanel'

import { Group, Panel, Separator } from "react-resizable-panels";

// TYPES
import { useUIStore } from '@/state';
import InventoryMenus from './inventory/inventoryMenus';

function MainInventoryPanel({ styling }:{
    styling:string
}):React.JSX.Element {
    const selectedInventory:string|null = useUIStore(s => s.selectedInventory)

    // function slotIndexReducer(state:number, action:number):number|null {
    //     if (!inventory) return null;
    //     let indexToReturn:number = 0

    //     if (action < 0) indexToReturn = 0
    //     if (action > inventory.size()-1) indexToReturn = inventory.size()-1
    //     else indexToReturn = action

    //     return indexToReturn
    // };

    return (
        <div className={styling}>
        { /* Inventory Info Panel */ }
            <div className='flex-none'>
                <InventoryInfoPanel />
            </div>

            <div className='w-4' />

            <InventoryMenus />
            
            <Group>
                { /* INVENTORY PANEL */ }
                <Panel>
                    <InventoryPanel
                        inventoryId={selectedInventory}
                    />
                </Panel>

                <Separator />
                    
                { /* ITEM PANEL */ }
                <Panel defaultSize='30%' minSize='350px' maxSize='50%'>
                    <ItemPanel 
                        inventoryId={selectedInventory} 
                    />
                </Panel>
            </Group>
        </div>
    )
}

export default MainInventoryPanel