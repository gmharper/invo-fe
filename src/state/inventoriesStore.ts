import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { Inventory, InventorySlot } from '@/classes';

import { ConvertedInventories } from '@/assets/testdata/userInventories';
import { inventoryCreated, inventoryDeleted, inventoryUpdated } from './signals';

const StoredInventorySchema = z.object({
    id: z.string(),
    name: z.string().nullable(),
    type: z.string()
});
export type StoredInventory = z.infer<typeof StoredInventorySchema>;

const InventoryPartialSchema = z.object({
    name: z.string().nullable(),
    type: z.string()
});
export type InventoryPartial = z.infer<typeof InventoryPartialSchema>;

const StoredSlotSchema = z.object({
    id: z.string(),
    idx: z.number(),
    item: z.string().nullable()
});
export type StoredSlot = z.infer<typeof StoredSlotSchema>;

type InventoriesState = {
    initialLoad: boolean,
    hydrated: boolean,

    inventories: Map<string, StoredInventory>,
    inventoriesPartial: Map<string, InventoryPartial>,
    inventoryIds: Set<string>,

    slots: Map<string, StoredSlot|null>, 

    addInventory: (id:string, inventory:Inventory|StoredInventory) => void,
    removeInventory: (id:string) => void,
    deleteInventory: (id:string) => void,
    setInventory: (id:string, inventory:Inventory|StoredInventory) => void,
    getInventory: (id:string) => StoredInventory|undefined,

    getInventorySnapshot: (id:string, keys:Array<string>) => any,
    getSlotsSnapshot: (id:string, keys:Array<string>) => Array<any>,

    addSlot: (slot:any) => void,
    getSlot: (id:string|null, idx:number|null) => StoredSlot|null|undefined,
    setSlot: (id:string, idx:number) => void,
    clearSlot: (id:string, idx:number) => void,
    deleteSlot: (id:string, idx:number) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState:any = {
    initialLoad: false,
    hydrated: false,
    
    inventories: new Map(),
    inventoriesPartial: new Map<string, InventoryPartial>(),
    inventoryIds: new Set<string>(),
    hotbar: null,

    slots: new Map(),
};

export const useInventoriesStore = create<InventoriesState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            
            addInventory: (id, inventory) => 
                set(s => {
                    if (!id || !inventory) return s;

                    const next = new Map(s.inventories);
                    const inventoriesPartial = new Map(s.inventoriesPartial);
                    const inventoryIds = new Set(s.inventoryIds);
                    const slots = new Map(s.slots);
                    
                    next.set(id, inventory);
                    inventoriesPartial.set(id, { name: inventory.name, type: inventory.type });
                    inventoryIds.add(id);
                    
                    inventory.slots.map((slot:any) => {
                        slots.set(slot.id, slot)
                    });

                    inventoryCreated.emit(id, inventory);
                    
                    return { inventories: next, inventoriesPartial, inventoryIds };
                }),
                
            removeInventory: (id) => {
                set(s => {
                    if (!id || !s.inventories.has(id)) return s;

                    const next = new Map(s.inventories);
                    const inventoriesPartial = new Map(s.inventoriesPartial);
                    const inventoryIds = new Set(s.inventoryIds);
                    
                    next.delete(id);
                    inventoriesPartial.delete(id);
                    inventoryIds.delete(id);
                    
                    // remove slots too
                    inventoryDeleted.emit(id, null);
                    
                    return { inventories: next, inventoriesPartial, inventoryIds };
                })
            },
                
            deleteInventory: (id) => {
                set(s => {
                    if (!id || !s.inventories.has(id)) return s;

                    const next = new Map(s.inventories);
                    const inventoriesPartial = new Map(s.inventoriesPartial);
                    const inventoryIds = new Set(s.inventoryIds);
                    
                    next.delete(id);
                    inventoriesPartial.delete(id);
                    inventoryIds.delete(id);

                    inventoryDeleted.emit(id, null);
                    
                    return { inventories: next, inventoriesPartial, inventoryIds };
                })
            },
                
            setInventory: (id, inventory) =>
                set(s => {
                    if (!id || !s.inventories.has(id) || !inventory) return s;

                    const next = new Map(s.inventories);

                    inventoryUpdated.emit(id, inventory);
                    
                    return { inventories: next };
                }),
                    
            getInventory: (id) => { 
                if (id) get().inventories?.get(id) 
            },
                    
            getInventorySnapshot: (id, keys) => {
                if (!get().inventories?.has(id)) return;

                const inventory:StoredInventory|undefined = get().inventories?.get(id)
                if (!inventory) return {};

                const inventorySnapshot:any = { id:id };

                keys.map((key:string) => {
                    if (inventory.hasOwnProperty(key)) inventorySnapshot[key] = inventory[key];
                });

                return inventorySnapshot;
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

            addSlot: (slot) => {

            },

            getSlot: (id, idx) => 
                {
                    if (!id || !idx || !get().inventories) return null;
                    const inventories = get().inventories;

                    if (!inventories?.has(id) || !inventories.get(id)?.slots) return null;
                    return inventories.get(id)?.slots[idx];
                },

            setSlot: (id) => {
                set(s => {
                    const next = new Map(s.slots);


                    return { slots: next };
                })
            },

            clearSlot: (id, idx) =>
                set(s => {
                    const next = new Map(s.inventories);
                    if (!next.has(id)) return s;
                    if (!next.get(id) || !next.get(id).hasOwnProperty('slots') || !next.get(id)?.slots) return s;

                    const nextSlots = [...next.get(id)?.slots];

                    const slotId = next.get(id)?.slots[idx].uid
                    const slots = new Map(s.slots);
                    if (!slotId) return;

                    slots.set(slotId, null);

                    return { inventories:next, slots:nextSlots };
                }),

            deleteSlot: (id, idx) =>
                set(s => {
                    try {
                        const next = new Map(s.inventories);
                        
                        if (!id || !next || !next.has(id)) return s;
                        
                        const inv = next.get(id);
                        if (!inv || !inv.hasOwnProperty('slots') || !Array.isArray(inv.slots)) return s;
                        
                        const nextSlots = [...inv.slots];
                        if (typeof idx !== 'number' || idx < 0 || idx >= nextSlots.length) return s;
                        
                        const slot = nextSlots[idx];
                        if (!slot || !slot.hasOwnProperty('uid') || !slot.uid) return s;
                        
                        const slots = new Map(s.slots);
                        const slotId = slot.uid;
                        const slotItem:string|null|undefined = slot.item;
                        
                        nextSlots.splice(idx, 1);
                        if (slots.has(slotId)) slots.delete(slotId);

                        next.get(id).slots = nextSlots;

                        console.log('newInventories:', next, 'newSlots:', slots, 'item:', slotItem);

                        return { inventories: next, slots: slots };
                    } catch (err) {
                        console.error('deleteSlot crashed', err);
                        return s;
                    };
                }),

            hydrateFromData: (data) => set({
                inventories: new Map(data.inventories),
                inventoriesPartial: new Map(data.inventoriesPartial),
                inventoryIds: new Set(data.inventoryIds)
            }),

            reset: () => {
                set(initialState);
            }
        }), 
    )
);