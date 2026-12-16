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

export const StoredSocketSchema = z.object({
    _id: z.string(),
    nodeId: z.string().nullable(),
    idx: z.number().nullable(),
    inputType: z.number().nullable(),
    socketType: z.string().nullable()
});
export type StoredSocket = z.infer<typeof StoredSocketSchema>;

export const StoredNodeSchema = z.object({
    _id: z.string().optional(),
    name: z.string().optional(),
    operation: z.string().optional(),
    nodeType: z.string().optional(),
    color: z.string().optional(),

    position: z.object({ x:z.number(), y:z.number() }).optional(),
    deps: z.set(z.string()).optional(),
    tooltip: z.string().optional(),

    inputs: z.array(InputFieldSchema).optional(),
    outputs: z.array(OutputFieldSchema).optional(),
    sockets: z.set(z.string()).optional(),
    
    expanded: z.boolean().optional(),
    isGroup: z.boolean().optional(),
    groupId: z.string().nullable().optional(),
    dirty: z.boolean().default(false).optional(),
});
export type StoredNode = z.infer<typeof StoredNodeSchema>;