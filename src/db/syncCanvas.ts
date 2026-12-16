import { dbPut } from "./crud";
import { debounce } from "lodash-es";

import { canvasUpdated, canvasUpdatedDebounced } from '@/state/signals';

const { onCanvasUpdated } = useWorkflowsStore.getState();

import type { StoredCanvas } from "@/state";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";
import { useCanvasStore, useWorkflowsStore } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, canvasState:StoredCanvas) => {
    if (!canvasState) return;
    if (!canvasState || !canvasState.hasOwnProperty('selectedWorkflow') || !canvasState.selectedWorkflow) return;

    for (const [key, value] of Object.entries(canvasState)) {
      if (!key || value===undefined) return;
      await dbPut('canvas', { key, value });
    };
    
    onCanvasUpdated(canvasState.selectedWorkflow ?? '', canvasState);

    enqueueCommand(id, { type: 'canvas', cmd: 'PATCH', payload:canvasState, timestamp: Date.now() });
  }, delay);
};

export function persistCanvas() {
  // NODE UPDATED
  canvasUpdated.subscribe(async (id, canvasState:StoredCanvas) => {
    if (!canvasState) return;
    if (!canvasState.hasOwnProperty('selectedWorkflow') || !canvasState.selectedWorkflow) return;

    for (const [key, value] of Object.entries(canvasState)) {
      if (!key || value===undefined) return;
      await dbPut('canvas', { key, value });
    };

    onCanvasUpdated(canvasState.selectedWorkflow, canvasState);

    enqueueCommand(id, { type: 'canvas', cmd: 'PATCH', payload:canvasState, timestamp: Date.now() });
  });

  canvasUpdatedDebounced.subscribe((id, canvasState, options) => {
    if (!canvasState) return;
    if (!canvasState.hasOwnProperty('selectedWorkflow') || !canvasState.selectedWorkflow) return;

    const saveCanvasDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveCanvasDebounced(id, canvasState);
  });
};