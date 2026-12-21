import { z } from 'zod';
import { ObjectIdSchema } from '../z';
import { generateId } from '../generateId';

export const StoredWorkflowSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),
    isGroup: z.boolean().optional(),
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().optional(),
    selectedNode: z.string().nullable().optional(),

    nodes: z.set(z.string()).optional(),
    nodePositions: z.map(z.string(), z.object({ x:z.number().default(0), y:z.number().default(0) })).optional(),
    nodeDeps: z.map(z.string(), z.set(z.string())).optional(),
    links: z.set(z.string()).optional(),

    author: ObjectIdSchema.optional(),
    comments: z.set(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional()
});
export type StoredWorkflow = z.infer<typeof StoredWorkflowSchema>;

export const defaultWorkflow = {
    _id: generateId(),
    name: "New Workflow",
    description: null,
    icon: null,
    isGroup: false,
    pan: { x:0, y:0 },
    zoom: 1.0,
    selectedNode: null,

    nodes: new Set([]),
    nodePositions: new Map(),
    nodeDeps: new Map(),
    links: new Set([]),

    author: "guest",
    comments: new Set([]),
    history: generateId(),
    createdAt: new Date(),
    updatedAt: new Date()
}