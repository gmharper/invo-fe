import type { Dispatch, SetStateAction } from "react";

import sort from "./sort";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function filterWorkflows(
    workflows:Map<string, any>|Array<[string, any]>, 
    setFiltered:Dispatch<SetStateAction<Array<[string, any]>|null>>,
    props:any,
    search:string|null|undefined
) {
    let newWorkflows = [...workflows];

    if (props && props.hasOwnProperty('sort') && props.hasOwnProperty('sort_direction')) newWorkflows = sort(newWorkflows, props.sort, props.sort_direction);

    const ids:Array<string> = newWorkflows.map(([key, workflow]:[key:string, workflow:any]) => {
        return key;
    });

    setFiltered(newWorkflows);
    setProperty('pageWorkflowsProps', { filtered:new Set(ids) });
};

export default filterWorkflows;