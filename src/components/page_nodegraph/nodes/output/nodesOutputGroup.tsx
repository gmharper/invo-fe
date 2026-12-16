import { memo } from "react";
import { useCanvasStore, useNodesStore, type StoredNode } from "@/state";
import { type InputField } from "@/schema/workflow/nodeSchema";

import { BlankField } from "../fields";
import Socket from "../socket";

const NodeOutputGroup = memo(function NodeOutputGroup({ nodeId, node }:{
    nodeId:string,
    node: StoredNode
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
                            inputType={0} 
                            idx={0} 
                            socketType={'blank'} 
                            socketId={groupNodeId +'_blank'} 
                            position={'left'}
                        />
                    </div>
                </div>
            {
                groupNode && groupNode.inputs.map((inputField:InputField, idx:number) =>
                    <div className='relative'>
                        <BlankField nodeId={nodeId} inputType={1} field={inputField}/>

                        <div className='flex h-full items-center'>
                            <Socket 
                                nodeId={nodeId} 
                                inputType={1} 
                                idx={idx} 
                                socketType={inputField.type} 
                                socketId={inputField.socket} 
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

export default NodeOutputGroup;