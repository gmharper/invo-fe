import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

import { inventoryCreated, inventoryDeleted, inventoryUpdated, inventoryUpdatedDebounced } from '../signals';

import { defaultInventory, StoredInventorySchema, type StoredInventory } from '@/schema/inventory/inventorySchema';
import { type StoredSlot } from '@/schema/inventory/inventorySlotSchema';
import { generateId } from '@/schema/generateId';
export { type StoredInventory };

type InventoriesState = {
    initialLoad: boolean,
    hydrated: boolean,

    inventories: Map<string, StoredInventory>,
    inventoryIds: Set<string>,

    slots: Map<string, StoredSlot|null>, 

    createEmptyInventory: (inventory?:any) => void,
    addInventory: (id:string, inventory:StoredInventory|null) => void,
    clearInventory: (id:string) => void,
    deleteInventory: (id:string) => void,
    setInventory: (id:string|null, inventory:any) => void,
    getInventory: (id:string) => StoredInventory|undefined,

    getInventorySnapshot: (id:string, keys:Array<string>) => any,
    getSizeSnapshot: (id:string) => [number, number]|null,
    getSlotsSnapshot: (id:string, keys:Array<string>) => Array<any>,

    addSlots: (id:string, slots:Array<any>|Array<string>, idx?:number) => void,
    getSlot: (id:string, idx:number|null) => StoredSlot|null|undefined,
    setSlot: (id:string, idx:number, slot:any) => void,
    clearSlot: (id:string, idx:number) => void,
    deleteSlot: (id:string, idx:number) => void,

    getFilteredInventories: (search:string) => Array<[string, any]>,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState:any = {
    initialLoad: false,
    
    inventories: new Map(),
    inventoryIds: new Set<string>([]),
    hotbar: null,

    slots: new Map(),
};

export const useInventoriesStore = create<InventoriesState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            createEmptyInventory: (inventory) =>
                set(s => {
                    if (!inventory.hasOwnProperty("_id") || !inventory._id) return s;
                    if (!inventory.hasOwnProperty("author") || !inventory.author) return s;

                    const next = new Map(s.inventories);
                    const inventoryIds = new Set(s.inventoryIds);

                    const newInventory = { ...defaultInventory, ...inventory };
                    
                    const _id = newInventory._id
                    next.set(_id, newInventory);
                    inventoryIds.add(_id);

                    inventoryCreated.emit(_id, newInventory);

                    return { inventories:next, inventoryIds };
                }),
            
            addInventory: (id, inventory) => 
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.inventories);
                    const inventoryIds = new Set(s.inventoryIds);
                    const slots = new Map(s.slots);

                    const inventoryParsed = StoredInventorySchema.parse(inventory);

                    var newInventory = inventoryParsed;
                    if (!newInventory) return s;

                    next.set(id, newInventory);
                    inventoryIds.add(id);

                    if (newInventory.slots) newInventory.slots.map((slot:any) => {
                        slots.set(slot.id, slot);
                    });

                    inventoryCreated.emit(id, newInventory);
                    
                    return { inventories:next, inventoryIds };
                }),

            clearInventory: (id) => {
                set(s => {
                    if (!id || !s.inventories.has(id)) return s;

                    const next = new Map(s.inventories);
                    
                    const Inventory = { ...next.get(id) };
                    if (!Inventory || !Inventory.slots) return s;

                    Inventory.slots = structuredClone(Inventory.slots);
                    Inventory.slots.map(() => { return { item:null } })
                    //const length = Inventory.slots?.length ?? 0;

                    if (Inventory.slots===undefined) return s;
                    // @ts-ignore
                    next.set(id, Inventory);

                    // @ts-ignore
                    inventoryUpdated.emit(id, Inventory);

                    return { inventories:next };
                })
            },

            deleteInventory: (id) => {
                set(s => {
                    if (!id || !s.inventories.has(id)) return s;

                    const next = new Map(s.inventories);
                    const inventoryIds = new Set(s.inventoryIds);
                    
                    next.delete(id);
                    inventoryIds.delete(id);

                    inventoryDeleted.emit(id, null);
                    
                    return { inventories: next, inventoryIds };
                })
            },
                
            setInventory: (id, inventory) =>
                set(s => {
                    if (!id || !s.inventories.has(id) || !inventory) return s;

                    const next = new Map(s.inventories);

                    if (!next) return s;
                    const inv = structuredClone(next.get(id));
                    if (!inv) return s;
                    inv.slots = [ ...inv.slots ];

                    const newInventory = { ...inv, ...inventory };

                    next.set(id, newInventory);

                    inventoryUpdatedDebounced.emit(id, newInventory);
                    
                    return { inventories: next };
                }),
                    
            getInventory: (id) => { 
                if (id) get().inventories?.get(id) 
            },
                    
            getInventorySnapshot: (id, keys) => {
                if (!id || !get().inventories?.has(id)) return;

                const inventory:StoredInventory|undefined = get().inventories?.get(id)
                if (!inventory) return {};

                const inventorySnapshot:any = { id:id };

                keys.map((key:string) => {
                    // @ts-ignore
                    if (inventory.hasOwnProperty(key)) inventorySnapshot[key] = inventory[key];
                });

                return inventorySnapshot;
            },

            getSizeSnapshot: (id) => {
                if (!id || !get().inventories?.has(id)) return null;

                const Inventory = get().inventories?.get(id);
                if (!Inventory || !Inventory.slots) return null;

                const filled = Inventory.slots.reduce(
                    (count, slot) => count + ((slot.item===null || slot.item==="")? 0 : 1), 0
                );

                return [filled, Inventory.slots.length];
            },

            getSlotsSnapshot: (id, keys) => {
                const inventory = get().inventories?.get(id);
                if (!inventory || !inventory.hasOwnProperty('slots') || !inventory.slots) return [];

                const toReturn:Array<any> = []

                inventory.slots.map((slot:any, idx:number) => {
                    const slotSnapshot:any = { id:slot.id, idx:idx, filled:false }

                    if (slot.hasOwnProperty('item') && slot.item) slotSnapshot.filled = true
                    keys.map((key:string) => {
                        if (slot.hasOwnProperty(key)) slotSnapshot[key] = slot[key];
                    });

                    toReturn.push(slotSnapshot);
                });

                return toReturn;
            },

            addSlots: (id, slots, idx) => 
                set(s => {
                    if (!id || !slots) return s;

                    const next = new Map(s.inventories);
                    const Inventory = { ...next.get(id) };
                    if (!Inventory || !Inventory.slots) return s;

                    Inventory.slots = [ ...Inventory.slots ];

                    if (idx===undefined || idx===null) {
                        Inventory.slots.push(...slots);
                    } else if (!isNaN(idx)) {
                        Inventory.slots.splice(idx, 0, ...slots);
                    };

                    // @ts-ignore
                    next.set(id, Inventory);
                    // @ts-ignore
                    inventoryUpdated.emit(id, Inventory);

                    return { inventories:next };
                }),

            getSlot: (id, idx) => 
                {
                    if (!id || !idx || !get().inventories) return null;
                    const inventories = get().inventories;

                    if (!inventories?.has(id) || !inventories.get(id)?.slots) return null;

                    return inventories.get(id)?.slots[idx];
                },

            setSlot: (id, idx, slot) => {
                set(s => {
                    if (!id || !s.inventories.has(id) || isNaN(idx)) return s;

                    const next = new Map(s.inventories);
                    const Inventory = { ...next.get(id) };
                    if (!Inventory || !Inventory.slots) return s;

                    if (idx < 0 || idx >= Inventory.slots.length) return s;
                    const Slot = { ...Inventory.slots[idx] };
                    if (!Slot) return s;

                    Inventory.slots[idx] = { ...Slot, ...slot };

                    // @ts-ignore
                    next.set(id, Inventory);
                    // @ts-ignore
                    inventoryUpdated.emit(id, Inventory);

                    return { inventories:next };
                })
            },

            clearSlot: (id, idx) =>
                set(s => {
                    if (!id || !s.inventories.has(id) || isNaN(idx)) return s;

                    const next = new Map(s.inventories);
                    const Inventory = { ...next.get(id) };
                    if (!Inventory || !Inventory.slots) return s;

                    Inventory.slots = [ ...Inventory.slots ];
                    Inventory.slots[idx].item = null;

                    // @ts-ignore
                    next.set(id, Inventory);
                    // @ts-ignore
                    inventoryUpdated.emit(id, Inventory);

                    return { inventories:next };
                }),

            deleteSlot: (id, idx) =>
                set(s => {
                    if (!id || !s.inventories.has(id) || isNaN(idx)) return s;

                    const next = new Map(s.inventories);
                    const Inventory = { ...next.get(id) };
                    if (!Inventory || !Inventory.slots) return s;

                    Inventory.slots = [ ...Inventory.slots ];
                    Inventory.slots.splice(idx, 1);

                    // @ts-ignore
                    next.set(id, Inventory);
                    // @ts-ignore
                    inventoryUpdated.emit(id, Inventory);

                    return { inventories:next };
                }),

            getFilteredInventories: (search) => {
                const inventories = [...get().inventories];

                return inventories.filter(([_key, value]) => {
                    return value.name?.includes(search);
                })
            },

            hydrateFromData: (data) => set({
                inventories: new Map(data.inventories),
                inventoryIds: new Set(data.inventoryIds),

                hydrated: true
            }),

            reset: () => {
                set(initialState);
            }
        }), 
    )
);