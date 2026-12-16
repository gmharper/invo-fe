// IMPORTS
import { memo, useState } from "react";

// COMPONENTS
import Socket from "../socket";

// COMPONENTS
import { StringField, NumberField, BlankField, VectorField, ColorField } from "../fields";

// STATE
import { type StoredNode } from "@/state";

import { colStyling, rowStyling, pStyling, NodeTag } from "../style";
import RandomField from "../fields/randomField";

function NodeInputWorkflow({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className='relative'>
            <BlankField nodeId={nodeId} inputType={1} field={node.outputs[0]}/>

            <div className='flex h-full items-center'>
                <Socket 
                    nodeId={nodeId} 
                    inputType={1} 
                    idx={0} 
                    socketType={'any'} 
                    socketId={node.outputs[0].socket} 
                    position={'right'}
                />
            </div>
        </div>
    )
};

function NodeInputString({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {

    return (
        <div className='relative'>
            <StringField nodeId={nodeId} inputType={1} idx={0} field={node.outputs[0]} />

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
    );
};

function NodeInputColor({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className='relative'>
            <ColorField nodeId={nodeId} inputType={1} idx={0} value={node.outputs[0]?.value ?? ''} />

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
    );
};

function NodeInputNumber({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [integerInput, setIntegerInput] = useState<number>(0);

    return (
        <div className='relative'>
            <NumberField nodeId={nodeId} inputType={1} idx={0} value={node.outputs[0].value} />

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
    );
};

function NodeInputVector({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [vectorInput, setVectorInput] = useState<Array<number>>([0.0, 0.0, 0.0]);

    return (
        <div className='relative'>
            <VectorField nodeId={nodeId} inputType={1} idx={0} value={node.outputs[0].value} />

            <div className='flex h-full items-center'>
                <Socket 
                    nodeId={nodeId} 
                    inputType={1} 
                    idx={0} 
                    socketType={'vector'} 
                    socketId={node.outputs[0].socket} 
                    position={'right'}
                />
            </div>
        </div>
    );
};

function NodeInputSeed({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [vectorInput, setVectorInput] = useState<Array<number>>([0.0, 0.0, 0.0]);

    return (
        <div className='relative'>
            <RandomField nodeId={nodeId} inputType={1} idx={0} field={node.outputs[0]} />

            <div className='flex h-full items-center'>
                <Socket 
                    nodeId={nodeId} 
                    inputType={1} 
                    idx={0} 
                    socketType={'vector'} 
                    socketId={node.outputs[0].socket} 
                    position={'right'}
                />
            </div>
        </div>
    );
};



export {
    NodeInputWorkflow,
    NodeInputString,
    NodeInputColor,
    NodeInputNumber,
    NodeInputSeed,
    NodeInputVector,
};