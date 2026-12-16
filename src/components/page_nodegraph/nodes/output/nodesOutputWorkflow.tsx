import { useState, type Dispatch, type SetStateAction } from 'react';
import { Field } from '..';

import { evaluateNode } from '../evaluate/evaluate';

// COMPONENTS
import { BlankField } from '../fields';
import Socket from '../socket';
import type { StoredNode } from '@/state';

export function NodeOutputWorkflow({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}):React.JSX.Element {
    const [error, setError] = useState<any|null>(null)

    return (
        <div className='relative'>
            <BlankField nodeId={nodeId} inputType={0} field={node.inputs[0]}/>

            <div className='flex h-full items-center'>
                <Socket 
                    nodeId={nodeId} 
                    inputType={1} 
                    idx={0} 
                    socketType={'any'} 
                    socketId={node.inputs[0].socket} 
                    position={'left'}
                />
            </div>
        </div>
    )
};

export default NodeOutputWorkflow;