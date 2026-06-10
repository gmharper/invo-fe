import { useEffect, useRef, useState, memo, useContext } from "react";
import { createPortal } from 'react-dom'

import { GetNode } from './nodes/'
import { useNodesStore, useWorkflowsStore } from '@/state/'
import { Z } from "@/tools/";

// COMPONENTS
import { Draggable, Node } from "./nodes/";
import { CanvasContext } from "../automationPanel";

// TYPES

const AutomationNodes = memo(function AutomationNodes({ selectedWorkflow }:{ 
    selectedWorkflow:string|null
}) {
    const { draggableRefs } = useContext(CanvasContext);
    const [root, setRoot] = useState<HTMLElement | null>(null);

    const nodeIds:Set<string>|null|undefined = useWorkflowsStore(s => {
        if (!selectedWorkflow || !s.workflows) return null;
        if (!s.workflows.has(selectedWorkflow) || !s.workflows.has(selectedWorkflow)) return null;
        if (!s.workflows.get(selectedWorkflow) || !s.workflows.get(selectedWorkflow)?.nodes) return null;

        return s.workflows?.get(selectedWorkflow)?.nodes;
    });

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
            { Array.from(nodeIds).map((nodeId:string) => 
                <Draggable styling={'min-w-40 '}
                    key={nodeId+'_draggable'}
                    nodeId={nodeId}
                    ref={el => {
                        if (el) draggableRefs.current[nodeId] = el;
                        else delete draggableRefs.current[nodeId];
                    }}
                >
                    <Node nodeId={nodeId} />
                </Draggable>
            )}
        </div>,
        root
    )
});

export default AutomationNodes;