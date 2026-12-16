import { useState } from "react";

import { Field } from "./fields";

import { StoredNode } from "@/state";

import { bodyStyling, colStyling } from "./style";

export function NodeChat({ nodeId, node, nodeType }:{
    nodeId:string,
    node:StoredNode,
    nodeType:string
}) {
    const [error, setError] = useState<any | null>(null)

    const [selectedOption, setSelectedOption] = useState<string>(nodeType);

    return (
        <div className={bodyStyling}>
            { !error? getChatComponent(selectedOption, nodeId, node)
                :<></> 
            }
        </div>
    );
};


function getChatComponent(option:string, nodeId:string, node:StoredNode) {
    switch (option) {
        case 'chatPrompt':
            return <NodeChatPrompt nodeId={nodeId} node={node} />
        case 'chatJson':
            return <NodeChatJson nodeId={nodeId} node={node} />
    };
};



function NodeChatPrompt({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />
        </div>
    )
};


function NodeChatJson({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />
        </div>
    )
};