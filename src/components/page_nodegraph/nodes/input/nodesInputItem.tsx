import { memo, useState } from "react";
import { useItemsStore, useMenusStore, useNodesStore } from "@/state";
import { Z } from "@/tools";

import { type StoredItem, type StoredNode } from "@/state";

// COMPONENTS
import { BlankField, TableField } from "../fields";

import { colStyling, NodeSelectorField, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";


const { openMenu } = useMenusStore.getState();
const { setNode, setValue } = useNodesStore.getState();

const NodeInputItem = memo(function NodeInputItem({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const selectedItem = node?.inputs[0]?.value ?? ''

    const item:StoredItem|null|undefined = useItemsStore(s => { 
        if (!s.items || !selectedItem || !s.items.has(selectedItem)) return null;

        const item = s.items.get(selectedItem);

        if (!item) return null;
        return item;
    });

    const _on_item_selected = (itemId:string) => {
        if (!itemId) return;

        setValue(nodeId, 0, 0, itemId);
    };

    return (
        <>
            <div className={colStyling +'w-50'}>
                <NodeSelectorField nodeId={nodeId} menuId={'itemSelector'} text={item?.name ?? ''} onSelect={_on_item_selected} />

                { /* CUSTOM PROPS */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[0]} />

                    <Socket 
                        nodeId={nodeId} 
                        inputType={1} 
                        idx={0} 
                        socketType={'array'} 
                        socketId={node.outputs[0].socket} 
                        position={'right'}
                    />
                </div>

                { node.outputs && node.outputs.length > 1 && (
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[1]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={1} 
                            socketType={item?.type ?? "any"} 
                            socketId={node.outputs[1].socket} 
                            position={'right'}
                        />
                    </div>
                </div>
                )}
            </div>
        </>
    );
});

export default NodeInputItem;