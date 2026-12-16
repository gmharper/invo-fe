import { memo } from "react";

import { type Entry } from "@/state";

import { Expander, entryStyling, subEntryStyling, pStyling, iconStyling } from ".";

const NodegroupEntry = memo(function NodegroupEntry({ id, idx, workflow, entries, isSelected }:{ 
    id:string, 
    idx:number, 
    workflow:any, 
    entries:Array<Entry>,
    isSelected:boolean
}) {
    return (
        <div className={entryStyling(isSelected, idx)}>
        </div>
    )
});

export default NodegroupEntry;