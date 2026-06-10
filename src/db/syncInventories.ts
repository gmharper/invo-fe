import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { inventoryCreated, inventoryUpdated, inventoryUpdatedDebounced, inventoryDeleted } from '@/state/signals';
import type { StoredInventory } from "@/assets/testdata/userInventories";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, inventory: StoredInventory) => {
    await dbPut("inventories", inventory)

    enqueueCommand(id, { type: 'inventories', cmd: 'set', timestamp: Date.now() });
  }, delay)
};


export function persistInventories() {
  inventoryCreated.subscribe(async (id, inventory) => {
    await dbPut("inventories", inventory);

    enqueueCommand(id, { type: 'inventories', cmd: 'set', timestamp: Date.now() });
  });

  inventoryUpdated.subscribe(async (id, inventory) => {
    await dbPut("inventories", inventory);

    enqueueCommand(id, { type: 'inventories', cmd: 'set', timestamp: Date.now() });
  });

  inventoryUpdatedDebounced.subscribe(async (id, inventory, options) => {
    const saveInventoryDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveInventoryDebounced(id, inventory);
  });

  // Delete
  inventoryDeleted.subscribe(async (id) => {
    await dbDelete("inventories", id);

    enqueueCommand(id, { type: 'inventories', cmd: 'delete', timestamp: Date.now() });
  });
};