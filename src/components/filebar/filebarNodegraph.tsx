import { memo, useEffect, useReducer, useState } from "react";

import { getRelativeMousePosition } from "@/scripts/canvas";

import { 
    inputNodeTypes, 
    chatNodeTypes,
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
import { FilebarSearch, FilebarSortBar, FilebarEntry, sortAndFilter } from "./index";
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

// STATE
import { useWorkflowsStore, useUIStore, useMenusStore, useCanvasStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { setWorkflow } = useWorkflowsStore.getState();
const { toggleMenu } = useMenusStore.getState();
const { setProperty:setCanvasProperty } = useCanvasStore.getState();

const defaultEntries:Record<string, any> = {
    'input':            { id:'input',       name: 'Input',        nodes: inputNodeTypes,       'expanded': false },
    'chat':             { id:'chat',        name: 'Chat',         nodes: chatNodeTypes,        'expanded': false },
    'convertor':        { id:'convertor',   name: 'Convertor',    nodes: convertorNodeTypes,   'expanded': false },
    'math':             { id:'math',        name: 'Math',         nodes: mathNodeTypes,        'expanded': false },
    'mathCompare':      { id:'mathCompare', name: 'Comparison',   nodes: mathCompareNodeTypes, 'expanded': false },
    'mathRound':        { id:'mathRound',   name: 'Rounding',     nodes: mathRoundNodeTypes,   'expanded': false },
    'mathTrig':         { id:'mathTrig',    name: 'Trigonometry', nodes: mathTrigNodeTypes,    'expanded': false },
    'vectorMath':       { id:'vectorMath',  name: 'Vector Math',  nodes: vectorMathNodeTypes,  'expanded': false },
    'string':           { id:'string',      name: 'String',       nodes: stringNodeTypes,      'expanded': false },
    'color':            { id:'color',       name: 'Color',        nodes: colorNodeTypes,       'expanded': false },
    'array':            { id:'array',       name: 'Array',        nodes: arrayNodeTypes,       'expanded': false },
    'table':            { id:'table',       name: 'Table',        nodes: tableNodeTypes,       'expanded': false },
    'json':             { id:'json',        name: 'Json',         nodes: jsonNodeTypes,        'expanded': false },
    'layout':           { id:'layout',      name: 'Layout',       nodes: layoutNodeTypes,      'expanded': false },
    'output':           { id:'output',      name: 'Output',       nodes: outputNodeTypes,      'expanded': false },
    'debug':            { id:'debug',       name: 'Debug',        nodes: debugNodeTypes,       'expanded': false }
};

const FilebarNodegraph = memo(function FilebarNodegraph({}:{}) {
    const hydrated:boolean = useWorkflowsStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.nodegraphProps);

    const workflows = useWorkflowsStore(s => s.workflows);
    
    const selected = useCanvasStore(s => s.selectedWorkflow);
    const search:string|null|undefined = props?.search ?? null;
    const sort:string|null|undefined = props?.sort;
    const direction:string|null|undefined = props?.sort_direction;
    
    const nodesSearch:string|null|undefined = props?.nodesSearch;
    
    const filtered = sortAndFilter(workflows, sort, direction, search);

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

    return (
        <div className='bar relative flex flex-col w-full h-full border-r-1 border-zinc-900 z-500'>
            <>
            {
                !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                : 
                <div className='flex flex-col w-full h-full'>
                    <div className='flex w-full p-1'>
                        <FilebarSearch
                            placeholder={"Search workflows..."}
                            value={search ?? ""}
                            onChange={(value) => {
                                const newProps = { ...props, search:value };
                                setProperty('filebarPanel', { nodegraphProps:newProps });
                            }}
                        />
                    </div>

                    <div className='divider flex w-full h-[1px]'/>
                
                    <div className='flex flex-col w-full max-h-80 h-80 overflow-y-scroll p-1'>
                    {
                        
                        [...filtered].map(([key, workflow]:[key:string, workflow:any]) => {
                            if (workflow.isGroup) return <></>;
                        
                            return (
                                <FilebarEntry
                                    id={key}
                                    name={workflow.name}
                                    isSelected={selected===key}
                                    onSelect={(id) => { 
                                        setCanvasProperty('selectedWorkflow', key);
                                    }}
                                    onNameChange={(id, value) => { setWorkflow(id, { name:value }); }}
                                    onRightClick={(e, id) => {
                                        toggleMenu('workflowOptions', { el:e.currentTarget, props:{ id } });
                                        setCanvasProperty('selectedWorkflow', key);
                                    }}
                                />
                            )
                        })
                    }
                    </div>

                    <div className='divider flex w-full h-[1px]' />

                    <FilebarSearch
                        placeholder={"Search nodes..."}
                        value={nodesSearch ?? ""}
                        onChange={(value) => {
                            const newProps = { ...props, nodesSearch:value };
                            setProperty('filebarPanel', { nodegraphProps:newProps });
                        }}
                    />

                    <div className='divider flex w-full h-[1px]'/>

                    { /* NODE LIST */ }
                    <div className='flex flex-col w-full h-full overflow-y-scroll p-1'>
                    {
                        Object.entries(entries).map(([key, entry]:[key:string, entry:any]) => {
                            const nodes = entry.nodes();

                            return (
                                <div className='flex flex-col'>
                                    <div className='hovered flex flex-row w-full min-h-5 h-5 rounded-sm items-center px-2 cursor-pointer'
                                        onClick={(e:any) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setEntries({ id:key, expanded:!entry.expanded})
                                        }}
                                        onDoubleClick={(e:any) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                        }}
                                    >
                                        <p className='text flex w-full h-full items-center text-xs select-none'>{ entry.name }</p>
                                        <div className='flex-1' />
                                        { entry.expanded? <ArrowDropDown className='icon flex w-3 h-full'/> : <ArrowRight className='icon flex w-3 h-full'/> }
                                    </div>

                                { nodes && entry.expanded && Object.entries(nodes).map(([key, value]:[key:string, value:any], idx:number) =>
                                    <div className={'hovered flex w-full h-5 cursor-pointer'}
                                        onPointerDown={(e:any) => {
                                            e.stopPropagation();
                                            setCanvasProperty('addingNode', { e, operation:entry.id, type:key, name:value.name});
                                        }}
                                        data-tooltip-id='addNodePanel_tooltip' data-tooltip-content={value.hasOwnProperty('tooltip')? value.tooltip : ''}
                                    >
                                        <p className='white flex w-full h-full text-xs align-left items-center select-none px-4'>{ value.defaultName }</p>
                                    </div>
                                )}
                                </div>
                            )
                        })
                    }
                    </div>
                </div>
            }
            </>

            <div className='flex-1' />
        </div>
    )
});

export default FilebarNodegraph;