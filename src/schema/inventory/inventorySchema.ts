import { z } from 'zod';
import { StoredSlotSchema } from './inventorySlotSchema';
import { ObjectIdSchema } from '../z';
import { generateId } from '../generateId';

export const validTypes:Array<string> = [
    'any', 'text', 'imageset', 'calendar',
    'watchlist', 'playlist', 'book', 'cookbook',
    'api', 'sql_database', 'sql_table', 'json', 'codebase',
    'text_train', 'image_train',
];

const HistoryEntrySchema = z.object({
    body: z.string(),
    date: z.number(),
    modifier: z.string()
});
export type HistoryEntry = z.infer<typeof HistoryEntrySchema>;

export const StoredInventorySchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),
    color: z.string().optional(),

    columns: z.number().min(3).max(16).default(6).optional(),
    slots: z.array(StoredSlotSchema).default(Array.from({ length: 16 }, () => ({ item:null }))),
    
    linkedFrom: z.string().nullable().optional(),
    clonedFrom: z.string().nullable().optional(),
    
    permissions: z.number().optional(),
    collaborators: z.set(z.string()).optional(),
    
    tags: z.set(z.string()).optional(),
    author: ObjectIdSchema.optional(),
    comments: z.set(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),

});
export type StoredInventory = z.infer<typeof StoredInventorySchema>;

export const defaultInventory = {
    _id: generateId(),
    name: "New Inventory",
    description: "",
    icon: null,
    color: "transparent",
    columns: 6,
    slots: Array.from({ length: 24 }, () => ({ item:null })),
    linkedFrom: null,
    clonedFrom: null,
    permissions: 0,
    collaborators: new Set([]),
    tags: new Set([]),
    author: "guest",
    comments: new Set([]),
    history: generateId(),
    createdAt: new Date(),
    updatedAt: new Date()
};


export const formatInventory = (inventory:any) => {
    const formattedInventory:StoredInventory = { ...defaultInventory };

    for (const key in inventory) {
        const typedKey = key as keyof StoredInventory;

        if (typedKey in formattedInventory) {
            switch (typedKey) {
                case "collaborators":
                case "tags":
                case "comments":
                    formattedInventory[typedKey] = new Set(inventory[typedKey]);
                    break;
                default:
                    // @ts-ignore
                    formattedInventory[typedKey] = inventory[typedKey];
            }
        }
    }

    return formattedInventory;
};