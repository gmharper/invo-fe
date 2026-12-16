import { memo, useState } from "react";
import { type StoredNode } from "@/state";

import { Field } from "../fields";

import { colStyling } from "../style";

const NodeInputJson = memo(function NodeInputJson({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [JsonInput, setJsonInput] = useState<Array<number>>([0.0, 0.0, 0.0]);

    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
});

export default NodeInputJson;