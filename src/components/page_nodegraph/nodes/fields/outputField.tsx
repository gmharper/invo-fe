import { memo } from "react";
import type { OutputField } from "@/schema/workflow/nodeSchema"

import BlankField from "./blankField";
import { colStyling } from "../style";

const OutputField = memo(function OutputField({ nodeId, field }:{
    nodeId:string,
    field:OutputField
}):React.JSX.Element {
    return (
        <div className={colStyling} >
            <BlankField nodeId={nodeId} inputType={0} field={field} />
        </div>
    )
});

export default OutputField;