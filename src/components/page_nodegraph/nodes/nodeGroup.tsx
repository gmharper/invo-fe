import { memo } from "react";
import type { StoredNode } from "@/state";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

import { Field } from "./fields";

const NodeGroup = memo(function NodeGroup({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    if (!nodeId || !node) return <></>;

    return (
        <div className='flex flex-col w-full h-full space-y-2'>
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
});

export default NodeGroup