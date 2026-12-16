import z from "zod";
import { ObjectIdSchema } from "../z";

export const StoredMachineSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),

    author: ObjectIdSchema.optional(),
    comments: z.array(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    updatedAt: z.coerce.date().optional(),
    createdAt: z.coerce.date().optional()
});
export type StoredMachine = z.infer<typeof StoredMachineSchema>;