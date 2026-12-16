import { memo, useEffect } from "react";

// COMPONENTS
import { Group, Panel, Separator } from "react-resizable-panels";
import {
    InventoryPanel,
    ItemPanel
} from '.';
import { FilebarInventory } from "../filebar/index.js";

// STATE
import { useInventoriesStore, useUIStore } from "@/state";
const { togglePanel, setProperty } = useUIStore.getState();

const PageInventoryMain = memo(function PageInventoryMain() {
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
        const openFiles = useUIStore.getState().openFiles;
        if (!selectedInventory || !openFiles) return;
        if (openFiles.has(selectedInventory)) return;

        const name = useInventoriesStore.getState().inventories?.get(selectedInventory)?.name;
        const newOpenFiles = new Map(openFiles)
        newOpenFiles.set(selectedInventory, { id:selectedInventory, type:"inventory", name:name ?? "", pinned:false });

        setProperty('openFiles', newOpenFiles);
    }, []);

    return (
        <div className={'relative bar flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}>
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarInventory />
                </Panel>

                { /* INVENTORY PANEL */ }
                <Panel minSize='600px'>
                    <InventoryPanel inventoryId={selectedInventory} />
                </Panel>

                <Separator />
                    
                { /* ITEM PANEL */ }
                <Panel collapsible defaultSize='35%' minSize='350px' maxSize='65%'>
                    <ItemPanel inventoryId={selectedInventory} />
                </Panel>
            </Group>
        </div>
    )
});

export default PageInventoryMain;