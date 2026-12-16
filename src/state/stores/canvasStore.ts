import { create } from 'zustand';
import { canvasUpdated, canvasUpdatedDebounced } from '../signals';
import { z } from 'zod';

interface pos {
    x:number,
    y:number
};

const InventoriesPanelSchema = z.object({
    open: z.boolean().optional(),
    width: z.number().optional()
});
export type InventoriesPanel = z.infer<typeof InventoriesPanelSchema>;

const PropertiesPanelSchema = z.object({
    open: z.boolean().optional(),
    width: z.number().optional()
});
export type PropertiesPanel = z.infer<typeof PropertiesPanelSchema>;

const AddNodePanelSchema = z.object({
    open: z.boolean().optional(),
    width: z.number().optional(),

    input: z.object({ open:z.boolean() }).optional(),
    convertor: z.object({ open:z.boolean() }).optional(),
    math: z.object({ open:z.boolean() }).optional(),
    mathCompare: z.object({ open:z.boolean() }).optional(),
    mathRound: z.object({ open:z.boolean() }).optional(),
    mathTrig: z.object({ open:z.boolean() }).optional(),
    vectorMath: z.object({ open:z.boolean() }).optional(),
    string: z.object({ open:z.boolean() }).optional(),
    array: z.object({ open:z.boolean() }).optional(),
    table: z.object({ open:z.boolean() }).optional(),
    json: z.object({ open:z.boolean() }).optional(),
    layout: z.object({ open:z.boolean() }).optional(),
    output: z.object({ open:z.boolean() }).optional(),
    debug: z.object({ open:z.boolean() }).optional()
});
export type AddNodePanel = z.infer<typeof AddNodePanelSchema>;

const StoredCanvasSchema = z.object({
    selectedWorkflow: z.string().nullable(),
    groupHistory: z.array(z.string()).optional(),
    propertiesPanel: PropertiesPanelSchema.optional(),
    addNodePanel: AddNodePanelSchema.optional(),
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().min(0).optional(),
    useGridSnap: z.boolean().optional(),
    addingNode: z.object({ 
        e:z.any(), operation:z.string(), type:z.string(), name:z.string().nullable() 
    }).nullable().optional(),
    selectedNode: z.string().nullable().optional(),
    currentGroupNode: z.string().nullable().optional(),
    hoveredNode: z.string().nullable().optional(),
    holdingNode: z.string().nullable().optional(),
    nodeClipboard: z.string().nullable().optional(),
});
export type StoredCanvas = z.infer<typeof StoredCanvasSchema>;


interface CanvasState extends StoredCanvas {
    hydrated: boolean,

    setPanel: (panel:string, value:any) => void,
    togglePanel: (panel:string) => void,

    setProperty: (key:string, value:any) => void,

    addGroupHistory: (groupId:string) => void,
    removeGroupHistory: () => void,
    setGroupHistory: (groupHistory:Array<string>) => void,

    reset: () => void,
    hydrateFromData: (data:any) => void
};

export const defaultCanvas = {
    selectedWorkflow: null,
    groupHistory: [],
    addNodePanel: {
        open: false,
        width: 256
    },
    propertiesPanel: {
        open: false,
        width: 256
    },
    pan: { x:0, y:0 },
    zoom: 1.0,
    useGridSnap: false,
    currentGroupNode: null,
    addingNode: null,
    selectedNode: null,
    hoveredNode: null,
    holdingNode: null,
    nodeClipboard: null,
};

export const useCanvasStore = create<CanvasState>() (
    (set, get) => ({
        hydrated: false,
        ...defaultCanvas,

        setPanel: (panel, value) => set(
            s => {
                if (!value) return s;

                let parsedValue

                switch (panel) {
                    case 'addNode':
                        parsedValue = AddNodePanelSchema.parse(value);
                        canvasUpdated.emit('canvas', { 
                            selectedWorkflow:s.selectedWorkflow, 
                            addNodePanel: { ...s.addNodePanel, ...parsedValue }
                        })
                        return { addNodePanel: { ...s.addNodePanel, ...parsedValue }};
                    case 'properties':
                        parsedValue = PropertiesPanelSchema.parse(value);
                        canvasUpdated.emit('canvas', { 
                            selectedWorkflow:s.selectedWorkflow, 
                            propertiesPanel: { ...s.propertiesPanel, ...parsedValue }
                        })
                        return { propertiesPanel: { ...s.propertiesPanel, ...parsedValue }};
                };

                return s;
            }
        ),

        togglePanel: (panel) => set(
            s => {
                switch (panel) {
                    case 'addNode':
                        return { addNodePanel: { ...s.addNodePanel, open:!s.addNodePanel.open}}
                    case 'properties':
                        return { propertiesPanel: { ...s.propertiesPanel, open:!s.propertiesPanel.open }}
                };

                return s;
            }
        ),

        setProperty: (key, value) => set(
            s => {
                if (!key || !s.hasOwnProperty(key)) return s;
                
                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, [key]:value });
                
                if (value === null) return { [key]: null }
                else if (typeof(value)==='object') {
                    if (Array.isArray(value)) return { [key]: [...value] }
                    else return { [key]: { ...value } }
                };

                return { [key]: value };
            }
        ),

        addGroupHistory: (groupId) => set(
            s => {
                const next:Array<string> = [...s.groupHistory];
                if (!next) return s;
                if (next.includes(groupId)) return s;

                next.push(groupId);
                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, groupHistory:next, currentGroupNode:groupId })

                return { groupHistory: next, currentGroupNode: groupId }
            }
        ),

        removeGroupHistory: () => set(
            s => {
                const next = [...s.groupHistory];
                if (!next) return s;
                
                if (next.length < 1) { 
                    canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, groupHistory:[], currentGroupNode:null });
                    return { groupHistory: [], currentGroupNode:null };
                };

                next.pop();
                if (next.length < 1) { 
                    canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, groupHistory:[], currentGroupNode:null });
                    return { groupHistory: [], currentGroupNode: null };
                };

                const groupNode = next.at(-1);

                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, groupHistory:next });
                return { groupHistory: next, currentGroupNode: groupNode };
            }
        ),

        setGroupHistory: (groupHistory) => set(
            s => {
                let groupNode:string|null|undefined = null;
                if (groupHistory.length > 0) groupNode = groupHistory.at(-1);
                if (groupNode===undefined) return s;

                canvasUpdated.emit('canvas', { selectedWorkflow:s.selectedWorkflow, groupHistory:groupHistory, currentGroupNode:groupNode });
                return { groupHistory: groupHistory, currentGroupNode:groupNode };
            }
        ),

        hydrateFromData: (data) => 
            set(s => {
                if (!data) return s;
                const parsedData = StoredCanvasSchema.parse(data);

                return {
                    selectedWorkflow: parsedData.selectedWorkflow ?? s.selectedWorkflow,
                    groupHistory: parsedData.groupHistory ?? s.groupHistory,
                    propertiesPanel: parsedData.propertiesPanel ?? { open:false, width: 256 },
                    addNodePanel: parsedData.addNodePanel ?? { open:false, width: 256 },
                    pan: parsedData.pan ?? s.pan,
                    zoom: parsedData.zoom ?? s.zoom,
                    useGridSnap: parsedData.useGridSnap ?? s.useGridSnap,
                    addingNode: parsedData.addingNode ?? null,
                    selectedNode: parsedData.selectedNode ?? s.selectedNode,
                    currentGroupNode: parsedData.currentGroupNode ?? s.currentGroupNode,
                    hoveredNode: parsedData.hoveredNode ?? null,
                    holdingNode: parsedData.holdingNode ?? null,
                    nodeClipboard: parsedData.nodeClipboard ?? null,

                    hydrated: true
                };
            }),

        reset: () => {},
    }),
);