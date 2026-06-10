import { z } from 'zod';

interface pos {
    x:number,
    y:number
};

const WorkflowInputSchema = z.object({
    id: z.string(),
    name: z.string(),
    pan: z.object({ x:z.number(), y:z.number() }).optional().default({ x:0, y:0 }),
    zoom: z.number().optional().default(1.0),
    selectedNode: z.string().nullable().optional().default(null),

    nodes: z.set(z.string()).optional().default(new Set()),
    nodePositions: z.map(z.string(), z.object({ x:z.number(), y:z.number() })).optional().default(new Map()),
    nodeDeps: z.map(z.string(), z.set(z.string())),
    links: z.set(z.string())
});
type WorkflowInput = z.infer<typeof WorkflowInputSchema>;

class Workflow {
    id: string;
    name: string;

    pan: pos;
    zoom: number;
    selectedNode: string|null;

    nodes: Set<string>;
    nodePositions: Map<string, pos>;
    nodeDeps: Map<string, Set<string>>;
    links: Set<string>;

    constructor(workflowInput:WorkflowInput) {
        const props = WorkflowInputSchema.parse(workflowInput);

        this.id = props.id ?? crypto.randomUUID(),
        this.name = props.name ?? 'New workflow'

        this.pan = props.pan ?? { x:0, y:0 },
        this.zoom = props.zoom ?? 1.0,
        this.selectedNode = props.selectedNode ?? null,

        this.nodes = new Set([...props.nodes]) ?? new Set()
        this.nodePositions = new Map(props.nodePositions) ?? new Map()
        this.nodeDeps = new Map(props.nodeDeps) ?? new Map()
        this.links = new Set([...props.links]) ?? new Set()
    };
};

export default Workflow;