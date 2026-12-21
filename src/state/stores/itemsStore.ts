import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { defaultItem, StoredItemSchema, type StoredItem } from '@/schema/item/itemSchema';
export { StoredItemSchema, type StoredItem };
import { itemCreated, itemDeleted, itemUpdated, itemUpdatedDebounced } from '../signals';
import { generateId } from '@/schema/generateId';

const CustomPropSchema = z.object({
    'name': z.string().optional(),
    'type': z.string().optional()
});
export type CustomProp = z.infer<typeof CustomPropSchema>;

type ItemsState = {
    initialLoad: boolean,
    hydrated: boolean,

    items: Map<string, StoredItem>,
    itemIds: Set<string>,

    createEmptyItem: (item?:any) => void,
    addItem: (id:string, item:StoredItem|null) => void,
    deleteItem: (id:string) => void,
    setItem: (id:string|null, item:any) => void,
    setItemProp: (id:string|null, key:keyof StoredItem, value:any) => void,

    setItemData: (id:string|null, dataId:string, data:{ name:string, type:string, path:string|null }) => void,

    getItem: (id:string|null) => StoredItem|undefined,
    // to_do: replace below line with Map instead of Array
    getFilteredItems: (search:string) => Array<[string, any]>,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    
    items: new Map<string, StoredItem>(),
    itemIds: new Set<string>()
};

export const useItemsStore = create<ItemsState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            createEmptyItem: (item) =>
                set(s => {
                    if (!item.hasOwnProperty("_id") || !item._id) return s;
                    if (!item.hasOwnProperty("author") || !item.author) return s;

                    const next = new Map(s.items);
                    const itemIds = new Set(s.itemIds);

                    const newItem = { ...defaultItem, ...item };

                    const _id = newItem._id
                    next.set(_id, newItem);
                    itemIds.add(_id);

                    itemCreated.emit(_id, newItem);

                    return { items:next, itemIds };
                }),

            addItem: (id, item) => 
                set(s => {
                    if (!id || !item) return s;

                    const next = new Map(s.items);
                    const itemIds = new Set(s.itemIds);

                    var newItem = StoredItemSchema.parse(item);

                    if (!item) return s;

                    next.set(id, newItem);
                    itemIds.add(id);

                    itemCreated.emit(id, item);

                    return { items: next, itemIds };
                }),

            deleteItem: (id) =>
                set(s => {
                    if (!id || !s.items.has(id)) return s;

                    const next = new Map(s.items);
                    const itemIds = new Set(s.itemIds);

                    next.delete(id);
                    itemIds.delete(id);

                    itemDeleted.emit(id, null);

                    return { items: next, itemIds };
                }),
                
            setItem: (id, item) =>
                set(s => {
                    if (!id || !item || !s.items.has(id)) return s;

                    const next = new Map(s.items);

                    const Item = next.get(id);
                    if (!Item) return s;

                    next.set(id, { ...Item, ...item });

                    //itemUpdated.emit(id, item);

                    return { items:next };
                }),

            setItemProp: (id, key, value) =>
                set(s => {
                    if (!id || !key || !s.items.has(id)) return s;

                    const next = new Map(s.items);

                    const item = { ...next.get(id) };
                    if (!item || !item.hasOwnProperty(key)) return s;

                    item[key] = value;
                    next.set(id, item);

                    itemUpdatedDebounced.emit(id, item);

                    return { items: next };
                }),

            setItemData: (id, dataId, data) =>
                set(s => {
                    if (!id || !data) return s;

                    const next = new Map(s.items);
                    const item = { ...next.get(id) };
                    if (!item || !item.data) return s;

                    item.data = new Map(item.data);
                    item.data.set(dataId, data);

                    itemUpdated.emit(id, item);

                    return { items:next };
                }),

            getItem: (id) => get().items?.get(id ?? ''),

            getFilteredItems: (search) => {
                const items = [...get().items];

                return items.filter(([_key, value]) => {
                    return value.name?.includes(search);
                })
            },

            hydrateFromData: (data) => set({
                items: new Map(data.items),
                itemIds: new Set(data.itemIds),

                hydrated: true
            }),

            reset: () => {
                set(initialState);
            }
        }), 
    )
);