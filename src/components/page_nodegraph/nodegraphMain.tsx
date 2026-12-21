import { memo, createContext, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

import { 
    NodegraphCanvas,
    NodegraphNodes,
    NodegraphLinks,
    NodegraphMenus,
    ActiveLink,
    NodegraphOptionsBar,
    PropertiesPanel
} from '.';
import { PlusIcon } from "@heroicons/react/24/outline";

import { getNodeTemplate } from "@/types/node";
import { recenterCanvas, getCanvasCenter, getRelativeMousePosition, usePanAndZoom } from "@/scripts/canvas";

// STATE
import { useCanvasStore, useDomStore, useNodesStore, type StoredNode, useWorkflowsStore, type StoredWorkflow } from "@/state";
import { Group, Panel } from "react-resizable-panels";
import { FilebarNodegraph } from "../filebar/index";
import { generateId } from "@/schema/generateId";
const { setProperty, togglePanel } = useCanvasStore.getState();
const { setWorkflow, onNodeCreated } = useWorkflowsStore.getState();
const { addNode, deleteNode } = useNodesStore.getState();

// TYPES
type pos = {
    x:number,
    y:number
};

type DraggableHandle = {
    startDragFromOutside: (e:any) => void;
};

interface MenusContext {
    optionsMenu:any, addNodeMenu:any
};

interface CanvasContext {
    rerender:number,
    wrapperRef:RefObject<HTMLElement|null>, canvasRef:RefObject<HTMLElement|null>, backgroundRef:RefObject<HTMLElement|null>,
    pan:any, zoomRef:RefObject<number>, panRef:RefObject<pos>, offsetRef:RefObject<pos>,
    draggableRefs:RefObject<Record<string, DraggableHandle|null>>,
    forceRerender:() => void,
    focusNode:(nodeId:string) => void,
    addNodeToCanvas: (e:PointerEvent, operation:string, nodeType:string, name?:string|null) => void,
    onViewportChanged: (pan:pos, zoom:number) => void
};

export const MenusContext = createContext<MenusContext>({} as MenusContext);
export const CanvasContext = createContext<CanvasContext>({} as CanvasContext);

function CanvasProvider({ children }:{ 
    children:Array<React.JSX.Element> 
}) {
    const selectedWorkflow = useCanvasStore(s => s.selectedWorkflow);

    const wrapperRef = useRef(document.getElementById('automation_canvas_wrapper'));
    const canvasRef = useRef(document.getElementById('automation_canvas'));
    const backgroundRef = useRef(document.getElementById('automation_canvas_background'));

    const offsetRef = useRef<pos>({ x:0, y:0 });
    const panRef = useRef<pos>({ x:0, y:0 });
    const zoomRef = useRef<number>(1.0);
    
    const draggableRefs = useRef<Record<string, DraggableHandle|null>>({});
    
    const hydrated = useCanvasStore(s => s.hydrated);
    const addingNode:{ e:any, operation:string, type:string, name:string|null }|null|undefined = useCanvasStore(s => s.addingNode);
    const [rerender, setRerender] = useState(0);

    const forceRerender = () => {
        setRerender(v => v+1);
    };

    const getWorkflowProps = () => {
        const props = { pan: { x:0, y:0 }, zoom:1.0}

        if (!selectedWorkflow) return props;

        const workflows = useWorkflowsStore.getState().workflows
        if (!workflows || !workflows.has(selectedWorkflow)) return props;

        const workflow = workflows.get(selectedWorkflow);
        if (!workflow) return props;

        return { pan:workflow.pan ?? { x:0, y:0 }, zoom: workflow.zoom ?? 1.0 };
    };
    
    const focusNode = (nodeId:string) => {
        if (!nodeId) return;
        
        const selectedNode = useNodesStore.getState().nodes.get(nodeId);
        if (!selectedNode) return;
        
        const selectedNodeEl = useDomStore.getState().nodes.get(nodeId);
        if (!selectedNodeEl) return;
        
        if (!canvasRef.current || !selectedNode || !selectedNode.position) return;
        
        const nodeOffset = { x:-selectedNode.position.x * zoomRef.current, y:-selectedNode.position.y * zoomRef.current };
        const canvasCenter = getCanvasCenter(wrapperRef.current);
        
        if (!canvasCenter) return;
        
        let panX = nodeOffset.x + canvasCenter.x;
        let panY = nodeOffset.y + canvasCenter.y;
        
        if (selectedNodeEl) {
            const rect = selectedNodeEl?.getBoundingClientRect();
            panX = panX - rect.width / 2;
            panY = panY - rect.width / 2;
        };
        
        onViewportChanged({ x:panX, y:panY }, zoomRef.current);
    };
    
    const addNodeToCanvas = (e:any, operation:string, nodeType:string, name?:string|null) => {
        if (!nodeType) return;
        const { selectedWorkflow, zoom } = useCanvasStore.getState();

        if (!selectedWorkflow) return;
        const position:pos|null = getRelativeMousePosition(e, canvasRef.current, zoom ?? 1.0);
        if (!position) return;
        
        const _id = generateId();
        
        const node:StoredNode|null = getNodeTemplate(_id, operation, nodeType, position, name ?? nodeType ?? "New node");
        if (!node) return;
        
        addNode(_id, node, position);
        onNodeCreated(selectedWorkflow, _id);
        
        // Wait for Draggable to mount
        requestAnimationFrame(() => {
            const handle = draggableRefs.current[_id];
            if (!handle) return;
            
            handle.startDragFromOutside(e);
        });
    };

    // ADDING NEW PANEL FROM FILEBAR
    useEffect(() => {
        const onPointerDown = () => {
            setProperty('addingPanel', null);
            window.removeEventListener('pointerdown', onPointerDown);
        };
        
        if (hydrated && addingNode && addingNode.e && addingNode.operation && addingNode.type) {
            addNodeToCanvas(addingNode.e, addingNode.operation, addingNode.type, addingNode.name);

            window.addEventListener('pointerdown', onPointerDown);
        };

        return (() => {
            window.removeEventListener('pointerdown', onPointerDown);
        })
    }, [addingNode]);


    // UNHANDLED CANVAS INPUTS
    useEffect(() => {
        const onKeyDown = (e:KeyboardEvent) => {
            const selectedNodeId = useCanvasStore.getState().selectedNode;
            
            switch (e.key) {
                case ("c"):
                case ("C"):
                    recenterCanvas(wrapperRef.current, canvasRef, panRef, zoomRef.current);
                    break;
                case ("f"):
                case ("F"):
                    if (selectedNodeId) focusNode(selectedNodeId);
                    break;
                case ("p"):
                case ("P"):
                    togglePanel('properties');
                    break;
                case ("n"):
                case ("N"):
                    togglePanel('addNode');
                    break;
                case ("x"):
                case ("X"):
                    if (selectedNodeId) deleteNode(selectedNodeId);
                    break;
                case ("ESC"):
                    setProperty('holdingNode', null)
            };
        };
                
        window.addEventListener('keydown', onKeyDown);
                
        return (() => {
            window.removeEventListener('keydown', onKeyDown);
        });
    }, []);

    useLayoutEffect(() => {
        if (!wrapperRef.current) return;

        const canvasRect:DOMRect = wrapperRef.current?.getBoundingClientRect();
        offsetRef.current.x = canvasRect.left;
        offsetRef.current.y = canvasRect.top;
    }, [wrapperRef.current]);

    const onLoad = () => {
        const { pan, zoom } = getWorkflowProps();

        return { pan, zoom };
    };
    
    const wheel = (zoom:number) => {
        setProperty('zoom', zoom);
        zoomRef.current = zoom;

        if (!selectedWorkflow) return;
        setWorkflow(selectedWorkflow, { 'zoom':zoom });
    };

    const pointerUp = (pan:pos) => {
        setProperty('pan', pan);
        panRef.current = pan

        if (!selectedWorkflow) return;
        setWorkflow(selectedWorkflow, { 'pan':pan });
    };

    const { setViewport } = usePanAndZoom({ wrapperRef, canvasRef, backgroundRef, setRerender, hydrated, onLoad, wheel, pointerUp });

    const onViewportChanged = (pan:pos, zoom:number) => {
        setViewport(pan, zoom);

        if (pan !== panRef.current) {
            panRef.current = pan
            setProperty('pan', pan);
            if (selectedWorkflow) setWorkflow(selectedWorkflow, { 'pan': pan });
        }

        if (zoom !== zoomRef.current) {
            zoomRef.current = zoom
            setProperty('zoom', zoom);
            if (selectedWorkflow) setWorkflow(selectedWorkflow, { 'zoom': zoom });
        }
    };

    // SET CANVAS PROPERTIES WHEN WORKFLOW IS SELECTED
    useEffect(() => {
        const { pan, zoom } = getWorkflowProps();

        panRef.current = pan;
        zoomRef.current = zoom;

        setViewport(pan ?? { x:0, y:0 }, zoom ?? 1.0)
    }, [selectedWorkflow]);
    
    const canvasContext = {
        rerender,
        wrapperRef, canvasRef, backgroundRef, pan: panRef.current, zoomRef,
        offsetRef, panRef,
        draggableRefs,
        forceRerender,
        focusNode, addNodeToCanvas, onViewportChanged
    };

    return (
        <CanvasContext.Provider value={canvasContext}>
            { children }
        </CanvasContext.Provider>
    );
};


const PageNodegraphMain = memo(function NodegraphMain() {
    const selectedWorkflow:string|null|undefined = useCanvasStore(s => s.selectedWorkflow);

    return (
        <div className={'panel2 relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}>
            <Group>
                <Panel defaultSize='200px' minSize='150px' maxSize='300px'>
                    <FilebarNodegraph />
                </Panel>

            {
                selectedWorkflow ? 
                <>
                    <Panel>
                        <CanvasProvider>
                            { /* CANVAS */ }
                            <NodegraphCanvas />

                            {/*  NODES */}
                            <NodegraphNodes selectedWorkflow={selectedWorkflow} />

                            { /* LINKS */ }
                            <NodegraphLinks selectedWorkflow={selectedWorkflow} />

                            { /* CURRENT LINK */ }
                            <ActiveLink />

                            { /* OPTIONS BAR */ }
                            <NodegraphOptionsBar />

                            { /* MENUS */ }
                            <NodegraphMenus />

                            { /* PROPERTIES PANEL */ }
                        </CanvasProvider>
                    </Panel>

                    <Panel defaultSize='200px' minSize='100px' maxSize='300px' collapsible>
                        <PropertiesPanel />
                    </Panel>
                </>
                :
                <Panel>
                    <div className='flex flex-col w-full h-full space-y-4 items-center justify-center'>
                        <p className='text text-lg font-bold'>Create or select a workflow to get started.</p>

                        <div className='panel2 flex flex-row w-64 h-10 ring-1 rounded-md space-x-2 items-center justify-center cursor-pointer hover:bg-zinc-900'
                            onClick={() => {

                            }}
                        >
                            <p className='flex text-sm select-none'>Create empty workflow</p>
                            <PlusIcon className='w-6 h-6' />
                        </div>
                    </div>
                </Panel>
            }
            </Group>
        </div>
    )
});

export default PageNodegraphMain;