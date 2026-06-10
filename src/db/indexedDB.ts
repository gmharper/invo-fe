import type { StoredInventory, StoredSlot } from "@/state/inventoriesStore";
import type { StoredItem } from "@/state/itemsStore";
import type { StoredWorkflow } from "@/state/workflowsStore";
import type { StoredNode, StoredSocket } from "@/state/nodesStore";
import type { StoredLink } from "@/state/nodeLinksStore";

import { openDB, type DBSchema, type IDBPDatabase } from "idb";


// 1. Define your schema
export interface InvoDB extends DBSchema {
    inventories: {
        key: string
        value: StoredInventory,
        indexes: { "by-owner": string }
    };

    slots: {
        key: string;
        value: StoredSlot;
        indexes: {};
    };

    items: {
        key: string;
        value: StoredItem;
        indexes: { "by-node": string };
    };

    canvas: {
        key: string;
        value: {
            key: string,
            value: any
        };
    };

    workflows: {
        key: string;
        value: StoredWorkflow;
        indexes: {};
    };

    nodes: {
        key: string;
        value: StoredNode;
        indexes: { "by-type": string };
    };

    sockets: {
        key: string;
        value: StoredSocket;
        indexes: {};
    };

    links: {
        key: string;
        value: StoredLink;
        indexes: { "by-from": string; "by-to": string };
    };

    commentEntries: {
        key: string;
        value: {
            body: string|null
            author: string
            createdAt: number;
            updatedAt: number;
        };
    };

    historyEntries: {
        key: string;
        value: {
            type: string;
            body: string|null;
            author: string
            createdAt: number;
        };
    };

    settings: {
        key: string;
        value: any;
    };

    meta: {
        key: string;
        value: {
            key: string,
            value: any
        };
    };
};

// 2. Hold a single shared DB instance
let dbPromise: Promise<IDBPDatabase<InvoDB>> | null = null

// 3. Initialize the DB (called once at app startup)
export function getDB() {
    if (!dbPromise) {
        dbPromise = openDB<InvoDB>("invo", 1, {
            upgrade(db) {
                // Create stores if they don't exist
                if (!db.objectStoreNames.contains("inventories")) {
                    const store = db.createObjectStore("inventories", { keyPath: "id" })

                    store.createIndex("by-owner", "ownerId")
                }

                if (!db.objectStoreNames.contains("slots")) {
                    const store = db.createObjectStore("slots", { keyPath: "id" })
                    //store.createIndex("by-owner", "ownerId")
                }

                if (!db.objectStoreNames.contains("items")) {
                    const store = db.createObjectStore("items", { keyPath: "id" })
                    store.createIndex("by-node", "nodeId")
                }

                if (!db.objectStoreNames.contains("canvas")) {
                    const store = db.createObjectStore("canvas", { keyPath: "key" });

                    store.put({ key: "selectedWorkflow", value: null });
                    store.put({ key: "pan", value: { x:0, y:0 }});
                    store.put({ key: "zoom", value: 1.0 });
                    store.put({ key: "useGridSnap", value: false });
                    store.put({ key: "selectedNode", value: null });
                }

                if (!db.objectStoreNames.contains("workflows")) {
                    const store = db.createObjectStore("workflows", { keyPath: "id" })
                    //store.createIndex()
                }    

                if (!db.objectStoreNames.contains("nodes")) {
                    const store = db.createObjectStore("nodes", { keyPath: "id" })
                    store.createIndex("by-type", "type")
                }

                if (!db.objectStoreNames.contains("sockets")) {
                    const store = db.createObjectStore("sockets", { keyPath: "id" })
                    //store.createIndex("by-type", "type")
                }

                if (!db.objectStoreNames.contains("links")) {
                    const store = db.createObjectStore("links", { keyPath: "id" })
                    store.createIndex("by-from", "from")
                    store.createIndex("by-to", "to")
                }

                if (!db.objectStoreNames.contains("commentEntries")) {
                    const store = db.createObjectStore("commentEntries", { keyPath: "id" })
                }

                if (!db.objectStoreNames.contains("historyEntries")) {
                    const store = db.createObjectStore("historyEntries", { keyPath: "id" })
                }

                if (!db.objectStoreNames.contains("settings")) {
                    db.createObjectStore("settings", { keyPath: "key" })
                }

                if (!db.objectStoreNames.contains("meta")) {
                    const store = db.createObjectStore("meta", { keyPath: "key" })
                    store.put({ key: "preloaded", value: false })
                }
            }
        });
    };

    return dbPromise;
};


export async function populateIndexedDB(data:any) {
  const db = await getDB();

  const tx = db.transaction(
    ["inventories", "items", "canvas", "workflows", "nodes", "sockets", "links"],
    "readwrite"
  );

  const inventories = tx.objectStore("inventories");
  const items = tx.objectStore("items");
  const canvas = tx.objectStore("canvas");
  const workflows = tx.objectStore("workflows");
  const nodes = tx.objectStore("nodes");
  const sockets = tx.objectStore("sockets");
  const links = tx.objectStore("links");

  if (inventories) data.inventories.forEach((inventory:StoredInventory) => { if (inventory) inventories.put(inventory) });
  if (items) data.items.forEach((item:StoredItem) => { if (item) items.put(item) });
  
  if (canvas) canvas.put({ key: 'selectedWorkflow', value: data.canvas.selectedWorkflow });

  if (workflows) data.workflows.forEach((workflow:StoredWorkflow) => { if (workflow) workflows.put(workflow) });
  if (nodes) data.nodes.forEach((node:StoredNode) => { if (node) nodes.put(node) });
  if (sockets) data.sockets.forEach((socket:StoredSocket) => { if (socket) sockets.put(socket) });
  if (links && data.hasOwnProperty('links')) data.links.forEach((link:StoredLink) => { if (link) links.put(link) });

  console.log('db populated!')

  await tx.done;
};