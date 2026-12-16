import { z } from 'zod';
import { StoredSlotSchema } from './inventorySlotSchema';
import { ObjectIdSchema } from '../z';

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
type HistoryEntry = z.infer<typeof HistoryEntrySchema>;

export const StoredInventorySchema = z.object({
    _id: ObjectIdSchema.optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),
    color: z.string().optional(),
    type: z.enum(validTypes).optional(),
    path: z.string().nullable().optional(),

    columns: z.number().min(3).max(16).default(6).optional(),
    slots: z.array(StoredSlotSchema).default(Array(16).fill({ item:null })),
    
    linkedFrom: z.string().nullable().optional(),
    clonedFrom: z.string().nullable().optional(),
    
    permissions: z.number().optional(),
    collaborators: z.set(z.string()).optional(),
    
    tags: z.array(z.string()).optional(),
    author: ObjectIdSchema.optional(),
    comments: z.array(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),

});
export type StoredInventory = z.infer<typeof StoredInventorySchema>;