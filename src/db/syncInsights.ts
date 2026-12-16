import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, inventory:any) => {
    await dbPut("inventories", inventory)

    enqueueCommand(id, { type: 'inventories', cmd: 'PATCH', payload:inventory, timestamp: Date.now() });
  }, delay)
};

export function persistInsights() {

};