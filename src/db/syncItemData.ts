import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { itemDataCreated, itemDataUpdated, itemDataUpdatedDebounced, itemDataDeleted } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";
import type { ItemJson } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, itemData:ItemJson) => {
    await dbPut("itemData", itemData)

    enqueueCommand(id, { type:'itemData', cmd: 'PATCH', payload:itemData, timestamp: Date.now() });
  }, delay)
};


export function persistItemData() {
  itemDataCreated.subscribe(async (id:string, itemData:ItemJson) => {
    await dbPut("itemData", itemData);

    enqueueCommand(id, { type: 'itemData', cmd: 'POST', payload:itemData, timestamp: Date.now() });
  });

  itemDataUpdated.subscribe(async (id:string, itemData:ItemJson) => {
    await dbPut("itemData", itemData);

    enqueueCommand(id, { type: 'itemData', cmd: 'PATCH', payload:itemData, timestamp: Date.now() });
  });

  itemDataUpdatedDebounced.subscribe(async (id:string, itemData:ItemJson, options) => {
    const saveItemDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveItemDebounced(id, itemData);
  });

  // Delete
  itemDataDeleted.subscribe(async (id:string) => {
    await dbDelete("itemData", id);

    enqueueCommand(id, { type: 'itemData', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};