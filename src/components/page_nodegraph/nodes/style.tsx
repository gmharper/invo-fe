// COMPONENTS
import { memo } from 'react';
import { useCanvasStore, useMenusStore, useNodesStore, type StoredNode } from '@/state';

import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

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
    'debug': 'bg-black ',
    'group': 'bg-green-600 '
};

// STYLING
const bodyStyling = 'flex flex-col w-full h-full rounded-md ' +common;
const tagStyling = 'flex flex-row w-full h-6 border-b-1 border-zinc-500 rounded-t-md items-center px-2 ';
const colStyling = 'flex flex-grow flex-col min-w-full min-h-full ';
const rowStyling = 'relative flex flex-row w-full min-h-7 space-x-1 items-center ';
const headingStyling = 'flex w-full h-6 rounded-md bg-zinc-600 ring-1 ring-zinc-500 ' +common;
const pHStyling = 'flex h-full white text-sm font-bold items-center px-1 ' +common;
const pStyling = 'flex h-full white text-xs truncate items-center px-1 ' +common;
const hintStyling = 'flex w-full h-full gray text-sm items-center px-1 ' +common;
const buttonStyling = 'button_field flex w-full h-full bg-zinc-500 ring-1 ring-zinc-400 rounded-sm overflow-hidden cursor-pointer ';
const fieldStyling = 'input_field flex w-full h-full darker ring-1 ring-zinc-700 rounded-md items-center overflow-hidden ';
const seperatorStyling = 'flex w-2 h-full';

const { addGroupHistory } = useCanvasStore.getState();
const { setNode } = useNodesStore.getState();

const NodeTag = memo(function NodeTag({ nodeId, node }:{ 
    nodeId:string,
    node:StoredNode|null
}) {
    return (
        <div className={tagStyling +(colors[node?.operation ?? 'default'])} >
            <div className='ignore flex h-full'
                onClick={(e:any) => {
                    if (!nodeId || !node) return;

                    e.preventDefault();
                    e.stopPropagation();
                    setNode(nodeId, { 'expanded':!node.expanded });
                }}
            >
                {
                    node.expanded? <ChevronDownIcon className='flex h-full p-1' />
                    : <ChevronRightIcon className='flex h-full p-1' />
                }
            </div>
            <p className='whitest flex h-full text-sm items-center '>{ node?.name==="" ? node.nodeType : node?.name ?? "" }</p>

            <div className='flex-1' />
            
        { node?.isGroup?
            <div className='open_group flex w-4 h-4 bg-blue-500 rounded-md cursor-pointer'
                onClick={(e:any) => {
                    if (!node || !node.groupId) return;
                    e.preventDefault();
                    e.stopPropagation();
                    
                    addGroupHistory(node.groupId);
                }}
            >
            </div>
            : <></>    
        }
        </div>
    );
});


const { openMenu } = useMenusStore.getState();
const NodeSelectorField = memo(function NodeSelectorField({ nodeId, menuId, onSelect, text }:{ 
    nodeId:string,
    menuId:string,
    onSelect:(id:string) => void,
    text?:string
}) {
    return (
        <div className='field flex flex-row w-full h-6 dark rounded-md ring-1 ring-zinc-600 cursor-pointer'
            onClick={(e) => {
                e.stopPropagation();
                openMenu(menuId, { open:true, el:e.currentTarget, onClick:(props:any) => { onSelect(props.id) } });
            }}
        >
            <p className={pStyling}>{ text ?? '' }</p>
        </div>
    )
});

export {
    NodeTag, NodeSelectorField,
    bodyStyling, tagStyling, colStyling, rowStyling, 
    headingStyling, pHStyling, pStyling, hintStyling, 
    buttonStyling, fieldStyling,
    seperatorStyling
};