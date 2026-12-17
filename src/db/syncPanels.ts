import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { panelCreated, panelUpdated, panelUpdatedDebounced, panelDeleted } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, panel:any) => {
    await dbPut("dashboard_panels", panel);

    enqueueCommand(id, { type: 'dashboard_panels', cmd: 'PATCH', payload:panel, timestamp: Date.now() });
  }, delay)
};


export function persistInventories() {
  panelCreated.subscribe(async (id, panel) => {
    await dbPut("dashboard_panels", panel);

    enqueueCommand(id, { type: 'dashboard_panels', cmd: 'POST', payload:panel, timestamp: Date.now() });
  });

  panelUpdated.subscribe(async (id, panel) => {
    await dbPut("dashboard_panels", panel);

    enqueueCommand(id, { type: 'dashboard_panels', cmd: 'PATCH', payload:panel, timestamp: Date.now() });
  });

  panelUpdatedDebounced.subscribe(async (id, panel, options) => {
    const savePanelDebounced = createDebouncedWriter(options?.delay ?? 100);

    savePanelDebounced(id, panel);
  });

  // Delete
  panelDeleted.subscribe(async (id) => {
    await dbDelete("dashboard_panels", id);

    enqueueCommand(id, { type: 'dashboard_panels', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};