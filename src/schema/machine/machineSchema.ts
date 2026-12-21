import z from "zod";
import { ObjectIdSchema } from "../z";
import { generateId } from "../generateId";

export const StoredMachineSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),

    author: ObjectIdSchema.optional(),
    comments: z.set(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    updatedAt: z.coerce.date().optional(),
    createdAt: z.coerce.date().optional()
});
export type StoredMachine = z.infer<typeof StoredMachineSchema>;

export const defaultMachine = {
    _id: generateId(),
    name: "New Machine",
    description: null,
    icon: null,

    author: "guest",
    comments: new Set([]),
    history: generateId(),
    updatedAt: new Date(),
    createdAt: new Date()
};