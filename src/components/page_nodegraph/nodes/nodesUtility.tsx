import { useState, type Dispatch, type SetStateAction } from 'react';

// COMPONENTS
import { NodeTag, bodyStyling, rowStyling, pStyling, colStyling, buttonStyling } from './style';
import { Tooltip } from 'react-tooltip';

export function NodeUtility({ nodeId, node }:{
    nodeId:string,
    node:any
}):React.JSX.Element {
    const [error, setError] = useState<any|null>(null)

    return (
        <div className={bodyStyling}>
            <NodeTag nodeId={nodeId} node={node} />

            <div className={rowStyling}>
                <div className='flex w-full h-6 rounded-sm ring-1 bg-zinc-800 ring-zinc-500 cursor-pointer hover:bg-zinc-700'
                    onMouseDown={(e:any) => { 
                        if (e.button !== 0) return;
                    }}
                    data-tooltip-id='node_math_tooltip' data-tooltip-content={''}
                >
                    <p className={pStyling} onClick={(e:any) => { }}>{ nodeId }</p>
                    <div className='flex-1' />
                    {/* <div className='flex p-1'>
                        { mathOptionsMenu.open? <ChevronDownIcon />: <ChevronRightIcon /> }
                    </div> */}
                </div>
            </div>

            <Tooltip id='node_utility_tooltip' place='bottom' />
        </div>
    )
}

function getUtilityComponent(option:string, nodeId:any, setError:Dispatch<SetStateAction<any|null>>):React.JSX.Element {
    switch (option) {
        default:
            return <></>
    }
    return <></>
}