interface Command {
  type:'ui'|'inventories'|'items'|'canvas'|'workflows'|'nodes'|'sockets'|'links',
  cmd:'create'|'set'|'delete',
  timestamp:number
}

export const commandQueue: Map<string, Command> = new Map();

export function enqueueCommand(id:string, cmd:Command) {
  commandQueue.set(id, cmd);
};