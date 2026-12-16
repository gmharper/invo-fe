import type { Dispatch, SetStateAction } from "react";

import sort from "./sort";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function filterMachines( 
    machines:Map<string, any>|Array<[string, any]>, 
    setFiltered:Dispatch<SetStateAction<Array<[string, any]>>|null>,
    props:any,
    search:string|null
) {
    return machines;
};

export default filterMachines;