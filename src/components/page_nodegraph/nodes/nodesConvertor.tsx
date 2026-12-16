import { memo, useState } from "react";

import { Field } from "./fields";

import { NodeTag, bodyStyling, tagStyling, colStyling, rowStyling, pStyling } from "./style";
import type { StoredNode } from "@/state";

export const NodeConvertor = memo(function NodeConvertor({ nodeId, node, nodeType }:{
    nodeId:string,
    node:StoredNode,
    nodeType:string
}) {
    const selectedOption = nodeType;

    const [error, setError] = useState<any|null>(null);

    <div className={bodyStyling}>
        <NodeTag nodeId={nodeId} node={node} />

        <div className={rowStyling}>
            <div className='flex w-full h-6 rounded-sm ring-1 bg-zinc-800 ring-zinc-500 cursor-pointer hover:bg-zinc-700'
                onClick={(e:any) => { 
                }}
            >
                <p className={pStyling}>{ nodeType }</p>
                <div className='flex-1' />
                <div className='flex p-1'>
                </div>
            </div>
        </div>

        { getConvertorComponent(selectedOption, nodeId, node, setError) }
    </div>
});

function getConvertorComponent(option:string|null, nodeId:string, node:StoredNode, setError:any|null):React.JSX.Element {
    switch (option) {
        case 'clamp':
            return <NodeClamp nodeId={nodeId} node={node} />
        case 'range':
            return <NodeRange nodeId={nodeId} node={node} />
        case 'to_rad':
            return <NodeToRad nodeId={nodeId} node={node} />
        case 'to_deg':
            return <NodeToDeg nodeId={nodeId} node={node} />
        case 'map_range':
            return <NodeMapRange nodeId={nodeId} node={node} />
        case 'to_string':
            return <NodeToString nodeId={nodeId} node={node} />
        case 'parse_json':
            return <NodeParseJson nodeId={nodeId} node={node} />
        default:
            return <></>
    }
};

export function NodeClamp({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[2]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export function NodeRange({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[2]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export function NodeToRad({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export function NodeToDeg({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export function NodeMapRange({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export function NodeToString({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    )
};

export function NodeParseJson({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    )
};