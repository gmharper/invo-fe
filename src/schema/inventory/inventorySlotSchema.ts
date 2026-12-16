import { z } from 'zod';

export const StoredSlotSchema = z.object({
    item: z.string().nullable().optional()
});
export type StoredSlot = z.infer<typeof StoredSlotSchema>;