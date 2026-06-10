import { getDB } from '@/db/indexedDB';

import { ConvertedInventories, InventoriesPartial } from '@/assets/testdata/userInventories';
import { ConvertedItems, ItemsPartial } from '@/assets/testdata/userItems';
import { ConvertedWorkflows, WorkflowsPartial } from '@/assets/testdata/userWorkflows';
import { ConvertedNodes, NodesPositions, NodesDependencies, NodesPartial, Sockets, SocketIds } from '@/assets/testdata/userNodes';

import type { StoredInventory, InventoryPartial } from './inventoriesStore';
import type { StoredItem, ItemPartial } from './itemsStore';
import type { StoredWorkflow, WorkflowPartial } from './workflowsStore';
import type { StoredNode, NodePartial, StoredSocket } from './nodesStore';
import type { StoredLink } from './nodeLinksStore';

import { 
    useInventoriesStore, 
    useItemsStore, 
    useWorkflowsStore,
    useNodesStore, 
    useLinksStore,
} from '.';

export async function checkPreloaded() {
    const db = await getDB();

    const preloaded = await db.get("meta", "preloaded");

    if (preloaded===null || preloaded===undefined) return false;

    return preloaded?.value === true;
};

export async function setPreloaded(preloaded:boolean) {
    const db = await getDB();

    db.put("meta", { key: "preloaded", value: preloaded });
};

// When we implement the server, we need to fetch from the server instead of using testdata
// On startup hydrate stores from server
export function hydrateOnStartup () {
    useInventoriesStore.getState().hydrateFromData({
        inventories: ConvertedInventories,
        inventoriesPartial: InventoriesPartial,
        inventoryIds: ConvertedInventories.keys()
    }),
    
    useItemsStore.getState().hydrateFromData({
        items: ConvertedItems,
        itemsPartial: ItemsPartial,
        itemIds: ConvertedItems.keys()
    }),

    useWorkflowsStore.getState().hydrateFromData({
        workflows: ConvertedWorkflows,
        workflowsPartial: WorkflowsPartial,
        workflowIds: ConvertedWorkflows.keys()
    }),

    useNodesStore.getState().hydrateFromData({
        initialLoad: false,
        nodes: ConvertedNodes,
        nodesPartial: NodesPartial,
        nodeIds: ConvertedNodes.keys(),
        nodePositions: NodesPositions,
        nodeDependencies: NodesDependencies,
        sockets: Sockets,
        socketIds: SocketIds,
        outputs: []
    })
};


// On page reload hydrate stores from locally stored db
export async function hydrateStores () {
    const db = await getDB();

    const inventories = await db.getAll('inventories');
    const slots = await db.getAll('slots');
    const items = await db.getAll('items');

    const workflows = await db.getAll('workflows');
    const nodes = await db.getAll('nodes');
    const sockets = await db.getAll('sockets');
    const links = await db.getAll('links');

    useInventoriesStore.getState().hydrateFromData({
        inventories: inventories.map((inventory:StoredInventory) => [inventory.id, {...inventory}]),
        inventoriesPartial: inventories.map((inventory:StoredInventory) => [inventory.id, { name: inventory.name, type: inventory.type }]),
        inventoryIds: inventories.map((inventory:StoredInventory) => inventory.id),
        slots: slots.map((slot:any) => slot.id)
    });

    useItemsStore.getState().hydrateFromData({
        items: items.map((item:StoredItem) => [item.id, {...item}]),
        itemsPartial: items.map((item:StoredItem) => [item.id, { name:item.name, type:item.type }]),
        itemIds: items.map((item:StoredItem) => item.id)
    });

    useWorkflowsStore.getState().hydrateFromData({
        workflows: workflows.map((workflow:StoredWorkflow) => [workflow.id, {...workflow}]),
        workflowsPartial: workflows.map((workflow:StoredWorkflow) => [workflow.id, { name: workflow.name }]),
        workflowIds: workflows.map((workflow:StoredWorkflow) => workflow.id)
    });

    useNodesStore.getState().hydrateFromData({
        nodes: nodes.map((node:StoredNode) => [node.id, {...node}]),
        nodesPartial: nodes.map((node:StoredNode) => [node.id, { name: node.name, nodeType: node.nodeType, dirty: node.dirty }]),
        nodeIds: nodes.map((node:StoredNode) => node.id),
        nodePositions: nodes.map((node:StoredNode) => [node.id, {...node.position}]),
        nodeDependencies: nodes.map((node:StoredNode) => [node.id, [...node.deps]]),
        socketIds: sockets.map((socket:StoredSocket) => socket.id),
        sockets: sockets.map((socket:StoredSocket) => [socket.id, {...socket}])
    });

    useLinksStore.getState().hydrateFromData({
        links: links.map((link:StoredLink) => [link.id, {...link}]),
        linkIds: links.map((link:StoredLink) => link.id)
    });
};