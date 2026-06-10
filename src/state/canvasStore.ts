import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { canvasUpdated, canvasUpdatedDebounced } from './signals';

interface pos {
    x:number,
    y:number
};

interface CanvasState {
    selectedWorkflow: string|null,
    workflowsDropdownOpen: boolean,
    pan: pos,
    zoom: number,
    useGridSnap: boolean,
    selectedNode: string|null,
    nodeHover: string|null,
    holdingNode: string|null,
    nodeClipboard: string|null,

    setSelectedWorkflow: (workflowId:string|null) => void,
    setWorkflowsDropdownOpen: (open:boolean) => void,
    setPan: (offset:pos) => void,
    setZoom: (zoom:number) => void,
    setUseGridSnap: (gridSnap:boolean) => void,
    setSelectedNode: (nodeId:string|null) => void,
    setNodeHover: (nodeId:string|null) => void,
    setHoldingNode: (nodeId:string|null) => void,
    setNodeClipboard: (nodeId:string|null) => void,

    reset: () => void,
    hydrateFromData: (data:any) => void
};

const initialState = {
    selectedWorkflow: 'defaultVectorMath',
    workflowsDropdownOpen: false,
    pan: { x:0, y:0 },
    zoom: 1.0,
    useGridSnap: false,
    selectedNode: null,
    nodeHover: null,
    holdingNode: null,
    nodeClipboard: null
};

export const useCanvasStore = create<CanvasState>() (
    (set, get) => ({
        ...initialState,

        setSelectedWorkflow: (workflowId) => set(
            s => {
                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow });

                return { selectedWorkflow: workflowId };
            }),

        setWorkflowsDropdownOpen: (open) => set({ workflowsDropdownOpen: open }),

        setPan: (offset) => set(
            s => { 
                canvasUpdatedDebounced.emit('canvas', { selectedWorkflow:s.selectedWorkflow, pan:offset });

                return { pan: offset };
            }),

        setZoom: (zoom) => set(
            s => { 
                canvasUpdatedDebounced.emit('canvas', { selectedWorkflow:s.selectedWorkflow, zoom:zoom });

                return { zoom: zoom };
            }),

        setUseGridSnap: (gridSnap) => set(
            s => {
                canvasUpdatedDebounced.emit('canvas', { selectedWorkflow:s.selectedWorkflow, useGridSnap:gridSnap });

                return { useGridSnap: gridSnap };
            }),

        setSelectedNode: (nodeId) => set(
            s => {
                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, selectedNode:nodeId });

                return { selectedNode: nodeId };
            }),

        setNodeHover: (nodeId) => set({ nodeHover: nodeId }),

        setHoldingNode: (nodeId) => set(s => { return { holdingNode: nodeId }}),

        setNodeClipboard: (nodeId) => set({ nodeClipboard: nodeId }),

        hydrateFromData: (data) => 
            set(s => {
                if (!data) return s;

                return {
                    pan: data.pan ?? s.pan,
                    zoom: data.zoom ?? s.zoom,
                    selectedNode: data.selectedNode ?? s.selectedNode
                };
            }),

        reset: () => {},
    }),
);