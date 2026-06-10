import { useState } from "react";
import { useMenu } from "../../../../../scripts/hooks";

// COMPONENTS
import { bodyStyling, colStyling, rowStyling, pStyling,
    NodeTag,
} from "./style";

import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import type { StoredNode } from "@/state";

export const arrayNodes:any = {
};


export function NodeArray({ nodeId, node, nodeType }:{
    nodeId:string,
    node:StoredNode,
    nodeType:string
}):React.JSX.Element {
    const [error, setError] = useState<any | null>(null);

    const arrayOptionsMenu = useMenu('bottom-start');

    const [selectedOption, setSelectedOption] = useState(nodeType);

    return (
        <div className={bodyStyling}>
            <NodeTag nodeId={nodeId}/>

            <div className={rowStyling}>
                <div className='flex w-full h-6 rounded-sm ring-1 bg-zinc-800 ring-zinc-500 cursor-pointer hover:bg-zinc-700'
                    onClick={(e:any) => { 
                        arrayOptionsMenu.openMenu(e.currentTarget)
                    }}
                >
                    <p className={pStyling}>{ nodeType }</p>
                    <div className='flex-1' />
                    <div className='flex p-1'>
                        { arrayOptionsMenu.open? <ChevronDownIcon />: <ChevronRightIcon /> }
                    </div>
                </div>
            </div>

            { getArrayComponent(selectedOption, nodeId, node, setError) }
        </div>
    )
};

function getArrayComponent(
    option:string,
    nodeId:string,
    node:StoredNode,
    setError:any
) {
    switch (option) {
        default:
            return <></>
    }
};