import { memo, useState } from "react";
import { useItemsStore, useMenusStore } from "@/state";
import { Z } from "@/tools";

import { type ItemPartial, type StoredItem, type StoredNode } from "@/state";

// COMPONENTS
import { BlankField } from "../fields";

import { colStyling, NodeSelectorField, pStyling, rowStyling, seperatorStyling } from "../style";
import Socket from "../socket";


const { openMenu } = useMenusStore.getState();

const NodeInputItem = memo(function NodeInputItem({ nodeId, node }:{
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
                <NodeSelectorField nodeId={nodeId} menuId={'itemSelector'} text={item?.name ?? ''}/>

                { /* BODY */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[0]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={0} 
                            socketType={'string'} 
                            socketId={node.outputs[0].socket} 
                            position={'right'}
                        />
                    </div>
                </div>

                { /* TABLE */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[1]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={1} 
                            socketType={'table'} 
                            socketId={node.outputs[1].socket} 
                            position={'right'}
                        />
                    </div>
                </div>

                { /* JSON */ }
                <div className='relative'>
                    <BlankField nodeId={nodeId} inputType={1} field={node.outputs[2]}/>

                    <div className='flex h-full items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={2} 
                            socketType={'json'} 
                            socketId={node.outputs[2].socket} 
                            position={'right'}
                        />
                    </div>
                </div>
            </div>
        </>
    );
});

export default NodeInputItem;