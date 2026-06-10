import { z } from 'zod';

export const InputFieldSchema = z.object({
    name: z.string().nullable().optional(),
    type: z.string().nullable().optional(),
    inputNode: z.string().nullable().optional(),
    inputIdx: z.number().min(0).nullable().optional(),
    inputLink: z.string().nullable().optional(),
    value: z.unknown().nullable().optional(),
    socket: z.string().nullable(),
    useSocket: z.boolean().optional()
});
export type InputField = z.infer<typeof InputFieldSchema>;

export const OutputFieldSchema = z.object({
    name: z.string().nullable().optional(),
    type: z.string().nullable().optional(),
    connections: z.set(z.string()).optional(),
    value: z.unknown().nullable().optional(),
    evaluate: z.function().nullable().optional(),
    socket: z.string().nullable(),
    useSocket: z.boolean().optional()
})
export type OutputField = z.infer<typeof OutputFieldSchema>;

export const SocketSchema = z.object({
    id: z.string(),
    nodeId: z.string().nullable(),
    idx: z.number().nullable(),
    inputType: z.number().nullable(),
    socketType: z.string().nullable()
});
export type Socket = z.infer<typeof SocketSchema>;

export const NodeInputSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    operation: z.string().optional(),
    nodeType: z.string().optional(),
    position: z.object({ x:z.number(), y:z.number() }).optional(),
    deps: z.set(z.string()).optional(),
    tooltip: z.string().optional(),

    inputs: z.array(InputFieldSchema).optional(),
    outputs: z.array(OutputFieldSchema).optional(),
    sockets: z.set(z.string()).optional(),
    
    dirty: z.boolean().default(false).optional(),
});
export type NodeInput = z.infer<typeof NodeInputSchema>;

export class Node {
    readonly id:string;
    name:string;
    operation:string;
    nodeType:string;

    position:{ x:number, y:number };
    deps:Set<string>;

    tooltip:string;

    inputs:Array<InputField>;
    outputs:Array<OutputField>;
    sockets:Set<string>;
    
    dirty:boolean;

    constructor(nodeInput:NodeInput) {
        const props = NodeInputSchema.parse(nodeInput);

        this.id = props.id ?? crypto.randomUUID();
        this.name = props.name ?? 'Node';
        this.operation = props.operation ?? '';
        this.nodeType = props.nodeType ?? '';

        this.position = props.position ?? { x: 0, y: 0 };
        this.deps = props.deps ?? new Set();

        this.tooltip = props.tooltip ?? '';

        this.inputs = props.inputs ?? [];
        this.outputs = props.outputs ?? [];
        this.sockets = new Set(props.sockets) ?? new Set();

        this.dirty = props.dirty ?? false;
    };
};