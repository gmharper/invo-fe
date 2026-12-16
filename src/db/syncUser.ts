import { dbPut } from "./crud";
import { debounce } from "lodash-es";

import { userUpdated, userUpdatedDebounced } from "@/state/signals";
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (key:string, user:any) => {
    await dbPut("user", { [key]: user })

    enqueueCommand('user', { type:'user', cmd: 'PATCH', payload:user, timestamp: Date.now() });
  }, delay)
};


export function persistUser() {
  userUpdated.subscribe(async (key, user) => {
      await dbPut("user", { [key]: user });

      enqueueCommand('user', { type: 'user', cmd: 'PATCH', payload:user, timestamp: Date.now() });
  });

  userUpdatedDebounced.subscribe(async (key, value, options) => {
      const saveItemDebounced = createDebouncedWriter(options?.delay ?? 100);

      saveItemDebounced(key, value);
  });   
};