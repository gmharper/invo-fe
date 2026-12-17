interface Command {
  type:'ui'|'user'|
    'dashboard'|'dashboard_panels'|'dashboard_tabs'|
    'inventories'|'items'|'machines'|'insights'|
    'canvas'|'workflows'|'nodes'|'sockets'|'links'|
    'itemData'|'tables',
  cmd:'set'|'POST'|'PATCH'|'DELETE',
  payload:any|null,
  timestamp:number
};

export const commandQueue: Map<string, Command> = new Map();

export function enqueueCommand(id:string, cmd:Command) {
  commandQueue.set(id, cmd);
};