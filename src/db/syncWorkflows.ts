import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { workflowCreated, workflowUpdated, workflowUpdatedDebounced, workflowDeleted } from '@/state/signals';
import type { StoredWorkflow } from "@/assets/testdata/userWorkflows";

import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, workflow: StoredWorkflow) => {
    await dbPut("workflows", workflow)

    enqueueCommand(id, { type: 'workflows', cmd: 'set', timestamp: Date.now() });
  }, delay)
};


export function persistWorkflows() {
  workflowCreated.subscribe(async (id, workflow) => {
    await dbPut("workflows", workflow);

    enqueueCommand(id, { type: 'workflows', cmd: 'set', timestamp: Date.now() });
  });

  workflowUpdated.subscribe(async (id, workflow) => {
    await dbPut("workflows", workflow);

    enqueueCommand(id, { type: 'workflows', cmd: 'set', timestamp: Date.now() });
  });

  workflowUpdatedDebounced.subscribe(async (id, workflow, options) => {
    const saveWorkflowDebounced = createDebouncedWriter(options?.delay ?? 100);

    await saveWorkflowDebounced(id, workflow);
  });

  // Delete
  workflowDeleted.subscribe(async (id) => {
    await dbDelete("workflows", id);

    enqueueCommand(id, { type: 'workflows', cmd: 'delete', timestamp: Date.now() });
  });
};