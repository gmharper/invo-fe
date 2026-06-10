import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { z } from 'zod';
import { workflowCreated, workflowDeleted, workflowUpdated } from "./signals";

const StoredWorkflowSchema = z.object({
    id: z.string().optional(),
    name: z.string().nullable().optional(),
    nodes: z.set(z.string()).optional(),
    nodeDeps: z.map(z.string(), z.set(z.string())).optional(),
    nodePositions: z.map(z.string(), z.object({ x:z.number, y:z.number() })).optional(),
    links: z.set(z.string()).optional(),

    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().gt(0.0).optional(),
    useGridSnap: z.boolean().optional(),
    selectedNode: z.string().nullable().optional()
});
export type StoredWorkflow = z.infer<typeof StoredWorkflowSchema>;

const WorkflowPartialSchema = z.object({
    name: z.string().nullable().optional()
});
export type WorkflowPartial = z.infer<typeof WorkflowPartialSchema>;

const CanvasStateSchema = z.object({
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().gt(0.0).optional(),
    selectedNode: z.string().nullable().optional(),
    useGridSnap: z.boolean().optional()
});
type CanvasState = z.infer<typeof CanvasStateSchema>;

type WorkflowsStore = {
    initialLoad: boolean,
    hydrated: boolean,
    
    workflows: Map<string, StoredWorkflow>, // contains sets: (nodes), maps: (nodePositions)
    workflowsPartial: Map<string, WorkflowPartial>,
    workflowIds: Set<string>,

    addWorkflow: (id:string, workflow:StoredWorkflow) => void,
    setWorkflow: (id:string, workflow:any) => void,
    deleteWorkflow: (id:string) => void,

    onCanvasUpdated: (workflowId:string, canvasState:CanvasState) => void,
    onNodeCreated: (workflowId:string, nodeId:string) => void,
    onNodeValueUpdated: (workflowId:string, nodeId:string) => void,
    onNodePositionUpdated: (workflowId:string, nodeId:string) => void,
    onNodeDeleted: (workflowId:string, nodeId:string) => void,
    onLinkCreated: (workflowId:string, linkId:string) => void,
    onLinkDeleted: (workflowId:string, linkId:string) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    hydrated: false,

    workflows: new Map<string, StoredWorkflow>(),
    workflowsPartial: new Map<string, WorkflowPartial>(),
    workflowIds: new Set<string>(),
};

export const useWorkflowsStore = create<WorkflowsStore>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
    
            addWorkflow: (id, workflow) =>
                set(s => {
                    const next = new Map(s.workflows);
                    const workflowsPartial = new Map(s.workflowsPartial)

                    next.set(id, workflow);
                    workflowsPartial.set(id, { name: workflow.name });

                    workflowCreated.emit(id, workflow);
    
                    return { workflows: next, workflowsPartial };
                }),
    
            deleteWorkflow: (id) =>
                set(s => {
                    if (!id || !s.workflows.has(id)) return s;

                    const next = new Map(s.workflows);
                    const workflowsPartial = new Map(s.workflowsPartial)
                    const workflowIds = new Set(s.workflowIds)
    
                    next.delete(id);
                    workflowsPartial.delete(id)
                    workflowIds.delete(id);

                    workflowDeleted.emit(id, null)
    
                    return { workflows: next, workflowsPartial, workflowIds };
                }),

            setWorkflow: (id, workflow) =>
                set(s => {
                    if (!id || !workflow) return s;

                    const workflowsPartial = new Map(s.workflowsPartial);
                    
                    const Workflow = s.workflows.get(id);
                    const WorkflowPartial = s.workflows.get(id);

                    const workflowParsed = StoredWorkflowSchema.parse(workflow);
                    const workflowPartialParsed = WorkflowPartialSchema.parse(workflow);

                    s.workflows.set(id, { ...Workflow, ...workflowParsed });
                    workflowsPartial.set(id, { ...WorkflowPartial, ...workflowPartialParsed })

                    console.log(workflowPartialParsed)

                    return { workflowsPartial };
                }),

            onCanvasUpdated: (id, canvasState) =>
                set(s => {
                    if (!id || !canvasState) return s;

                    const next = new Map(s.workflows);
                    if (!next.get(id)) return s;

                    const canvasStateParsed = CanvasStateSchema.parse(canvasState);

                    const newWorkflow = { ...next.get(id), ...canvasStateParsed };

                    workflowUpdated.emit(id, newWorkflow);

                    next.set(id, newWorkflow);

                    return { workflows: next };
                }),

            onNodeCreated: (workflowId, nodeId) =>
                set(s => {
                    if (!workflowId || !s.workflows.has(workflowId) || !nodeId) return s;

                    const next = new Map(s.workflows);
                    if (!next) return s;

                    const workflow = next.get(workflowId);
                    if (!workflow) return s;

                    workflow.nodes = new Set(workflow.nodes);
                    workflow.nodes.add(nodeId);
                    workflowUpdated.emit(workflowId, workflow);

                    return { workflows: next };
                }),

            onNodeValueUpdated: (workflowId, nodeId) =>
                set(s => {
                    if (!workflowId || !s.workflows.has(workflowId) || !nodeId) return s;

                    const next = new Map(s.workflows);

                    if (!next.get(workflowId)?.nodes) return s;

                    next.get(workflowId)?.nodes
                    return s;
                }),

            onNodePositionUpdated: (workflowId, nodeId) =>
                set(s => {

                    return s;
                }), 

            onNodeDeleted: (workflowId, nodeId) =>
                set(s => {
                    const next = s.workflows;

                    if (!workflowId || !nodeId || !next.has(workflowId) || !next.get(workflowId)) return s;

                    next.get(workflowId).nodes = new Set(next.get(workflowId).nodes);

                    next.get(workflowId)?.nodes.delete(nodeId);

                    workflowUpdated.emit(workflowId, next.get(workflowId));

                    return { };
                }),

            onLinkCreated: (workflowId, linkId) =>
                set(s => {
                    return s;
                }),

            onLinkDeleted: (workflowId, linkId) =>
                set(s => {
                    return s;
                }),
    
            hydrateFromData: (data) => 
                set({
                    workflows: new Map(data.workflows),
                    workflowsPartial: new Map(data.workflowsPartial),
                    workflowIds: new Set(data.workflowIds),
                }),

            reset: () => {
                set(initialState)
            }
        }), 
    ),
);