import { memo, useState } from "react";
import { type StoredNode } from "@/state";

import { colStyling } from "../style";

const NodeInputArray = memo(function NodeInputArray({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    return (
        <div className={colStyling}>

        </div>
    )
});

export default NodeInputArray;