import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { machineCreated, machineUpdated, machineUpdatedDebounced, machineDeleted } from '@/state/signals';

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, machine:any) => {
    await dbPut("machines", machine)

    enqueueCommand(id, { type: 'machines', cmd: 'PATCH', payload:machine, timestamp: Date.now() });
  }, delay)
};


export function persistMachines() {
  machineCreated.subscribe(async (id, machine) => {
    await dbPut("machines", machine);

    enqueueCommand(id, { type: 'machines', cmd: 'POST', payload:machine, timestamp: Date.now() });
  });

  machineUpdated.subscribe(async (id, machine) => {
    await dbPut("machines", machine);

    enqueueCommand(id, { type: 'machines', cmd: 'PATCH', payload:machine, timestamp: Date.now() });
  });

  machineUpdatedDebounced.subscribe(async (id, machine, options) => {
    const saveMachineDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveMachineDebounced(id, machine);
  });

  // Delete
  machineDeleted.subscribe(async (id) => {
    await dbDelete("machines", id);

    enqueueCommand(id, { type: 'machines', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });
};