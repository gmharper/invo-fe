import { memo, useContext, useEffect } from "react";

import { AppContext } from "@/App.js";
import { generateId } from "@/schema/generateId.js";

// COMPONENTS
import { Group, Panel, Separator } from "react-resizable-panels";
import {
    InventoryPanel,
    ItemPanel
} from '.';
import { FilebarInventory } from "../filebar/index.js";
import { PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useInventoriesStore, useUIStore } from "@/state";
const { togglePanel, setProperty } = useUIStore.getState();
const { createEmptyInventory } = useInventoriesStore.getState();

const PageInventoryMain = memo(function PageInventoryMain() {
    const { loggedInUsername } = useContext(AppContext);

    const hydrated = useInventoriesStore(s => s.hydrated);
    const selectedInventory = useUIStore(s => s.pageInventoryProps?.selectedInventory);

    // UNHANDLED INPUTS
    useEffect(() => {
        const onFocus = (e:KeyboardEvent) => {
            switch (e.key) {
                case ("i"):
                case ("I"):
                    togglePanel("inventoriesPanel");
            };
        };
                
        window.addEventListener('keydown', onFocus);
                
        return (() => {
            window.removeEventListener('keydown', onFocus);
        });
    }, []);

    // OPEN INVENTORY
    useEffect(() => {
        if (hydrated) {
            const openFiles = useUIStore.getState().openFiles;
            if (!selectedInventory || !openFiles) return;
            if (openFiles.has(selectedInventory)) return;
    
            const name = useInventoriesStore.getState().inventories?.get(selectedInventory)?.name;
            const newOpenFiles = new Map(openFiles);
            newOpenFiles.set(selectedInventory, { id:selectedInventory, type:"inventory", name:name ?? "", pinned:false });
    
            setProperty('openFiles', newOpenFiles);
        };
    }, [hydrated]);

    return (
        <div className={'panel2 relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}
            style={{ 
                opacity:"100%" 
            }}
        >
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarInventory />
                </Panel>

            {
                selectedInventory ?
                <>
                    { /* INVENTORY PANEL */ }
                    <Panel minSize='600px'>
                        <InventoryPanel inventoryId={selectedInventory} />
                    </Panel>

                    <Separator />
                        
                    { /* ITEM PANEL */ }
                    <Panel collapsible defaultSize='35%' minSize='350px' maxSize='65%'>
                        <ItemPanel inventoryId={selectedInventory} /> 
                    </Panel>
                </>
                :
                <Panel>
                    <div className='flex flex-col w-full h-full space-y-4 items-center justify-center'>
                        <p className='text text-lg font-bold'>Create or select an inventory to get started.</p>

                        <div className='panel2 flex flex-row w-64 h-10 ring-1 rounded-md space-x-2 items-center justify-center cursor-pointer hover:bg-zinc-900'
                            onClick={() => {
                                const newInventory = {
                                    _id: generateId(),
                                    history: generateId(),
                                    author: loggedInUsername ?? "guest"
                                };

                                createEmptyInventory({ ...newInventory });
                                setProperty('pageInventoryProps', { selectedInventory:newInventory._id });
                            }}
                        >
                            <p className='flex text-sm select-none'>Create empty Inventory</p>
                            <PlusIcon className='w-6 h-6' />
                        </div>
                    </div>
                </Panel>
            }
            </Group>
        </div>
    )
});

export default PageInventoryMain;