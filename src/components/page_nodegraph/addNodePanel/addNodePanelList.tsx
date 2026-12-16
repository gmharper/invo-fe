import { useContext, useEffect, useReducer, useState } from "react";
import { CanvasContext } from "../nodegraphMain";

import { inputNodeTypes, 
    convertorNodeTypes, 
    mathNodeTypes, 
    mathCompareNodeTypes, 
    mathRoundNodeTypes, 
    mathTrigNodeTypes,
    vectorMathNodeTypes,
    stringNodeTypes,
    colorNodeTypes,
    arrayNodeTypes,
    tableNodeTypes,
    jsonNodeTypes,
    layoutNodeTypes,
    outputNodeTypes,
    debugNodeTypes
} from "@/types/node";

// COMPONENTS
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "react-tooltip";

const defaultEntries:Record<string, any> = {
    'input':            { name: 'Input',        nodes: inputNodeTypes,       'expanded': false },
    'convertor':        { name: 'Convertor',    nodes: convertorNodeTypes,   'expanded': false },
    'math':             { name: 'Math',         nodes: mathNodeTypes,        'expanded': false },
    'mathCompare':      { name: 'Comparison',   nodes: mathCompareNodeTypes, 'expanded': false },
    'mathRound':        { name: 'Rounding',     nodes: mathRoundNodeTypes,   'expanded': false },
    'mathTrig':         { name: 'Trigonometry', nodes: mathTrigNodeTypes,    'expanded': false },
    'vectorMath':       { name: 'Vector Math',  nodes: vectorMathNodeTypes,  'expanded': false },
    'string':           { name: 'String',       nodes: stringNodeTypes,      'expanded': false },
    'color':            { name: 'Color',        nodes: colorNodeTypes,       'expanded': false },
    'array':            { name: 'Array',        nodes: arrayNodeTypes,       'expanded': false },
    'table':            { name: 'Table',        nodes: tableNodeTypes,       'expanded': false },
    'json':             { name: 'Json',         nodes: jsonNodeTypes,        'expanded': false },
    'layout':           { name: 'Layout',       nodes: layoutNodeTypes,      'expanded': false },
    'output':           { name: 'Output',       nodes: outputNodeTypes,      'expanded': false },
    'debug':            { name: 'Debug',        nodes: debugNodeTypes,       'expanded': false }
};

function AddNodePanelList():React.JSX.Element {
    const { addNodeToCanvas } = useContext(CanvasContext);

    const [selectedNode, setSelectedNode] = useState<string|null>(null);
    const [holdingOperation, setHoldingOperation] = useState<string|null>(null);
    const [holdingNode, setHoldingNode] = useState<string|null>(null);

    const entriesReducer = (state:any, action:any) => {
        if (!action || !action.hasOwnProperty('id') || !Object.keys(state).includes(action.id)) return state;

        const newState = { ...state };
        newState[action.id] = { ...newState[action.id] };

        for (const key in action) {
            if (newState[action.id].hasOwnProperty(key)) newState[action.id][key] = action[key];
        };

        return newState;
    };

    const [entries, setEntries] = useReducer(entriesReducer, defaultEntries);

    const releaseHolding = () => {
        setHoldingOperation(null);
        setHoldingNode(null);
    };

    useEffect(() => {
        const onPointerUp = (e:any) => {
            if (!holdingOperation || !holdingNode) {
                return releaseHolding();
            };

            e.stopPropagation();

            //addNodeToCanvas(e, holdingOperation, holdingNode);
            releaseHolding();
        };

        if (holdingNode) {
            window.addEventListener('pointerup', onPointerUp);
        } else {
            window.removeEventListener('pointerup', onPointerUp);
        };

        return (() => {
            window.removeEventListener('pointerup', onPointerUp);
        });
    }, [holdingNode]);

    const OperationEntry = ({ operation, entry }:{ operation:string, entry:any }):React.JSX.Element => {
        if (!entry || !entry.nodes) return <></>;

        const nodes = entry.nodes();

        return (
            <div className='flex flex-col'>
                <div className='dropdown flex flex-row h-6'
                    onClick={() => {
                        setEntries({ id:operation, expanded:!entry.expanded});
                    }}
                >
                    <p className='white flex w-full h-full align-left items-center font-bold text-sm px-2'>{ entry.name }</p>
                    <div />
                    {   
                        entry.expanded ? <ChevronDownIcon className='flex max-h-full p-[1px]' /> : <ChevronRightIcon className='flex max-h-full p-[1px]' />
                    }
                </div>

                <div className='flex flex-col'
                    style={{
                        visibility: entry.expanded? 'visible' : 'hidden'
                    }}
                >
                { nodes && entry.expanded && Object.entries(nodes).map(([key, value]:[key:string, value:any], idx:number) =>
                    <div className={'flex w-full h-5 cursor-pointer ' +((idx % 2 ===0)? 'bg-zinc-700' : 'bg-zinc-800')}
                        onPointerDown={(e:any) => {
                            e.stopPropagation();
                            addNodeToCanvas(e, operation, key);
                        }}
                        data-tooltip-id='addNodePanel_tooltip' data-tooltip-content={value.hasOwnProperty('tooltip')? value.tooltip : ''}
                    >
                        <p className='white flex w-full h-full text-xs align-left items-center px-2 select-none '>{ value.defaultName }</p>
                    </div>
                )}
                </div>
            </div>
        )
    };

    return (
        <div className='flex flex-col w-full h-full overflow-y-scroll'>
        { Object.entries(entries).map(([key, value]) =>
            <OperationEntry operation={key} entry={value} />
        )}

            <Tooltip id={'addNodePanel_tooltip'} />
        </div>
    )
};

export default AddNodePanelList;