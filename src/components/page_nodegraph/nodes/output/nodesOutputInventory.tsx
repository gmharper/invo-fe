import { memo, useState } from "react";
import { useInventoriesStore, useMenusStore, type StoredInventory } from "@/state";
import { Z } from "@/tools";

import { type StoredNode } from "@/state";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";


const { openMenu } = useMenusStore.getState();

const NodeOutputInventory = memo(function NodeOutputInventory({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [selectedInventory, setSelectedInventory] = useState<string|null>(node?.inputs[0]?.value ?? '');

    const inventory:StoredInventory|null|undefined = useInventoriesStore(s => { 
        if (!s.inventories || !selectedInventory || !s.inventories.has(selectedInventory)) return null;

        const inventory = s.inventories.get(selectedInventory);

        if (!inventory) return null;
        return inventory;
    });

    return (
        <>
            <div className={colStyling +'w-50'}>
                <div className='field flex flex-row w-full h-6 dark rounded-md ring-1 ring-zinc-600 cursor-pointer'
                    onClick={(e) => {
                        e.stopPropagation();
                        openMenu('itemSelector', { open:true, el:e.currentTarget });
                    }}
                >
                    <p className={pStyling}>{ inventory?.name ?? selectedInventory ?? '' }</p>
                </div>

                { /* SLOTS */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={0} field={node.inputs[0]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={0} 
                            idx={0} 
                            socketType={'array'} 
                            socketId={node.inputs[0].socket} 
                            position={'left'}
                        />
                    </div>
                </div>
            </div>
        </>
    );
});

export default NodeOutputInventory;