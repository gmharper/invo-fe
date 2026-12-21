import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { z } from 'zod';
import { workflowCreated, workflowDeleted, workflowUpdated } from "../signals";
import { defaultWorkflow } from "@/schema/workflow/workflowSchema";

const StoredWorkflowSchema = z.object({
    id: z.string().optional(),
    isGroup: z.boolean().optional(),
    name: z.string().nullable().optional(),
    nodes: z.set(z.string()).optional(),
    nodeDeps: z.map(z.string(), z.set(z.string())).optional(),
    nodePositions: z.map(z.string(), z.object({ x:z.number, y:z.number() })).optional(),
    links: z.set(z.string()).optional(),

    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().gt(0.0).optional(),
    useGridSnap: z.boolean().optional(),
    selectedNode: z.string().nullable().optional(),
});
export type StoredWorkflow = z.infer<typeof StoredWorkflowSchema>;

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
    workflowIds: Set<string>,

    createEmptyWorkflow: (workflow?:any) => void,
    addWorkflow: (id:string, workflow:StoredWorkflow|null) => void,
    setWorkflow: (id:string, workflow:any) => void,
    deleteWorkflow: (id:string) => void,

    getFilteredWorkflows:(search:string) => Array<[string, any]>,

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

    workflows: new Map<string, StoredWorkflow>(),
    workflowIds: new Set<string>(),
};

export const useWorkflowsStore = create<WorkflowsStore>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            createEmptyWorkflow: (workflow) => {
                set(s => {
                    if (!workflow.hasOwnProperty("_id") || !workflow._id) return s;
                    if (!workflow.hasOwnProperty("author") || !workflow.author) return s;

                    const next = new Map(s.workflows);
                    const workflowIds = new Set(s.workflowIds);

                    const newWorkflow = { ...defaultWorkflow, ...workflow };

                    const _id:string = workflow._id;
                    next.set(_id, newWorkflow);
                    workflowIds.add(_id);

                    workflowCreated.emit(_id, newWorkflow);

                    return { workflows:next, workflowIds };
                })
            },
    
            addWorkflow: (id, workflow) =>
                set(s => {
                    if (!id) return s;
                    
                    const next = new Map(s.workflows);
                    const workflowIds = new Set(s.workflowIds);

                    var newWorkflow = workflow;
                    if (!newWorkflow) return s;

                    next.set(id, newWorkflow);
                    workflowIds.add(id);

                    workflowCreated.emit(id, newWorkflow);
    
                    return { workflows:next, workflowIds };
                }),
    
            deleteWorkflow: (id) =>
                set(s => {
                    if (!id || !s.workflows.has(id)) return s;

                    const next = new Map(s.workflows);
                    const workflowIds = new Set(s.workflowIds)
    
                    next.delete(id);
                    workflowIds.delete(id);

                    workflowDeleted.emit(id, null)
    
                    return { workflows: next, workflowIds };
                }),

            setWorkflow: (id, workflow) =>
                set(s => {
                    if (!id || !workflow) return s;
                    
                    const next = new Map(s.workflows);
                    const Workflow = s.workflows.get(id);
                    const workflowParsed = StoredWorkflowSchema.parse(workflow);

                    next.set(id, { ...Workflow, ...workflowParsed });

                    return { workflows:next };
                }),

            getFilteredWorkflows: (search) => {
                const workflows = [...get().workflows];

                return workflows.filter(([_key, value]) => {
                    return value.name?.includes(search);
                })
            },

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

                    const workflow = { ...next.get(workflowId) };
                    if (!workflow) return s;

                    workflow.nodes = new Set(workflow.nodes);
                    workflow.nodes.add(nodeId);
                    workflowUpdated.emit(workflowId, workflow);

                    next.set(workflowId, workflow);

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
                    if (!workflowId || !nodeId) return s;

                    return s;
                }), 

            onNodeDeleted: (workflowId, nodeId) =>
                set(s => {
                    if (!workflowId || !nodeId || !s.workflows.has(workflowId) || !s.workflows.get(workflowId)) return s;
                    const next = new Map(s.workflows);

                    const workflow = { ...next.get(workflowId) };
                    if (!workflow) return s;

                    workflow.nodes = new Set(workflow.nodes);
                    workflow.nodes.delete(nodeId);

                    workflowUpdated.emit(workflowId, workflow);

                    next.set(workflowId, workflow);

                    return { workflows:next };
                }),

            onLinkCreated: (workflowId, linkId) =>
                set(s => {
                    if (!workflowId || !linkId) return s;

                    return s;
                }),

            onLinkDeleted: (workflowId, linkId) =>
                set(s => {
                    if (!workflowId || !linkId) return s;

                    return s;
                }),
    
            hydrateFromData: (data) => 
                set({
                    workflows: new Map(data.workflows),
                    workflowIds: new Set(data.workflowIds),

                    hydrated: true
                }),

            reset: () => {
                set(initialState);
            }
        }), 
    ),
);