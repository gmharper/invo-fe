import { dbPut } from "./crud";
import { debounce } from "lodash-es";

import { dashboardUpdated, dashboardUpdatedDebounced } from '@/state/signals';

//const { onCanvasUpdated } = useWorkflowsStore.getState();

import type { StoredDashboard } from "@/state";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, dashboardState:StoredDashboard) => {
    if (!dashboardState) return;
    if (!dashboardState || !dashboardState.hasOwnProperty('selectedTab') || !dashboardState.selectedTab) return;

    for (const [key, value] of Object.entries(dashboardState)) {
      if (!key || value===undefined) return;
      await dbPut('dashboard', { key, value});
    };
    
    //onDashboardUpdated(dashboardState.selectedTab ?? '', dashboardState);

    enqueueCommand(id, { type: 'canvas', cmd: 'PATCH', payload:dashboardState, timestamp: Date.now() });
  }, delay);
};

export function persistDashboard() {
  // NODE UPDATED
  dashboardUpdated.subscribe(async (id:string, dashboardState:StoredDashboard) => {
    if (!dashboardState) return;
    if (!dashboardState.hasOwnProperty('selectedTab') || !dashboardState.selectedTab) return;

    for (const [key, value] of Object.entries(dashboardState)) {
      if (!key || value===undefined) return;
      await dbPut('dashboard', { key, value });
    };

    //onCanvasUpdated(dashboardState.selectedTab, dashboardState);

    enqueueCommand(id, { type: 'dashboard', cmd: 'PATCH', payload:dashboardState, timestamp: Date.now() });
  });

  dashboardUpdatedDebounced.subscribe((id:string, dashboardState:StoredDashboard, options) => {
    if (!dashboardState) return;
    if (!dashboardState.hasOwnProperty('selectedTab') || !dashboardState.selectedTab) return;

    const saveDashboardDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveDashboardDebounced(id, dashboardState);
  });
};