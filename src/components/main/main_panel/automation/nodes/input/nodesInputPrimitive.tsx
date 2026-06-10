import { memo, useState } from "react";
import { useItemsStore, useMenusStore } from "@/state";
import { Z } from "@/tools";

import { type ItemPartial, type StoredItem, type StoredNode } from "@/state";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, NodeSelectorField, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";


const { openMenu } = useMenusStore.getState();

const NodeInputPrimitive = memo(function NodeInputPrimitive({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [selectedPrimitive, setSelectedPrimitive] = useState<string|null>(node?.inputs[0]?.value ?? '');

    return (
        <>
            <div className={colStyling +'w-50'}>
                <NodeSelectorField nodeId={nodeId} menuId={'primitiveSelector'} text={''}/>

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