import { memo } from "react";
import { useCanvasStore, useNodesStore, type StoredNode } from "@/state";
import type { OutputField } from "@/schema/workflow/nodeSchema";

// COMPONENTS
import { BlankField } from "../fields";
import Socket from "../socket";

const NodeInputGroup = memo(function NodeInputGroup({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const groupNodeId:string|null|undefined = useCanvasStore(s => s.currentGroupNode);
    const groupNode:StoredNode|null = useNodesStore(s => {
        if (!groupNodeId || !s.nodes || !s.nodes.has(groupNodeId) || !s.nodes.get(groupNodeId)) return null;
        const node = s.nodes.get(groupNodeId);

        if (!node) return null;

        return node;
    });

    return (
        <>
            <div className='flex flex-col w-full h-full space-y-2'>
                <div className='relative'>
                    <div className='flex h-6 items-center'>
                        <Socket 
                            nodeId={nodeId} 
                            inputType={1} 
                            idx={0} 
                            socketType={'blank'} 
                            socketId={groupNodeId +'_blank'} 
                            position={'right'}
                        />
                    </div>
                </div>
            {
                groupNode && groupNode.outputs.map((outputField:OutputField, idx:number) =>
                    <div className='relative'>
                        <BlankField nodeId={nodeId} inputType={1} field={outputField}/>

                        <div className='flex h-full items-center'>
                            <Socket 
                                nodeId={nodeId} 
                                inputType={1} 
                                idx={idx} 
                                socketType={outputField.type} 
                                socketId={outputField.socket} 
                                position={'right'}
                            />
                        </div>
                    </div>
                )
            }
            </div>
        </>
    )
});

export default NodeInputGroup;