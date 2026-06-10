import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { socketCreated, socketDeleted } from "@/state/signals";
// SERVER
import { enqueueCommand } from "@/sync/commandQueue";


export function persistSockets() {
  // SOCKET CREATED
  socketCreated.subscribe(async (id, socket) => {
    await dbPut("sockets", socket);

    enqueueCommand(id, { type: "sockets", cmd: 'set', timestamp: Date.now() });
  });

  socketDeleted.subscribe(async (id) => {
    await dbDelete("sockets", id);

    enqueueCommand(id, { type: "sockets", cmd: 'delete', timestamp: Date.now() });
  });
};