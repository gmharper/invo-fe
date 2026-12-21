import z from "zod";
import { ObjectIdSchema } from "../z";
import { generateId } from "../generateId";

export const StoredDashboardTabSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    panels: z.set(z.string()).optional(),
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().optional(),

    author: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
});
export type StoredDashboardTab = z.infer<typeof StoredDashboardTabSchema>;

export const defaultDashboardTab = {
    _id: generateId(),
    name: "New Dashboard Tab",
    panels: new Set([]),
    pan: { x:0, y:0 },
    zoom: 1.0,
    author: "guest",
    createdAt: new Date(),
    updatedAt: new Date()
};