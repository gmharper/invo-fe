import { memo, useState } from "react";
import { useItemsStore, useMenusStore } from "@/state";
import { Z } from "@/tools";

import { type ItemPartial, type StoredItem, type StoredNode } from "@/state";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";


const { openMenu } = useMenusStore.getState();

const NodeOutputNewItem = memo(function NodeOutputNewItem({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [selectedItem, setSelectedItem] = useState<string|null>(node?.inputs[0]?.value ?? '');

    const item:StoredItem|null|undefined = useItemsStore(s => { 
        if (!s.items || !selectedItem || !s.items.has(selectedItem)) return null;

        const item = s.items.get(selectedItem);

        if (!item) return null;
        return item;
    });

    return (
        <>
            <div className={colStyling +'w-50'}>
                <div className='field flex flex-row w-full h-6 dark rounded-md ring-1 ring-zinc-600 cursor-pointer'
                    onClick={(e) => {
                        e.stopPropagation();
                        openMenu('itemSelector', e.currentTarget);
                    }}
                >
                    <p className={pStyling}>{ item?.name ?? selectedItem ?? '' }</p>
                </div>
                { /* NAME */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={0} field={node.inputs[0]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={0} 
                            idx={0} 
                            socketType={'string'} 
                            socketId={node.inputs[0].socket} 
                            position={'left'}
                        />
                    </div>
                </div>

                { /* BODY */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={0} field={node.inputs[1]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={0} 
                            idx={1} 
                            socketType={'string'} 
                            socketId={node.inputs[1].socket} 
                            position={'left'}
                        />
                    </div>
                </div>
            </div>
        </>
    );
});

export default NodeOutputNewItem;