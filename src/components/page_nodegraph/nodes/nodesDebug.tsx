import { memo } from "react";

// STATE
import { useNodesStore, useLinksStore, useCanvasStore, type StoredLink, useDomStore, type StoredSocket } from "@/state";

import { bodyStyling, colStyling, headingStyling, NodeTag, pStyling, rowStyling } from "./style";

const inputType = ['input', 'output'];

export function NodeDebugging({ nodeId, node }:{
    nodeId:string,
    node:any
}):React.JSX.Element {
    const hoveredNode:string|null|undefined = useCanvasStore(s => s.hoveredNode);
    const selectedNode:string|null|undefined = useCanvasStore(s => s.selectedNode);

    const linking = useLinksStore(s => s.linking);
    const linkProps = useLinksStore(s => s.linkProps);

    const socketFrom:StoredSocket|null|undefined = useNodesStore(s => { 
        if (!s.sockets || !linkProps || !linkProps.socketFrom || !s.sockets.has(linkProps.socketFrom)) return null;

        return s.sockets.get(linkProps.socketFrom);
    });

    const socketTo:StoredSocket|null|undefined = useNodesStore(s => { 
        if (!s.sockets || !linkProps || !linkProps.socketTo || !s.sockets.has(linkProps.socketTo)) return null;

        return s.sockets.get(linkProps.socketTo);
    });

    return (
        <div className={bodyStyling +'min-w-64 '}>
            <div className={colStyling}>
                <NodeTag nodeId={nodeId} node={node} />
                { /* SOCKETS & WIRES */}
                <div>
                    <div className={headingStyling}>
                        <p className={pStyling}>Node Info</p>
                    </div>
                    <p className={pStyling}>{ 'Node hover: ' +(String(hoveredNode)) }</p>
                    <p className={pStyling}>{ 'Selected node: ' +(String(selectedNode)) }</p>
                </div>

                <div className='divider h-[1px] my-1' />

                <div>
                    <div className={headingStyling}>
                        <p className={pStyling}>Linking</p>
                    </div>
                    <p className={pStyling}>{ 'Linking: ' +(String(linking)) }</p>
                </div>

                <div>
                    <div className={headingStyling}>
                        <p className={pStyling}>Socket Holding</p>
                    </div>
                    { socketFrom? <>
                        <p className={pStyling}>{ 'Element: ' +String(linkProps.socketFrom) }</p>
                        <p className={pStyling}>{ 'Field index: ' +String(socketFrom.idx) }</p>                   
                        <p className={pStyling}>{ 'Input type: ' +(socketFrom.inputType? inputType[socketFrom.inputType] : 'null') }</p>
                        <p className={pStyling}>{ 'Socket type: ' +String(socketFrom.socketType) }</p>
                    </> : 
                    <>
                        <p className={pStyling}>{ 'Element: null' }</p>
                        <p className={pStyling}>{ 'Field index: null:' }</p>                   
                        <p className={pStyling}>{ 'Input type: null' }</p>
                        <p className={pStyling}>{ 'Socket type: null' }</p>
                    </>
                    }
                </div>

                <div className='divider h-[1px] my-1'/>
                
                <div>
                    <div className={headingStyling}>
                        <p className={pStyling}>Socket Hover</p>
                    </div>
                    { socketTo? <>
                        <p className={pStyling}>{ 'Element: ' +String(linkProps.socketTo) }</p>
                        <p className={pStyling}>{ 'Field index: ' +String(socketTo.idx) }</p>                   
                        <p className={pStyling}>{ 'Input type: ' +String(socketTo.inputType) }</p>
                        <p className={pStyling}>{ 'Socket type: ' +String(socketTo.socketType) }</p>
                    </> : 
                    <>
                        <p className={pStyling}>{ 'Element: null' }</p>
                        <p className={pStyling}>{ 'Field index: null:' }</p>                   
                        <p className={pStyling}>{ 'Input type: null' }</p>
                        <p className={pStyling}>{ 'Socket type: null' }</p>
                    </>
                    }
                </div>
            </div>
        </div>

    )
};

export function NodeDebugNodes({ nodeId, node }:{
    nodeId:string,
    node:any
}):React.JSX.Element {
    const nodeIds = useNodesStore(s => s.nodeIds);

    const DebugNodeEntry = memo(function DebugNodeEntry({ nodeId }:{
        nodeId:string
    }):React.JSX.Element {
        const node:any|undefined = useNodesStore(s => s.nodes.get(nodeId));
        const deps:Set<string>|undefined = useNodesStore(s => s.nodeDependencies.get(nodeId));
        const registration = useDomStore(s => s.nodes.get(nodeId));

        return (
            <div className={rowStyling}>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ nodeId }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ node?.nodeType ?? '' }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-16 min-w-16 overflow-hidden'}>{ String(node?.dirty ?? 'false') }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-32 min-w-32 overflow-hidden'}>{ registration?.className ?? '' }</p>      
                
                <div className='flex max-w-40 overflow-hidden'>
                    <p className={pStyling}>{ '[' }</p>
                    { Array.from(deps ?? []).map((dep:string) =>
                        <p className={pStyling}>{ dep +',' }</p>
                    )}
                    <p className={pStyling}>{ ']' }</p>
                </div>

                {/* <div className='flex max-w-40 overflow-hidden'>
                    <p className={pStyling}>{ '[' }</p>
                    { Array.from(deps ?? []).map((dep:string) =>
                        <p className={pStyling}>{ dep +',' }</p>
                    )}
                    <p className={pStyling}>{ ']' }</p>
                </div> */}
            </div>
        )
    });

    return (
        <div className={bodyStyling +'min-w-150 '}>
            <NodeTag nodeId={nodeId} node={node} />

            <div className={rowStyling}>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Node Id</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Node Type</p>
                <p className='w-16 max-w-16 h-full white text-sm bg-zinc-600 rounded-sm items-center'>isDirty</p>
                <p className='w-32 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Registration</p>
                <p className='w-40 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Dependencies</p>
                {/* <p className='flex-1 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Sockets</p> */}
            </div>

            <div className={colStyling +'min-h-100 max-h-100 overflow-y-scroll pointer-events-auto'}
                onWheel={(e:any) => {
                    e.stopPropagation()
                }}
            >
            { Array.from(nodeIds).map((nodeId:string) =>
                <DebugNodeEntry nodeId={nodeId} />
            )}
            </div>
        </div>
    )
};

export function NodeDebugSockets({ nodeId, node }:{ nodeId:string }) {
    const socketIds = useNodesStore(s => s.socketIds);

    const DebugSocketEntry = ({ socketId }:{ socketId:string }) => {
        const socket:StoredSocket|null|undefined = useNodesStore(s => s.sockets.get(socketId));
        const registration = useDomStore(s => s.sockets.get(socketId));

        return (
            <div className={rowStyling}>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ socketId }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ socket?.nodeId ?? '' }</p>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ registration?.className ?? '' }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-16 min-w-16 overflow-hidden'}>{ socket?.inputType ?? '' }</p>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-16 min-w-16 overflow-hidden'}>{ socket?.socketType ?? '' }</p>

                {
                    socket?.inputType===0 ? <p className={pStyling +' bg-zinc-900 rounded-sm max-w-16 min-w-16 overflow-hidden'}>{ socket.inputLink }</p>
                    : socket?.inputType===1 ? <p>{ }</p>
                    : <p></p>
                }
            </div>
        )
    };

    return (
        <div className={bodyStyling +'min-w-72'}>
            <NodeTag nodeId={nodeId} node={node} />
            <div className={rowStyling}>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Socket Id</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Node Id</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Registration</p>
                <p className='w-16 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Input Type</p>
                <p className='w-16 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Socket Type</p>
                <p className='w-16 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Link/s</p>
            </div>

            <div className={colStyling +'h-100 max-h-100 overflow-y-scroll pointer-events-auto'}
                onWheel={(e:any) => {
                    e.stopPropagation()
                }}
            >
            { Array.from(socketIds).map((socketId:string) =>
                <DebugSocketEntry socketId={socketId} />
            )}
            </div>
        </div>
    )
};


export function NodeDebugLinks({ nodeId, node }:{ 
    nodeId:string,
    node:any
}) {
    const linkIds = useLinksStore(s => s.linkIds);

    const DebugLinkEntry = ({ linkId }:{
        linkId:string
    }):React.JSX.Element => {
        const link:StoredLink|null|undefined = useLinksStore(s => s.links.get(linkId));
        const registration = useDomStore(s => s.links.get(linkId))

        return (
            <div className={rowStyling}>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ linkId }</p>
                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ String(registration?.className) ?? '' }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ link?.nodeFrom }</p>

                <p className={pStyling +' bg-zinc-900 rounded-sm max-w-24 min-w-24 overflow-hidden'}>{ link?.nodeTo }</p>
            </div>
        )
    };

    return (
        <div className={bodyStyling +'min-w-72'}>
            <NodeTag nodeId={nodeId} node={node}/>
            <div className={rowStyling}>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Link Id</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>Registration</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>From</p>
                <p className='w-24 h-full white text-sm bg-zinc-600 rounded-sm items-center'>To</p>
            </div>

            <div className={colStyling +'h-100 max-h-100 overflow-y-scroll pointer-events-auto'}
                onWheel={(e:any) => {
                    e.stopPropagation()
                }}
            >
            { Array.from(linkIds).map((linkId:string) =>
                <DebugLinkEntry linkId={linkId} />
            )}
            </div>
        </div>
    )
};