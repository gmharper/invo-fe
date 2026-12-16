import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { nodeCreated, nodeUpdated, nodeUpdatedDebounced, nodeDeleted } from '@/state/signals';

const { onNodeCreated, onNodeDeleted } = useWorkflowsStore.getState()

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";
import { useCanvasStore, useWorkflowsStore } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, node:any) => {

    await dbPut("nodes", node);

    enqueueCommand(id, { type: 'nodes', cmd: 'PATCH', payload:node, timestamp: Date.now() });
  }, delay);
};


export function persistNodes() {
  // NODE CREATED
  nodeCreated.subscribe(async (id, node) => {
    await dbPut("nodes", node);

    enqueueCommand(id, { type: 'nodes', cmd: 'PATCH', payload:node, timestamp: Date.now() })
  });

  // NODE UPDATED
  nodeUpdated.subscribe(async (id, node) => {
    await dbPut("nodes", node);

    enqueueCommand(id, { type: 'nodes', cmd: 'PATCH', payload:node, timestamp: Date.now() });
  });

  nodeUpdatedDebounced.subscribe((id, node, options) => {
    const saveNodeDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveNodeDebounced(id, node);
  });

  // NODE DELETED
  nodeDeleted.subscribe(async (id) => {
      const groupHistory:Array<string> = useCanvasStore.getState().groupHistory;

    if (groupHistory && groupHistory.length > 0 && groupHistory.at(-1)) {
      onNodeDeleted(groupHistory.at(-1), id);
    } else {
      const selectedWorkflow:string|null = useCanvasStore.getState().selectedWorkflow;
      if (selectedWorkflow) onNodeDeleted(selectedWorkflow, id);
    };

    await dbDelete("nodes", id);

    enqueueCommand(id, { type: 'nodes', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};