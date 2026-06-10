// IMPORTS
import { useEffect, useState } from "react"
import { useUIStore, useNodesStore } from '@/state';
import { Z } from "@/tools";

// COMPONENTS
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { Field } from "../nodes";
import { fieldStyling } from '../nodes/style';

import type { Node as NodeClass } from '@/classes'

function PropertiesPanel() {
    const selectedNodeId = useUIStore(s => s.selectedNodeId);

    const node = useNodesStore(s =>
        selectedNodeId ? s.getNode(selectedNodeId) : null
    );

    const [open, setOpen] = useState(false);

    return (
        <div className={'absolute top-20 right-6 z-50 ' +(open? 'min-w-64 w-64 bg-zinc-800 rounded-md p-2 shadow-xs shadow-black' : 'w-0')}
            style={{
                zIndex: Z['canvas_widgets']
            }}
        >
            <div className='absolute top-4 -left-4 w-4 h-8 bg-zinc-800 rounded-l-md items-center ring-1 ring-zinc-500 cursor-pointer'
                style={{
                    zIndex: Z['canvas_widgets']
                }}
                onClick={() => { setOpen(!open) }}    
            >
                { open? 
                    <ChevronDownIcon className='flex w-full h-full items-center'/> 
                    : <ChevronRightIcon className='flex w-full h-full items-center'/> 
                }
            </div>

            <div className='flex flex-col'
                style={{
                    visibility: open? 'visible' : 'hidden',
                    zIndex: Z['canvas_widgets']
                }}
            >
                { node?
                <div className='flex flex-col'>
                    <div className='flex flex-row p-1'>
                        <p className='flex w-24 h-full white text-xs'>Id</p>
                        <p className='flex w-full h-full darker rounded-md white text-xs p-[2px]'>{ node.hasOwnProperty('id')? node.id : '' }</p>
                    </div>

                    <div className='flex flex-row p-1'>
                        <p className='flex w-24 h-full white text-xs'>Name</p>
                        <input className='flex w-full h-full darker rounded-md white text-xs p-[2px]'
                            value={ node.hasOwnProperty('name')? node.name : '' }
                            onChange={(e:any) => {
                                useNodesStore
                            }}
                        />
                    </div>

                    <div className='flex flex-row p-1'>
                        <p className='flex w-24 h-full white text-xs'>Operation</p>
                        <p className='flex w-full h-full darker rounded-md white text-xs p-[2px] items-center'>{ node.hasOwnProperty('operation')? node.operation : '' }</p>
                    </div>

                    <div className='flex flex-row p-1'>
                        <p className='flex w-24 h-full white text-xs'>Node Type</p>
                        <p className='flex w-full h-full darker rounded-md white text-xs p-[2px] items-center'>{ node.hasOwnProperty('nodeType')? node.nodeType : '' }</p>
                    </div>

                    <div className='divider my-2' />

                    { /* INPUTS */ }
                    <div>
                        <p className='flex w-24 h-full white text-xs'>Inputs</p>
                    </div>

                    <div>
                        { node.inputs.map((input:any, i:number) => 
                            <Field nodeId={selectedNodeId ?? ''} idx={i} inputType={0} socketType={input.type} useSocket={false} />
                        )}
                    </div>

                    { /* OUTPUTS */ }
                </div>
                : <></>
                }
            </div>
        </div>
    )
};

export default PropertiesPanel;