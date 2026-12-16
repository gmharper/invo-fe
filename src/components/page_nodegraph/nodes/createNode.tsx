import type React from "react";

import type { NodeTemplate } from "@/types/node";
import type { StoredNode } from "@/state";

// COMPONENTS
import Field from "./fields/field";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";
import { colStyling } from "./style";

export function NodeFromTemplate({ nodeId, node }:{
    nodeId:string,
    node:NodeTemplate|StoredNode
}):React.JSX.Element {
    if (!nodeId || !node) return <></>;

    return (
        <div className='flex flex-col w-full h-full space-y-1'>
        { 
            node.inputs.map((inputField:InputField, idx:number) =>
                <Field nodeId={nodeId} idx={idx} inputType={0} field={inputField} useSocket={true} />
            )
        }

        {
            node.outputs.map((outputField:OutputField, idx:number) =>
                <Field nodeId={nodeId} idx={idx} inputType={1} field={outputField} useSocket={true} />
            )
        }
        </div>
    );
};


export function NodeFromSaved(nodeId:string, node:StoredNode):React.JSX.Element {
    return (
        <></>
    )
};