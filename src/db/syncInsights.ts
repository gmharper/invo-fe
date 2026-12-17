import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { insightCreated, insightUpdated, insightUpdatedDebounced, insightDeleted } from "@/state/signals";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";
import type { StoredInsight } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, insight:StoredInsight) => {
    await dbPut("insights", insight)

    enqueueCommand(id, { type: 'insights', cmd: 'PATCH', payload:insight, timestamp: Date.now() });
  }, delay)
};

export function persistInsights() {
  insightCreated.subscribe(async (id:string, insight:StoredInsight) => {
    await dbPut("insights", insight);

    enqueueCommand(id, { type: 'insights', cmd: 'POST', payload:insight, timestamp: Date.now() });
  });

  insightUpdated.subscribe(async (id:string, insight:StoredInsight) => {
    await dbPut("insights", insight);

    enqueueCommand(id, { type: 'insights', cmd: 'PATCH', payload:insight, timestamp: Date.now() });
  });

  insightUpdatedDebounced.subscribe(async (id:string, insight:StoredInsight, options) => {
    const saveInventoryDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveInventoryDebounced(id, insight);
  });

  // Delete
  insightDeleted.subscribe(async (id:string) => {
    await dbDelete("insights", id);

    enqueueCommand(id, { type: 'insights', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};