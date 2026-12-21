import { z } from 'zod';
import { ObjectIdSchema } from '../z';
import { generateId } from '../generateId';

export const ItemDataRecordSchema = z.object({ 'name':z.string().nullable(), 'type':z.string(), 'path':z.string().nullable() });
export type ItemDataRecord = z.infer<typeof ItemDataRecordSchema>;

export const StoredItemSchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),
    color: z.string().nullable().optional(),
    path: z.string().nullable().optional(),
    tags: z.set(z.string()).optional(),

    rating: z.number().optional(),
    
    // TICKET
    assignees: z.set(ObjectIdSchema).optional(),
    progress: z.number().optional(),
    permissions: z.number().optional(),
    priority: z.number().optional(),
    dateDue: z.coerce.date().nullable().optional(),
    
    // DATA
    data: z.map(ObjectIdSchema, ItemDataRecordSchema).optional(),
    selectedData: ObjectIdSchema.nullable().optional(),
    customProps: z.set(z.string()).optional(),

    author: ObjectIdSchema.optional(),
    comments: z.set(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional()
});
export type StoredItem = z.infer<typeof StoredItemSchema>;

export const defaultItem = {
    _id: generateId(),
    name: "New Item",
    description: "",
    icon: "",
    color: "transparent",
    path: "",
    tags: new Set([]),
    rating: 0,
    assignees: new Set([]),
    progress: 0,
    permissions: 0,
    priority: 0,
    dateDue: new Date(),
    data: new Map(),
    selectedData: null,
    customProps: new Set([]),
    author: "guest",
    comments: new Set([]),
    history: generateId(),
    createdAt: new Date(),
    updatedAt: new Date()
};


export const formatItem = (item:any) => {
    const formattedItem:StoredItem = { ...defaultItem };

    for (const key in item) {
        const typedKey = key as keyof StoredItem;
        
        if (key in formattedItem) {
            switch (key) {
                // transform Maps
                case "data":
                    formattedItem['data'] = new Map(item['data'])
                    break;
                case "tags":
                case "assignees":
                case "customProps":
                case "comments":
                    formattedItem[key] = new Set(item[key])
                    break;
                default:
                    formattedItem[typedKey] = item[typedKey]
            }
        }
    };

    return formattedItem;
};