import { useState } from "react";
import { type StoredNode } from "@/state";

import { Field } from "../fields";

import { colStyling } from "../style";

function NodeInputTable({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [tableInput, setTableInput] = useState<Array<number>>();

    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

export default NodeInputTable;