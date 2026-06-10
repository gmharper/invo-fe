import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { uiUpdated, uiUpdatedDebounced } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

interface UIState {

};

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, ui: UIState) => {
    //await dbPut("canvas", canvas);

    enqueueCommand(id, { type: 'ui', cmd: 'set', timestamp: Date.now() });
  }, delay);
};


export function persistCanvas() {
  // NODE UPDATED
  uiUpdated.subscribe(async (id, uiState) => {
    //await dbPut("canvas", canvasState);

    enqueueCommand(id, { type: 'ui', cmd: 'set', timestamp: Date.now() });
  });

  uiUpdatedDebounced.subscribe((id, uiState, options) => {
    const saveUiDeboucned = createDebouncedWriter(options?.delay ?? 100);

    saveUiDeboucned(id, uiState);
  });
};