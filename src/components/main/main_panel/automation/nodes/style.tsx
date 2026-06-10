// COMPONENTS
import { memo } from 'react';
import Socket from './socket';
import { useNodesStore } from '../../../../../state/nodesStore';
import { useMenusStore } from '@/state';

const common:string = 'pointer-events-none select-none ';

const colors:any = {
    'default': 'bg-white ',
    'input': 'bg-green-500 ',
    
    'math': 'bg-blue-300 ',
    'mathCompare': 'bg-blue-300 ',
    'mathRound': 'bg-blue-300 ',
    'mathTrig': 'bg-blue-300 ',
    'vectorMath': 'bg-blue-500 ',

    'color': 'bg-yellow-400',
    'convertor': 'bg-blue-300',
    'output': 'bg-purple-600 ',
    'string': 'bg-green-400 ',
    'debug': 'bg-black '
};

// STYLING
const bodyStyling = 'flex flex-col w-full h-full rounded-md ' +common;
const tagStyling = 'flex flex-col w-full h-6 border-b-1 border-zinc-500 rounded-t-md items-center ';
const colStyling = 'flex flex-grow flex-col min-w-full min-h-full ';
const rowStyling = 'relative flex flex-row w-full h-6 space-x-1 items-center ' +common;
const headingStyling = 'flex w-full h-6 rounded-md bg-zinc-600 ring-1 ring-zinc-500 ' +common;
const pStyling = 'flex w-full h-full white text-xs items-center px-1 ' +common;
const hintStyling = 'flex w-full h-full gray text-sm items-center px-1 ' +common;
const buttonStyling = 'button_field flex w-full h-full bg-zinc-500 ring-1 ring-zinc-400 rounded-sm overflow-hidden cursor-pointer ';
const fieldStyling = 'input_field flex w-full h-full darker ring-1 ring-zinc-700 rounded-md items-center overflow-hidden ';
const seperatorStyling = 'flex w-2 h-full';

const NodeTag = memo(function NodeTag({ nodeId }:{ nodeId:string }) {
    const nodeName:string|null|undefined = useNodesStore(s => {
        if (!nodeId || !s.nodes || !s.nodes.has(nodeId)) return nodeId
        if (!s.nodes.get(nodeId) || !s.nodes?.get(nodeId)?.hasOwnProperty('name')) return nodeId

        return s.nodes?.get(nodeId)?.name
    });

    const nodeOperation:string|null|undefined = useNodesStore(s => {
        if (!nodeId || !s.nodes || !s.nodes.has(nodeId)) return 'default'
        if (!s.nodes.get(nodeId) || !s.nodes?.get(nodeId)?.hasOwnProperty('operation')) return 'default'

        return s.nodes?.get(nodeId)?.operation
    });

    return (
        <div className={tagStyling +(colors[nodeOperation ?? 'default'])}
        >
            <p className='whitest flex h-full text-sm items-center '>{ nodeName }</p>
            {/* <p className='whitest text-shadow-xs text-shadow-zinc-500 text-xs select-none'>{ node.pos_x +' | ' +node.pos_y }</p> */}
        </div>
    );
});

const { openMenu } = useMenusStore.getState();
const NodeSelectorField = memo(function NodeSelectorField({ nodeId, menuId, text }:{ 
    nodeId:string,
    menuId:string,
    text?:string
}) {
    return (
        <div className='field flex flex-row w-full h-6 dark rounded-md ring-1 ring-zinc-600 cursor-pointer'
            onClick={(e) => {
                e.stopPropagation();
                openMenu(menuId, e.currentTarget);
            }}
        >
            <p className={pStyling}>{ text ?? '' }</p>
        </div>
    )
});

export {
    NodeTag, NodeSelectorField,
    bodyStyling, tagStyling, colStyling, rowStyling, 
    headingStyling, pStyling, hintStyling, 
    buttonStyling, fieldStyling,
    seperatorStyling
};