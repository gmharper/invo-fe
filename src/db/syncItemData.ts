import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { itemDataCreated, itemDataUpdated, itemDataUpdatedDebounced, itemDataDeleted } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, itemData:Object) => {
    await dbPut("itemData", itemData)

    enqueueCommand(id, { type:'itemData', cmd: 'PATCH', payload:itemData, timestamp: Date.now() });
  }, delay)
};


export function persistItemData() {
  itemDataCreated.subscribe(async (id, itemData) => {
    await dbPut("itemData", itemData);

    enqueueCommand(id, { type: 'itemData', cmd: 'POST', payload:itemData, timestamp: Date.now() });
  });

  itemDataUpdated.subscribe(async (id, itemData) => {
    await dbPut("itemData", itemData);

    enqueueCommand(id, { type: 'itemData', cmd: 'PATCH', payload:itemData, timestamp: Date.now() });
  });

  itemDataUpdatedDebounced.subscribe(async (id, itemData, options) => {
    const saveItemDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveItemDebounced(id, itemData);
  });

  // Delete
  itemDataDeleted.subscribe(async (id) => {
    await dbDelete("itemData", id);

    enqueueCommand(id, { type: 'itemData', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};