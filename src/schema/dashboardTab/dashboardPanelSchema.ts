import z from "zod";
import { ObjectIdSchema } from "../z";

export const StoredDashboardPanelSchema = {
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    type: z.string().optional(),
    position: z.object({ x:z.number(), y:z.number() }).optional(),
    width: z.number().optional(),
    height: z.number().optional(),

    author: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
};
export type StoredDashboardPanel = z.infer<typeof StoredDashboardPanelSchema>;