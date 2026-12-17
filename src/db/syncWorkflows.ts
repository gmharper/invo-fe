import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { workflowCreated, workflowUpdated, workflowUpdatedDebounced, workflowDeleted } from '@/state/signals';

import { enqueueCommand } from "@/sync/commandQueue";
import type { StoredWorkflow } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, workflow:any) => {
    await dbPut("workflows", workflow)

    enqueueCommand(id, { type: 'workflows', cmd: 'PATCH', payload:workflow, timestamp: Date.now() });
  }, delay)
};


export function persistWorkflows() {
  workflowCreated.subscribe(async (id:string, workflow:StoredWorkflow) => {
    // @ts-ignore
    await dbPut("workflows", workflow);

    enqueueCommand(id, { type: 'workflows', cmd: 'POST', payload:workflow, timestamp: Date.now() });
  });

  workflowUpdated.subscribe(async (id:string, workflow:StoredWorkflow) => {
    // @ts-ignore
    await dbPut("workflows", workflow);

    enqueueCommand(id, { type: 'workflows', cmd: 'PATCH', payload:workflow, timestamp: Date.now() });
  });

  workflowUpdatedDebounced.subscribe(async (id:string, workflow:StoredWorkflow, options) => {
    const saveWorkflowDebounced = createDebouncedWriter(options?.delay ?? 100);

    await saveWorkflowDebounced(id, workflow);
  });

  // Delete
  workflowDeleted.subscribe(async (id:string) => {
    await dbDelete("workflows", id);

    enqueueCommand(id, { type: 'workflows', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};