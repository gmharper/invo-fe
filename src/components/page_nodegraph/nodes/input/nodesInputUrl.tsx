import { useState } from "react";
import { type StoredNode } from "@/state";

import { Field, StringField } from "../fields";
import Socket from "../socket";

import { colStyling } from "../style";

function NodeInputUrl({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <StringField nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />

            <Socket 
                nodeId={nodeId} 
                inputType={1} 
                idx={0} 
                socketType={'object'} 
                socketId={node.outputs[0].socket} 
                position={'right'}
            />
        </div>
    );
};

export default NodeInputUrl;