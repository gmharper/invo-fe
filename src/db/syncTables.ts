import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { tableCreated, tableUpdated, tableUpdatedDebounced, tableDeleted } from '@/state/signals';
import { type StoredTable } from "@/state";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, table:StoredTable) => {
    await dbPut("tables", table)

    enqueueCommand(id, { type:'tables', cmd: 'PATCH', payload:table, timestamp: Date.now() });
  }, delay)
};


export function persistTables() {
  tableCreated.subscribe(async (id, table) => {
    await dbPut("tables", table);

    enqueueCommand(id, { type: 'tables', cmd: 'POST', payload:table, timestamp: Date.now() });
  });

  tableUpdated.subscribe(async (id, table) => {
    await dbPut("tables", table);

    enqueueCommand(id, { type: 'tables', cmd: 'PATCH', payload:table, timestamp: Date.now() });
  });

  tableUpdatedDebounced.subscribe(async (id, table, options) => {
    const saveItemDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveItemDebounced(id, table);
  });

  // Delete
  tableDeleted.subscribe(async (id) => {
    await dbDelete("tables", id);

    enqueueCommand(id, { type: 'tables', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};