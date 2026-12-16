import { memo, useState } from "react";
import { Z } from "@/tools";

import { type StoredItem, type StoredNode } from "@/state";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, NodeSelectorField, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";

import { useItemsStore, useMenusStore, useNodesStore } from "@/state";
const { openMenu } = useMenusStore.getState();
const { setValue } = useNodesStore.getState();

const NodeInputPrimitive = memo(function NodeInputPrimitive({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const selectedPrimitive = node?.inputs[0]?.value ?? '';

    const _on_primitive_selected = (primitive:string) => {
        setValue(nodeId, 0, 0, primitive);
    };

    return (
        <>
            <div className={colStyling +'w-50'}>
                <NodeSelectorField nodeId={nodeId} menuId={'primitiveSelector'} text={''} onSelect={_on_primitive_selected}/>

                { /* BODY */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[0]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={0} 
                            socketType={'number'} 
                            socketId={node.outputs[0].socket} 
                            position={'right'}
                        />
                    </div>
                </div>
            </div>
        </>
    );
});

export default NodeInputPrimitive;