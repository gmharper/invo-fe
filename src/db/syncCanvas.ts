import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { canvasUpdated, canvasUpdatedDebounced } from '@/state/signals';

const { onCanvasUpdated } = useWorkflowsStore.getState();

import { type CanvasState } from "@/state/signals";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";
import { useCanvasStore, useWorkflowsStore } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, canvasState: CanvasState) => {
    if (canvasState.hasOwnProperty('selectedNode')) await dbPut('canvas', { key:'selectedNode', value:canvasState.selectedNode });
    if (canvasState.hasOwnProperty('pan') && canvasState.pan) await dbPut('canvas', { key:'pan', value:canvasState.pan });
    if (canvasState.hasOwnProperty('zoom') && canvasState.zoom) await dbPut('canvas', { key:'zoom', value:canvasState.zoom });
    if (canvasState.hasOwnProperty('useGridSnap') && canvasState.useGridSnap) await dbPut('canvas', { key:'useGridSnap', value:canvasState.useGridSnap });
    
    onCanvasUpdated(canvasState.selectedWorkflow ?? '', canvasState);

    enqueueCommand(id, { type: 'canvas', cmd: 'set', timestamp: Date.now() });
  }, delay);
};


export function persistCanvas() {
  // NODE UPDATED
  canvasUpdated.subscribe(async (id, canvasState) => {
    if (!canvasState.hasOwnProperty('selectedWorkflow') || !canvasState.selectedWorkflow) return;

    if (canvasState.hasOwnProperty('selectedNode')) await dbPut('canvas', { key:'selectedNode', value:canvasState.selectedNode });
    if (canvasState.hasOwnProperty('pan') && canvasState.pan) await dbPut('canvas', { key:'pan', value:canvasState.pan });
    if (canvasState.hasOwnProperty('zoom') && canvasState.zoom) await dbPut('canvas', { key:'zoom', value:canvasState.zoom });
    if (canvasState.hasOwnProperty('useGridSnap') && canvasState.useGridSnap) await dbPut('canvas', { key:'useGridSnap', value:canvasState.useGridSnap });

    onCanvasUpdated(canvasState.selectedWorkflow, canvasState);

    enqueueCommand(id, { type: 'canvas', cmd: 'set', timestamp: Date.now() });
  });

  canvasUpdatedDebounced.subscribe((id, canvasState, options) => {
    if (!canvasState.hasOwnProperty('selectedWorkflow') || !canvasState.selectedWorkflow) return;

    const saveCanvasDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveCanvasDebounced(id, canvasState);
  });
};