import { dbPut } from "./crud";
import { debounce } from "lodash-es";

import { uiUpdated, uiUpdatedDebounced } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

import type { StoredUI } from "@/state";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (uiState:StoredUI) => {
    if (!uiState) return;

    for (const [key, value] of Object.entries(uiState)) {
      if (!key || value===undefined) return;

      await dbPut("ui", { key, value });
    };

    enqueueCommand('', { type: 'ui', cmd: 'set', payload:uiState, timestamp: Date.now() });
  }, delay);
};


export function persistUi() {
  // NODE UPDATED
  uiUpdated.subscribe(async (id:string, uiState:StoredUI) => {
    if (!uiState) return;

    for (const [key, value] of Object.entries(uiState)) {
      if (!key || value===undefined) return;

      await dbPut("ui", { key, value });
    };

    enqueueCommand('', { type: 'ui', cmd: 'set', payload:uiState, timestamp: Date.now() });
  });

  uiUpdatedDebounced.subscribe((id:string, uiState:StoredUI, options) => {
    const saveUiDebounced = createDebouncedWriter(100);

    saveUiDebounced(uiState);
  });
};