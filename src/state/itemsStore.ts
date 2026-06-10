import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import type { Item } from '@/classes';
import { ConvertedItems } from '@/assets/testdata/userItems';
import { itemCreated, itemDeleted, itemUpdated } from './signals';

const StoredItemSchema = z.object({
    id: z.string(),
    name: z.string().nullable(),
    type: z.string(),
    description: z.string().optional(),
    body: z.string().optional()
});
export type StoredItem = z.infer<typeof StoredItemSchema>;

const ItemPartialSchema = z.object({
    name: z.string().nullable().optional(),
    type: z.string().optional(),
    description: z.string().optional()
});
export type ItemPartial = z.infer<typeof ItemPartialSchema>;

type ItemsState = {
    initialLoad: boolean,
    hydrated: boolean,

    items: Map<string, StoredItem>,
    itemsPartial: Map<string, ItemPartial>,
    itemIds: Set<string>,

    addItem: (id:string, item:Item|StoredItem) => void,
    deleteItem: (id:string) => void,
    setItem: (id:string, item:Item|StoredItem) => void,

    getItem: (id:string|null) => StoredItem|undefined,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    hydrated: false,
    
    items: new Map<string, StoredItem>(),
    itemsPartial: new Map<string, ItemPartial>(),
    itemIds: new Set<string>()
};

export const useItemsStore = create<ItemsState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,

            addItem: (id, item) => 
                set(s => {
                    if (!id || !item) return s;

                    const next = new Map(s.items);
                    const itemsPartial = new Map(s.itemsPartial);
                    const itemIds = new Set(s.itemIds);

                    next.set(id, item);
                    itemsPartial.set(id, { name: item.name, type: item.type });
                    itemIds.add(id);

                    itemCreated.emit(id, item);

                    return { items: next, itemsPartial, itemIds };
                }),

            deleteItem: (id) =>
                set(s => {
                    if (!id || !s.items.has(id)) return s;

                    const next = new Map(s.items);
                    const itemsPartial = new Map(s.itemsPartial);
                    const itemIds = new Set(s.itemIds);

                    itemDeleted.emit(id, null);

                    return { items: next, itemsPartial, itemIds };
                }),
                
            setItem: (id, item) =>
                set(s => {
                    if (!id || !item || !s.items.has(id)) return s;

                    const next = new Map(s.items);
                    const itemsPartial = new Map(s.itemsPartial);
                    const itemIds = new Set(s.itemIds);

                    next.set(id, item);
                    itemsPartial.set(id, { name: item.name, type: item.type });

                    itemUpdated.emit(id, item);

                    return { items: next, itemsPartial, itemIds };
                }),

            getItem: (id) => get().items?.get(id ?? ''),

            hydrateFromData: (data) => set({
                items: new Map(data.items),
                itemsPartial: new Map(data.itemsPartial),
                itemIds: new Set(data.itemIds)
            }),

            reset: () => {
            }
        }), 
    )
);