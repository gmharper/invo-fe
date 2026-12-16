import { memo, useState } from "react";
import { useMenusStore, type StoredInventory, type StoredNode, useInventoriesStore, useNodesStore } from "@/state";
import { Z } from "@/tools";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, pStyling, rowStyling, seperatorStyling, NodeSelectorField } from "../style";
import Socket from "../socket";

const { setValue } = useNodesStore.getState();

const NodeInputInventory = memo(function NodeInputInventory({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const selectedInventory = node?.inputs[0]?.value ?? '';

    const inventory:StoredInventory|null|undefined = useInventoriesStore(s => { 
        if (!s.inventories || !selectedInventory || !s.inventories.has(selectedInventory)) return null;

        const inventory = s.inventories.get(selectedInventory);

        if (!inventory) return null;
        return inventory;
    });

    const _on_inventory_selected = (inventoryId:string) => {
        setValue(nodeId, 0, 0, inventoryId);
    };

    return (
        <>
            <div className={colStyling +'w-50'}>
                <NodeSelectorField nodeId={nodeId} menuId={'inventorySelector'} text={inventory?.name ?? ''} onSelect={_on_inventory_selected} />

                { /* SLOTS */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[0]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={0} 
                            socketType={'array'} 
                            socketId={node.outputs[0].socket} 
                            position={'right'}
                        />
                    </div>
                </div>
            </div>
        </>
    );
});

export default NodeInputInventory;