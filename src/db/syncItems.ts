import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { itemCreated, itemUpdated, itemUpdatedDebounced, itemDeleted } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, item:any) => {
    await dbPut("items", item)

    enqueueCommand(id, { type: 'items', cmd: 'PATCH', payload:item, timestamp: Date.now() });
  }, delay)
};


export function persistItems() {
  itemCreated.subscribe(async (id, item) => {
    await dbPut("items", item);

    enqueueCommand(id, { type: 'items', cmd: 'POST', payload:item, timestamp: Date.now() });
  });

  itemUpdated.subscribe(async (id, item) => {
    await dbPut("items", item);

    enqueueCommand(id, { type: 'items', cmd: 'PATCH', payload:item, timestamp: Date.now() });
  });

  itemUpdatedDebounced.subscribe(async (id, item, options) => {
    const saveItemDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveItemDebounced(id, item);
  });

  // Delete
  itemDeleted.subscribe(async (id) => {
    await dbDelete("items", id);

    enqueueCommand(id, { type: 'items', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};