import { memo, useState } from "react";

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
        <NodeTag nodeId={nodeId}/>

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
            return <NodeClamp nodeId={nodeId} />
        case 'range':
            return <NodeRange nodeId={nodeId} />
        case 'to_rad':
            return <NodeToRad nodeId={nodeId} />
        case 'to_deg':
            return <NodeToDeg nodeId={nodeId} />
        case 'map_range':
            return <NodeMapRange nodeId={nodeId} />
        default:
            return <></>
    }
};

export function NodeClamp({ nodeId }:{
    nodeId:string
}):React.JSX.Element {
    return (
        <div className={colStyling}>

        </div>
    );
};

export function NodeRange({ nodeId }:{
    nodeId:string
}) {
    return (
        <div>

        </div>
    );
};

export function NodeToRad({ nodeId }:{
    nodeId:string
}):React.JSX.Element {
    return (
        <div className={colStyling}>

        </div>
    );
};

export function NodeToDeg({ nodeId }:{
    nodeId:string
}):React.JSX.Element {
    return (
        <div className={colStyling}>

        </div>
    );
};

export function NodeMapRange({ nodeId }:{
    nodeId:string
}):React.JSX.Element {
    return (
        <div>

        </div>
    );
};