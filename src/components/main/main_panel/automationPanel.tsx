// IMPORTS
import { createContext, useCallback, useEffect, useRef, useState, useLayoutEffect, type RefObject } from 'react';
import { getNodeTemplate } from '@/types/node';

// COMPONENTS
import { AutomationCanvas, AutomationNodes, AutomationMenus, AutomationLinks, ActiveLink } from './automation';

import OptionsBar from './automation/optionsBar';
import { PropertiesPanel } from './automation/menus';

import { Tooltip } from 'react-tooltip';

// SCRIPTS
import usePanAndZoom from './automation/canvasFunctions';

// STATE
import { useCanvasStore, useDomStore, useNodesStore, useWorkflowsStore, type StoredNode } from '@/state';
const { setPan } = useCanvasStore.getState();

const { addNode, deleteNode } = useNodesStore.getState();

// TYPES
type pos = {
    x:number,
    y:number
};

type DraggableHandle = {
    startDragFromOutside: (initial_mouse_pos:pos, pos:pos) => void;
};

interface MenusContext {
    optionsMenu:any, addNodeMenu:any
};

interface CanvasContext {
    rerender:number,
    wrapperRef:RefObject<HTMLElement|null>, canvasRef:RefObject<HTMLElement|null>, backgroundRef:RefObject<HTMLElement|null>,
    pan:any, zoomRef:RefObject<number>, panRef:RefObject<pos>, offsetRef:RefObject<pos>, useGridSnapRef:RefObject<boolean>,
    draggableRefs:RefObject<Record<string, DraggableHandle|null>>,
    forceRerender:() => void,
    getRelativeMousePosition:(e:PointerEvent) => void, getCanvasCenter:() => pos|null, recenterWindow:() => void, focusNode:(nodeId:string) => void,
    addNodeToCanvas: (e:PointerEvent, operation:string, nodeType:string, name?:string|null) => void
};

export const MenusContext = createContext<MenusContext>({} as MenusContext);
export const CanvasContext = createContext<CanvasContext>({} as CanvasContext);

import { getDB } from '@/db/indexedDB';

function CanvasProvider({ selectedWorkflow, children }:{ 
    selectedWorkflow:string|null,
    children:Array<React.JSX.Element> 
}) {
    const wrapperRef = useRef(document.getElementById('automation_canvas_wrapper'));
    const canvasRef = useRef(document.getElementById('automation_canvas'));
    const backgroundRef = useRef(document.getElementById('automation_canvas_background'));

    const draggableRefs = useRef<Record<string, DraggableHandle|null>>({});
    
    const offsetRef = useRef<pos>({ x:0, y:0 });
    const panRef = useRef<pos>({ x:0, y:0 });
    const zoomRef = useRef<number>(1.0);
    const useGridSnapRef = useRef<boolean>(false);
    
    const [hydrated, setHydrated] = useState(false);
    const [rerender, setRerender] = useState(0);

    const forceRerender = () => {
        setRerender(v => v+1);
    };
    
    const getRelativeMousePosition = (e:PointerEvent) => {
        // Convert screen space to canvas space
        const pointerX = (e.clientX - offsetRef.current.x - panRef.current.x) / zoomRef.current;
        const pointerY = (e.clientY - offsetRef.current.y - panRef.current.y) / zoomRef.current;
        
        return { x:pointerX, y:pointerY };
    };
    
    const recenterWindow = useCallback(() => {
        if (!canvasRef || !canvasRef.current) return;
        
        const center = getCanvasCenter();
        if (!center) return;
        
        const { x, y } = center;
        
        const centerX = x // zoomRef.current;
        const centerY = y // zoomRef.current;
        
        panRef.current = { x:centerX, y:centerY };
        canvasRef.current.style.transform = `translate(${centerX}px, ${centerY}px) scale(${zoomRef.current})`;
    }, [forceRerender]);
    
    const getCanvasCenter = useCallback(():pos|null => {
        if (!wrapperRef || !wrapperRef.current) return null;
        
        const el:Element = wrapperRef.current;
        const rect:DOMRect = el.getBoundingClientRect();
        
        const centerX = rect.width/ 2;
        const centerY = rect.height / 2;
        
        return { x:centerX, y:centerY };
    }, [wrapperRef.current]);
    
    const focusNode = (nodeId:string) => {
        if (!nodeId) return;
        
        const selectedNode = useNodesStore.getState().nodes.get(nodeId);
        if (!selectedNode) return;
        
        const selectedNodeEl = useDomStore.getState().nodes.get(nodeId);
        if (!selectedNodeEl) return;
        
        if (!canvasRef.current || !selectedNode || !selectedNode.position) return;
        
        const nodeOffset = { x:-selectedNode.position.x * zoomRef.current, y:-selectedNode.position.y * zoomRef.current };
        const canvasCenter = getCanvasCenter();
        
        if (!canvasCenter) return;
        
        let panX = nodeOffset.x + canvasCenter.x;
        let panY = nodeOffset.y + canvasCenter.y;
        
        if (selectedNodeEl) {
            const rect = selectedNodeEl?.getBoundingClientRect();
            panX = panX - rect.width / 2;
            panY = panY - rect.width / 2;
        };
        
        panRef.current = { x:panX, y:panY };
        
        canvasRef.current.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomRef.current})`;
        setPan({ x:panX, y:panY });
    };
    
    const addNodeToCanvas = (e:PointerEvent, operation:string, nodeType:string, name?:string|null) => {
        if (!nodeType) return;
        const position:pos = getRelativeMousePosition(e);
        
        const id = String(crypto.randomUUID());
        
        const node:StoredNode|null = getNodeTemplate(id, operation, nodeType, position, name);
        if (!node) return;
        
        addNode(id, node, position);
        
        // Wait for Draggable to mount
        requestAnimationFrame(() => {
            const handle = draggableRefs.current[id];
            if (!handle) return;
            
            handle.startDragFromOutside(e, position);
        });
    };
    
    useEffect(() => {
        let cancelled:boolean = false
        async function loadCanvas() {
            const db = await getDB();
            
            const pan = await db.get('canvas', 'pan');
            const zoom = await db.get('canvas', 'zoom');
            const useGridSnap = await db.get('canvas', 'useGridSnap')
            
            if (!cancelled) {
                panRef.current = pan?.value ?? { x:0, y:0 };
                zoomRef.current = zoom?.value ?? 1.0;
                useGridSnapRef.current = useGridSnap?.value ?? false;
                setHydrated(true);
            };
        };
        
        loadCanvas();
        
        return (() => {
            cancelled = true;
        });
    }, []);
    
    
    // UNHANDLED CANVAS INPUTS
    useEffect(() => {
        const onFocus = (e:KeyboardEvent) => {
            const selectedNodeId = useCanvasStore.getState().selectedNode;
            if (!selectedNodeId) return;
            
            switch (e.key) {
                case ("f"):
                    case ("F"):
                        focusNode(selectedNodeId);
                        break;
                        case ("x"):
                            case ("X"):
                                deleteNode(selectedNodeId);
                                break;
                            }
                        };
                        
                        window.addEventListener('keydown', onFocus);
                        
                        return (() => {
            
            window.removeEventListener('keydown', onFocus);
        })
    }, [])

    useLayoutEffect(() => {
        if (!wrapperRef.current) return;

        const canvasRect:DOMRect = wrapperRef.current?.getBoundingClientRect();
        offsetRef.current.x = canvasRect.left;
        offsetRef.current.y = canvasRect.top;
    }, [wrapperRef.current]);

    usePanAndZoom({ wrapperRef, canvasRef, backgroundRef, panRef, zoomRef, setRerender, hydrated });
    
    const canvasContext = {
        rerender,
        wrapperRef, canvasRef, backgroundRef, pan: panRef.current, zoomRef, useGridSnapRef,
        offsetRef, panRef,
        draggableRefs,
        forceRerender,
        getRelativeMousePosition, getCanvasCenter, recenterWindow, focusNode,
        addNodeToCanvas
    };

    return (
        <CanvasContext.Provider value={canvasContext}>
            { children }
        </CanvasContext.Provider>
    );
};


function AutomationPanel({ styling }:{
    styling:string
}):React.JSX.Element {
    const selectedWorkflow:string|null|undefined = useCanvasStore(s => s.selectedWorkflow);

    return (
        <>
            <div className={styling +' relative'}>
                <CanvasProvider selectedWorkflow={selectedWorkflow}>
                    { /* CANVAS */ }
                    <AutomationCanvas selectedWorkflow={selectedWorkflow} />

                    {/*  NODES */}
                    <AutomationNodes selectedWorkflow={selectedWorkflow} />

                    { /* MENUS */ }
                    <AutomationMenus />

                    { /* LINKS */ }
                    <AutomationLinks selectedWorkflow={selectedWorkflow} />

                    { /* CURRENT LINK */ }
                    <ActiveLink />

                    { /* OPTIONS BAR */ }
                    <OptionsBar />

                    { /* PROPERTIES PANEL */ }
                    <PropertiesPanel />
                </CanvasProvider>
            </div>
        </>
    )
};

export default AutomationPanel;