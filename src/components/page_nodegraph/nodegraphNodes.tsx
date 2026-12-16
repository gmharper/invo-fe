import { useEffect, useState, memo, useContext } from "react";
import { Z } from "@/tools/";
import { createPortal } from 'react-dom'

// STATE
import { CanvasContext } from "./nodegraphMain";
import { useCanvasStore, useNodesStore, useWorkflowsStore } from '@/state/';
const { setProperty } = useCanvasStore.getState();
const { setPosition } = useNodesStore.getState();

// COMPONENTS
import Draggable from "@/scripts/canvas/draggable";
import { Node } from "./nodes";

interface pos {
    x:number,
    y:number
};

const NodegraphNodes = memo(function NodegraphNodes({ selectedWorkflow }:{ 
    selectedWorkflow:string|null,
}) {
    const { offsetRef, draggableRefs } = useContext(CanvasContext);
    const [root, setRoot] = useState<HTMLElement|null>(null);

    const useGridSnap:boolean = useCanvasStore(s => s.useGridSnap);
    const groupHistory = useCanvasStore(s => s.groupHistory);

    const nodeIds:Set<string>|null|undefined = useWorkflowsStore(s => {
        if (!s.workflows) return null;

        if (groupHistory && groupHistory.length > 0) {
            const groupId = groupHistory.at(-1);

            if (groupId && s.workflows.has(groupId) && s.workflows.get(groupId)) {
                return s.workflows?.get(groupId)?.nodes;
            };
        };

        if (!selectedWorkflow) return null;
        if (!s.workflows.has(selectedWorkflow) || !s.workflows.has(selectedWorkflow)) return null;
        if (!s.workflows.get(selectedWorkflow) || !s.workflows.get(selectedWorkflow)?.nodes) return null;

        return s.workflows?.get(selectedWorkflow)?.nodes;
    });

    const getProps = (nodeId:string):{ nodePos:pos, offset:pos, pan:pos, zoom:number, useGridSnap:boolean } => {
        const nodePos:{ x:number, y:number }|undefined = useNodesStore.getState().nodePositions.get(nodeId);

        const offset = offsetRef.current;
        const { pan, zoom, useGridSnap } = useCanvasStore.getState();

        if (!nodePos) return { nodePos:{ x:0, y:0 }, offset, pan, zoom, useGridSnap };

        return { nodePos, offset, pan, zoom, useGridSnap };
    };

    const pointerDown = (nodeId:string) => {
        setProperty('selectedNode', nodeId);
        setProperty('holdingNode', nodeId);
        setProperty('addingNode', null);
    };

    const pointerUp = (nodeId:string, pos:{ x:number, y:number }, e:any) => {
        setPosition(nodeId, pos);
        setProperty('holdingNode', null);
    };

    useEffect(() => {
        setRoot(document.getElementById('automation_canvas'));
    }, []);

    if (!root || !nodeIds) return <></>;
    
    return createPortal(
        <div className=''
            id='automation_canvas_nodes'
            style={{ 
                position: 'absolute',
                inset: '0px',
                backgroundColor: 'transparent',
                zIndex: Z['nodes_layer'],
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            { nodeIds && Array.from(nodeIds).map((nodeId:string) =>
                <Draggable 
                    key={nodeId}
                    styling={'min-w-40 '}
                    nodeId={nodeId}
                    ref={el => {
                        if (el) draggableRefs.current[nodeId] = el;
                        else delete draggableRefs.current[nodeId];
                    }}
                    useGridSnap={useGridSnap}
                    rerender={0}
                    getProps={getProps}
                    pointerDown={pointerDown}
                    pointerUp={pointerUp}
                >
                    <Node nodeId={nodeId} />
                </Draggable>
            )}
        </div>,
        root
    )
});

export default NodegraphNodes;