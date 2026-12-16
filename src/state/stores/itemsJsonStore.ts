import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { stringToObject, objectToString } from '@/scripts/utility/parse';
import { itemDataCreated, itemDataDeleted, itemDataUpdated, itemDataUpdatedDebounced } from '../signals';

const ItemJsonPropsSchema = z.object({
    view: z.string().optional(),
    show_path: z.boolean().optional()
});
export type ItemJsonProps = z.infer<typeof ItemJsonPropsSchema>;
export const defaultItemJsonProps = {
    view: 'json',
    show_path: true
};

export const ItemJsonSchema = z.object({
    _id: z.string(),
    props: ItemJsonPropsSchema.optional(),
    value: z.object().nullable().optional()
});
export type ItemJson = z.infer<typeof ItemJsonSchema>;

type ItemsJsonState = {
    initialLoad: boolean,
    hydrated: boolean,

    itemsJson: Map<string, ItemJson>,
    itemsJsonIds: Set<string>,

    setProps: (id:string, value:any) => void,

    addItemJson: (id:string, data:any) => void,
    deleteItemJson: (id:string) => void,
    setItemJson: (id:string|null, data:any) => void,

    addEntry: (id:string, path:Array<string|number>, idx:string|number, entry:any) => void,
    updateEntryId: (id:string, path:Array<string|number>, newId:string) => void,
    updateEntryType: (id:string, path:Array<string|number>, type:string) => void,
    updateEntryValue: (id:string, path:Array<string|number>, value:any) => void,
    deleteEntry: (id:string, path:Array<string|number>) => void,
    deleteAllEntries: (id:string) => void,
    clearAllEntries: (id:string) => void,

    getItemData: (id:string|null) => any,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    
    itemsJson: new Map<string, ItemJson>(),
    itemsJsonIds: new Set<string>()
};

export const useItemsJsonStore = create<ItemsJsonState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            setProps: (id, value) =>
                set(s => {
                    if (!id || !s.itemsJson.has(id) || !value) return s;

                    const next = new Map(s.itemsJson);
                    const item = structuredClone(next.get(id));
                    if (!item) return s;

                    item.props = { ...item.props, ...value };
                    next.set(id, item);

                    return { itemsJson:next };
                }),

            addItemJson: (id, json) => 
                set(s => {
                    if (!id || !json) return s;

                    const next = new Map(s.itemsJson);
                    const ids = new Set(s.itemsJsonIds);

                    next.set(id, json);
                    ids.add(id);

                    itemDataCreated.emit(id, json);

                    return { itemsJson:next, itemsJsonIds:ids };
                }),

            deleteItemJson: (id) =>
                set(s => {
                    if (!id || !s.itemsJson.has(id)) return s;

                    const next = new Map(s.itemsJson);
                    const ids = new Set(s.itemsJsonIds);

                    next.delete(id);
                    ids.delete(id);

                    itemDataDeleted.emit(id, null);

                    return { itemsJson:next, itemsJsonIds:ids };
                }),
                
            setItemJson: (id, json) =>
                set(s => {
                    if (!id || !json || !s.itemsJson.has(id)) return s;

                    const next = new Map(s.itemsJson);

                    const Json = next.get(id);
                    if (!Json) return s;

                    next.set(id, { ...Json, ...json });

                    itemDataUpdated.emit(id, Json);

                    return { itemsJson:next };
                }),

            addEntry: (id, path, idx, entry) =>
                set(s => {
                    const next = new Map(s.itemsJson);
                    const Json = structuredClone(next.get(id));
                    if (!Json) return s;

                    let curr:any = { ...Json.value };
                    if (path.length > 1) for (let i = 0; i < path.length - 1; i++) {
                        if (!path[i]) return s;
                        const key:string|number = path[i];

                        curr = curr[key];
                    };

                    //const lastKey = path[path.length -1];
                    if (!(typeof(curr)==='object')) return s;

                    if (Array.isArray(curr) && typeof(idx)==='number') {
                        curr[idx] = entry;
                    } else {

                    };

                    itemDataUpdated.emit(id, curr);

                    return { itemsJson:next };
                }),

            updateEntryId: (id, path, newId) =>
                set(s => {
                    if (!id|| !s.itemsJson.has(id) || !newId ) return s;

                    const next = new Map(s.itemsJson);
                    const Json = structuredClone(next.get(id));
                    if (!Json) return s;

                    let curr:any = { ...Json.value };
                    if (path.length > 1) for (let i = 0; i < path.length - 1; i++) {
                        if (!path[i]) return s;
                        const key:string|number = path[i];

                        curr = curr[key];
                    };

                    const lastKey = path[path.length -1];
                    if (Array.isArray(curr[lastKey]) || !(typeof(curr[lastKey])==='object')) return s;
                    // need to delete and replace

                    next.set(id, curr);
                    itemDataUpdatedDebounced.emit(id, curr);

                    return { itemsJson:next };
                }),

            updateEntryType: (id, path, type) =>
                set(s => {
                    if (!id || !s.itemsJson.has(id) || !type) return s;

                    const next = new Map(s.itemsJson);
                    const Json = structuredClone(next.get(id));
                    if (!Json) return s;

                    let curr:any = { ...Json.value };
                    if (path.length > 1) for (let i = 0; i < path.length - 1; i++) {
                        if (!path[i]) return s;
                        const key:string|number = path[i];

                        curr = curr[key];
                    };

                    if (!curr) return s;
                    const lastKey = path[path.length -1];

                    switch (type) {
                        case 'string':
                            // SAME TYPE
                            if (typeof(curr[lastKey])==='string') break;
                            // NULL|UNDEFINED
                            if (curr[lastKey]===null || curr[lastKey]===undefined) {
                                curr[lastKey] = "";
                                break;
                            };
                            // ARRAY
                            if (Array.isArray(curr[lastKey])) {
                                curr[lastKey] = curr[lastKey].flat().join(",");
                                break;
                            }
                            // OBJECT
                            if (typeof(curr[lastKey])==='object') {
                                curr[lastKey] = objectToString(curr[lastKey]);
                                break;
                            }

                            else if (curr[lastKey]) curr[lastKey] = String(curr[lastKey]);
                            else curr[lastKey] = ""
                            break;
                        case 'number':
                            // SAME TYPE
                            if (typeof(curr[lastKey])==='number') break;
                            // NaN
                            if (isNaN(Number(curr[lastKey]))) {
                                curr[lastKey] = 0;
                                break;
                            }

                            else curr[lastKey] = Number(curr[lastKey]);
                            break;
                        case 'boolean':
                            // SAME TYPE
                            if (typeof(curr[lastKey])==='boolean') break;
                            if (curr[lastKey]==='FALSE' || curr[lastKey]==='False' || curr[lastKey]==='false' || curr[lastKey]==='0') {
                                curr[lastKey] = false;
                                break;
                            };
                            // ARRAY
                            if (Array.isArray(curr[lastKey])) {
                                if (curr[lastKey][0]==='FALSE' || curr[lastKey][0]==='False' || curr[lastKey][0]==='false' || curr[lastKey][0]==='0') curr[lastKey] = false;
                                curr[lastKey] = Boolean(curr[lastKey][0]);
                                break;
                            }

                            else curr[lastKey] = Boolean(curr[lastKey]);
                            break;
                        case 'object':
                            // SAME TYPE
                            if (typeof(curr[lastKey])==='object' && !Array.isArray(curr[lastKey])) break;
                            // NULL | UNDEFINED
                            if (curr[lastKey]===null || curr[lastKey]===undefined) {
                                curr[lastKey] = {};
                                break;
                            }
                            // STRING
                            if (typeof(curr[lastKey])==='string') {
                                curr[lastKey] = stringToObject(curr[lastKey]);
                                break;
                            }
                            // ARRAY
                            if (Array.isArray(curr[lastKey])) {
                                const obj:Record<string, any> = {};
                                curr[lastKey].forEach((value:string, idx:number) => {
                                    obj[idx] = value;
                                });

                                curr[lastKey] = obj;
                                break;
                            }

                            else curr[lastKey] = {};
                            break;
                        case 'array':
                            // SAME TYPE
                            if (Array.isArray(curr[lastKey])) break;
                            // NULL | UNDEFINED
                            if (curr[lastKey]===null || curr[lastKey]===undefined) {
                                curr[lastKey] = [];
                                break;
                            };
                            if (typeof(curr[lastKey])==='string') curr[lastKey] = curr[lastKey] ? curr[lastKey].split(",") : [];
                            else curr[lastKey] = [];
                            break;
                    };

                    next.set(id, curr);
                    itemDataUpdatedDebounced.emit(id, curr);

                    return { itemsJson:next };
                }),

            updateEntryValue: (id, path, value) =>
                set(s => {
                    if (!id || !s.itemsJson.has(id) || !path) return s;

                    const next = new Map(s.itemsJson);
                    const Json:any = structuredClone(next.get(id));
                    if (!Json) return s;
                    
                    let curr:any = { ...Json };
                    if (path.length > 1) for (let i = 0; i < path.length - 1; i++) {
                        if (!path[i]) return s;
                        const key:string|number = path[i];
                        
                        curr = curr[key];
                    };

                    if (!curr) return s;
                    const lastKey:string|number = path[path.length -1];
                    curr[lastKey] = value;

                    next.set(id, curr);
                    itemDataUpdatedDebounced.emit(id, curr);

                    return { itemsJson:next };
                }),

            deleteEntry: (id, path) => 
                set(s => {
                    if (!id || !s.itemsJson.has(id) || !path) return s;

                    const next = new Map(s.itemsJson);
                    const Json:any = structuredClone(next.get(id));
                    if (!Json) return s;

                    let curr:any = { ...Json };
                    if (path.length > 1) for (let i = 0; i < path.length - 1; i++) {
                        if (!path[i]) return s;
                        const key:string|number = path[i];

                        curr = curr[key];
                    };

                    if (!curr) return s;
                    const lastKey:string|number = path[path.length -1];

                    if (Array.isArray(curr) && (typeof(lastKey)==='number')) curr.splice(lastKey, 1);
                    else if ((typeof(curr)==='object') && (typeof(lastKey)==='string')) delete curr[lastKey];

                    next.set(id, curr);
                    itemDataUpdated.emit(id, curr);

                    return { itemsJson:next };
                }),

            deleteAllEntries: (id) =>
                set(s => {
                    if (!id || !s.itemsJson.has(id)) return s;

                    const next = new Map(s.itemsJson);
                    const Json = { _id:id, props: defaultItemJsonProps, value:{} };

                    next.set(id, Json);

                    itemDataUpdated.emit(id, Json)

                    return { itemsJson:next };
                }),

            clearAllEntries: (id) => 
                set(s => {
                    const next = new Map(s.itemsJson);
                    const Json:any = structuredClone(next.get(id));
                    if (!Json) return s;

                    const recursiveClear = (input:any) => {
                        if (typeof(input)!=='object') return;

                        if (Array.isArray(input)) input.forEach((_value:any, idx:number) => {
                            if (typeof(input[idx])==='object') recursiveClear(input[idx]);
                            else input[idx] = null;
                        })
                        else Object.entries(input).forEach(([key, value]:[key:string, value:any]) => {
                            if (typeof(value)==='object') recursiveClear(input[key]);
                            else input[key] = null;
                        })
                    };

                    recursiveClear(Json.value);

                    next.set(id, Json);

                    itemDataUpdated.emit(id, Json);

                    return { itemsJson:next };
                }),

            getItemData: (id) => get().itemsJson?.get(id ?? ''),

            hydrateFromData: (data) => set({
                itemsJson: new Map(data.itemData),
                itemsJsonIds: new Set(data.itemDataIds),

                hydrated: true
            }),

            reset: () => {
                set(initialState);
            }
        }), 
    )
);