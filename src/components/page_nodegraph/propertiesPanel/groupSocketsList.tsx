import { useState } from "react";
import { useCanvasStore, useNodesStore } from "@/state";
import { type StoredNode } from "@/state";

import { ItemsListSidebar } from "@/components/style/itemsList";

import { entryStyling, pStyling } from "@/components/style/menuStyling";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";
import type { ReceiptRefundIcon } from "@heroicons/react/24/outline";

const { addField, removeField, moveField } = useNodesStore.getState();

function GroupSocketsList() {
    const groupNodeId:string|null|undefined = useCanvasStore(s => s.currentGroupNode);
    const groupNode:StoredNode|null = useNodesStore(s => {
        if (!groupNodeId || !s.nodes || !s.nodes.has(groupNodeId)) return null;
        
        const groupNode = s.nodes.get(groupNodeId);
        if (!groupNode) return null;
        
        return groupNode;
    });
    
    const [selectedIdx, setSelectedIdx] = useState<number|null>(null);
    const [selectedType, setSelectedType] = useState<string|null>(null);
    
    const GroupSocketEntry = ({ item, idx }:{ item:any, idx:number }) => {
        if (!item) return <div className={entryStyling}></div>
        
        return ( 
            <div className={entryStyling}
                onClick={() => {
                    setSelectedIdx(idx);
                }}
            >
                <p className={pStyling}>{ item.name }</p>
            </div>
        )
    };
    
    if (!groupNode || !groupNode.hasOwnProperty('inputs') || !groupNode.hasOwnProperty('outputs')) return <></>;

    const items = groupNode.inputs.concat(groupNode.outputs);
    const lastInput:number|null = groupNode.inputs.length > 0 ? groupNode.inputs.length -1 : null;

    function handleMoveUp(idx:number) {
        if (!groupNodeId || !groupNode || !items || items.length < 1) return;
        if (!selectedIdx) return;                                                   // if selectedIdx === 0 or null

        if (groupNode.outputs && groupNode.outputs.length > 0) {
            const firstOutput:number = groupNode?.inputs.length;                    // first output (can't cross boundary between inputs and outputs)
            if (selectedIdx===firstOutput) return;
        };

        if (lastInput && (selectedIdx <= lastInput)) {                              // if input
            moveField('input', groupNodeId, selectedIdx, selectedIdx -1);
            setSelectedIdx(selectedIdx -1);
        } else if (lastInput && (selectedIdx > lastInput)) {                        // if output
            moveField('output', groupNodeId, selectedIdx, selectedIdx -1);
            setSelectedIdx(selectedIdx -1);
        };
    };
    
    function handleMoveDown(idx:number) {
        if (!groupNodeId || !groupNode || !items || items.length < 1) return;
        if (selectedIdx === null) return;

        if (groupNode.inputs && groupNode.inputs.length > 0) {
            if (lastInput && (selectedIdx===lastInput)) return;                     // last input (can't cross boundary between inputs and outputs)
        };

        if (selectedIdx === items.length -1) return;                                // last index

        if (lastInput && (selectedIdx < lastInput)) {                               // if input
            moveField('input', groupNodeId, selectedIdx, selectedIdx +1);
            setSelectedIdx(selectedIdx +1);
        } else if (lastInput && (selectedIdx > lastInput)) {                        // if output
            moveField('output', groupNodeId, selectedIdx, selectedIdx +1);
            setSelectedIdx(selectedIdx +1);
        };
    };
    
    function handleAdd(idx:number) {
        if (selectedIdx === null) return;
    };
    
    function handleRemove() {
        if (selectedIdx === null || !groupNodeId) return;

        if (lastInput && selectedIdx <= lastInput) {
            removeField('input', groupNodeId, selectedIdx);
        } else if (lastInput && selectedIdx > lastInput) {
            removeField('output', groupNodeId, selectedIdx);
            if (selectedIdx === items.length -1) setSelectedIdx(items.length -2);       // Last Index
        };
    };


    return (
        <div className='flex flex-row w-full min-h-40 space-x-1'>
            <div className='flex flex-col w-full bg-black rounded-md'>
                { items.map((item:InputField|OutputField, idx:number) => <GroupSocketEntry item={item} idx={idx} />)}
            </div>

            <ItemsListSidebar 
                buttons={['move', 'add', 'remove', 'options']} 
                handleAddItem={handleAdd} 
                handleRemoveItem={handleRemove}
                handleMoveUp={handleMoveUp}
                handleMoveDown={handleMoveDown}
                styling={'mt-4'}
            />
        </div>
    )
};

export default GroupSocketsList;