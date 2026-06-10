import { hydrateOnStartup } from "./state/hydrate";
import { populateIndexedDB } from "./db/indexedDB";

import { ConvertedInventories, ConvertedItems, ConvertedWorkflows, ConvertedNodes, Sockets } from "./assets/testdata";

const data = {
    inventories: ConvertedInventories,
    items: ConvertedItems,
    workflows: ConvertedWorkflows,
    nodes: ConvertedNodes,
    sockets: Sockets,
    canvas: {
      selectedWorkflow: 'workflow1',
      selectedNode: null,
      pan: { x:0, y:0 },
      zoom: 1.0
    }
};

export async function firstLoadBootstrap() {
  // 1. Fetch from server
  //const serverData = await fetchInitialData()

  // 2. Hydrate Zustand stores
  await hydrateOnStartup();

  // 3. Hydrate IndexedDB
  await populateIndexedDB(data);
};