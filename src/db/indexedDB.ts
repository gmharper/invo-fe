import { defaultUser, type StoredUser } from "@/schema/user/userSchema";
import { type StoredDashboard } from "@/state";
import { type StoredDashboardTab } from "@/schema/dashboardTab/dashboardTabSchema";
import { type StoredInventory } from "@/schema/inventory/inventorySchema";
import { type StoredSlot } from "@/schema/inventory/inventorySlotSchema";
import { type StoredItem } from "@/schema/item/itemSchema";
import { type StoredMachine } from "@/schema/machine/machineSchema";
import { type StoredInsight } from "@/state";
import { type StoredWorkflow } from "@/schema/workflow/workflowSchema";
import { type StoredNode, type StoredSocket } from "@/schema/workflow/nodeSchema";
import { type StoredLink } from "@/state/stores/nodeLinksStore";
import { type ItemData } from "@/state/stores/itemsJsonStore";
import { type StoredTable } from "@/schema/table/tableSchema";

import { openDB, type DBSchema, type IDBPDatabase } from "idb";

import { 
    defaultTheme, defaultKeyBindings, defaultSearchProps, defaultSidebarPanel, defaultFilebarPanel,
    defaultPageInventoryProps, defaultPageItemProps, defaultPageAutomationProps, defaultPageSchedulerProps, 
    defaultPageDirectoryProps, defaultPageInventoriesProps, defaultPageItemsProps, defaultPageMachinesProps, defaultPageWorkflowsProps, defaultPageNodegroupsProps, defaultPageFavouritesProps,
    defaultPageBrowseProps,
    type DashboardPanel
} from "@/state";

// 1. Define your schema
export interface InvoDB extends DBSchema {
    ui: {
        key:string
        value: {
            key:string,
            value:any
        };
    };

    users: {
        key:string,
        value: StoredUser
    }

    user: {
        key:string,
        value: {
            key:string,
            value:any
        };
    };

    dashboard: {
        key:string,
        value: {
            key:string,
            value:any
        }
    };

    dashboard_tabs: {
        key:string,
        value: StoredDashboardTab
    }

    dashboard_panels: {
        key: string,
        value: DashboardPanel
    };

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

    machines: {
        key: string;
        value: StoredMachine;
    };

    insights: {
        key: string;
        value: StoredInsight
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

    itemData: {
        key: string;
        value: ItemData
    };

    tables: {
        key: string;
        value: StoredTable
    };

    comments: {
        key: string;
        value: {
            body: string|null
            author: string
            createdAt: number;
            updatedAt: number;
        };
    };

    histories: {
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
let userDbPromise: Promise<IDBPDatabase<InvoDB>> | null = null;
let guestDbPromise: Promise<IDBPDatabase<InvoDB>> | null = null;
let currentDB:"guest"|"user" = "user";

// 3. Initialize the DB (called once at app startup)

export function setCurrentDB(type:"guest"|"user") {
    currentDB = type;
};

export function getCurrentDB() {
    return "invo_" +currentDB;
};

// type: "user", "guest"
export function getDB() {
    let dbPromise: Promise<IDBPDatabase<InvoDB>> | null = null
    const dbName = getCurrentDB();

    if ((dbName === "invo_user" && !userDbPromise) || (dbName === "invo_guest" && !guestDbPromise)) {
        dbPromise = openDB<InvoDB>("invo_" +currentDB, 1, {
            upgrade(db) {
                // Create stores if they don't exist
                if (!db.objectStoreNames.contains("ui")) {
                    const store = db.createObjectStore("ui", { keyPath: "key" });
                    
                    // to_do: refactor this garbage
                    store.put({ key: "theme", value: defaultTheme });
                    store.put({ key: "keyBindings", value: defaultKeyBindings });
                    store.put({ key: "searchProps", value: defaultSearchProps });

                    store.put({ key: "openFiles", value: new Map() });

                    store.put({ key: "sidebarPanel", value: defaultSidebarPanel });
                    store.put({ key: "filebarPanel", value: defaultFilebarPanel });
                    store.put({ key: "inventoriesPanel", value: { open:false, width:256 }});
                    
                    store.put({ key: "pageInventoryProps", value: defaultPageInventoryProps });
                    store.put({ key: "pageItemProps", value: defaultPageItemProps });
                    store.put({ key: "pageAutomationProps", value: defaultPageAutomationProps });

                    store.put({ key: "pageDirectoryProps", value: defaultPageDirectoryProps });
                    store.put({ key: "pageInventoriesProps", value: defaultPageInventoriesProps});
                    store.put({ key: "pageItemsProps", value: defaultPageItemsProps });
                    store.put({ key: "pageMachinesProps", value: defaultPageMachinesProps }),
                    store.put({ key: "pageWorkflowsProps", value: defaultPageWorkflowsProps });
                    store.put({ key: "pageNodegroupsProps", value: defaultPageNodegroupsProps }),
                    store.put({ key: "pageFavouritesProps", value: defaultPageFavouritesProps }),
                    store.put({ key: "pageSchedulerProps", value: defaultPageSchedulerProps });
                    store.put({ key: "pageBrowseProps", value: defaultPageBrowseProps });

                    store.put({ key: "searchInput", value: null });
                    store.put({ key: "selectedHomeTab", value: 'inventory' });
                    store.put({ key: "selectedDashboardTab", value: 0 });
                    store.put({ key: "selectedAccountTab", value: 'profile' });

                    store.put({ key: "selectedInventory", value: null });
                    store.put({ key: "selectedSlotIdx", value: null });
                    store.put({ key: "selectedItem", value: null });
                    store.put({ key: "itemClipboard", value: null });
                }

                if (!db.objectStoreNames.contains("users")) {
                    const store = db.createObjectStore("users", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("user")) {
                    const store = db.createObjectStore("user", { keyPath: "key" });

                    Object.entries(defaultUser).forEach(([key, value]) => 
                        store.put({ key, value })
                    );
                }

                if (!db.objectStoreNames.contains("dashboard")) {
                    const store = db.createObjectStore("dashboard", { keyPath: "key" });

                    // to_do: and this
                    store.put({ key:"selectedTab", value:null });
                    store.put({ key:"addingPanel", value:null });
                    store.put({ key:"holdingPanel", value:null });
                    store.put({ key:"pan", value:{ x:0, y:0 }});
                    store.put({ key:"zoom", value:1.0 });
                    store.put({ key:"useGridSnap", value:true });
                    store.put({ key:"addingNode", value:null });
                    store.put({ key:"holdingNode", value:null });
                }

                if (!db.objectStoreNames.contains("dashboard_tabs")) {
                    const store = db.createObjectStore("dashboard_tabs", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("dashboard_panels")) {
                    const store = db.createObjectStore("dashboard_panels", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("inventories")) {
                    const store = db.createObjectStore("inventories", { keyPath: "_id" });
                    store.createIndex("by-owner", "ownerId");
                }

                if (!db.objectStoreNames.contains("slots")) {
                    const store = db.createObjectStore("slots", { keyPath: "_id" });
                    //store.createIndex("by-owner", "ownerId");
                }

                if (!db.objectStoreNames.contains("items")) {
                    const store = db.createObjectStore("items", { keyPath: "_id" });
                    store.createIndex("by-node", "nodeId");
                }

                if (!db.objectStoreNames.contains("machines")) {
                    const store = db.createObjectStore("machines", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("insights")) {
                    const store = db.createObjectStore("insights", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("canvas")) {
                    const store = db.createObjectStore("canvas", { keyPath: "key" });

                    store.put({ key: "selectedWorkflow", value: null });
                    store.put({ key: "groupHistory", value: [] });
                    store.put({ key: "propertiesPanel", value: { open:false, width:256 }});
                    store.put({ key: "addNodePanel", value: { open:false, width:256 }});
                    store.put({ key: "pan", value: { x:0, y:0 }});
                    store.put({ key: "zoom", value: 1.0 });
                    store.put({ key: "useGridSnap", value: false });
                    store.put({ key: "currentGroupNode", value: null });
                    store.put({ key: "addingNode", value: null });
                    store.put({ key: "selectedNode", value: null });
                    store.put({ key: "hoveredNode", value: null });
                    store.put({ key: "holdingNode", value: null });
                    store.put({ key: "nodeClipboard", value: null });
                }

                if (!db.objectStoreNames.contains("workflows")) {
                    const store = db.createObjectStore("workflows", { keyPath: "_id" });
                    //store.createIndex()
                }    

                if (!db.objectStoreNames.contains("nodes")) {
                    const store = db.createObjectStore("nodes", { keyPath: "_id" });
                    store.createIndex("by-type", "type")
                }

                if (!db.objectStoreNames.contains("sockets")) {
                    const store = db.createObjectStore("sockets", { keyPath: "_id" });
                    //store.createIndex("by-type", "type")
                }

                if (!db.objectStoreNames.contains("links")) {
                    const store = db.createObjectStore("links", { keyPath: "_id" });
                    store.createIndex("by-from", "from")
                    store.createIndex("by-to", "to")
                }

                if (!db.objectStoreNames.contains("itemData")) {
                    const store = db.createObjectStore("itemData", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("tables")) {
                    const store = db.createObjectStore("tables", { keyPath: "_id" });
                }

                if (!db.objectStoreNames.contains("comments")) {
                    const store = db.createObjectStore("comments", { keyPath: "_id" })
                }

                if (!db.objectStoreNames.contains("histories")) {
                    const store = db.createObjectStore("histories", { keyPath: "_id" })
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

        if (dbName === "invo_user") userDbPromise = dbPromise
        else if (dbName === "invo_guest") guestDbPromise = dbPromise
    };
    
    if (dbName === "invo_user") return userDbPromise
    else if (dbName === "invo_guest") return guestDbPromise
    return dbPromise;
};


// type: "user"|"guest"
export async function populateIndexedDBStore(storeId:any, data:Array<any>|Array<[string, any]>) {
    const db = await getDB();
    if (!db) return;

    if (!db.objectStoreNames.contains(storeId)) {
        console.warn(`Store "${storeId}" does not exist in local invo db.`);
        return db.close();
    };

    const tx = db.transaction(storeId, "readwrite");
    const store = tx.objectStore(storeId);

    // use inline keypath
    if (["dashboard", "canvas", "user"].includes(storeId)) {
        data.forEach(([key, value]:[key:string, value:any]) => {
            store.put({ key, value });
        });
    }

    else {
        data.forEach((value:any) => {
            store.put(value);
        });
    };
};


// type: "user"|"guest"
export async function populateIndexedDB(data:any) {
    const db = await getDB();
    if (!db) return

    const tx = db.transaction(
        [
            "users", "user",
            "dashboard", "dashboard_tabs", "dashboard_panels", 
            "inventories", "items", "machines", 
            "canvas", "workflows", "nodes", "sockets", "links",
            "itemData", "tables"
        ],
        "readwrite"
    );

    const users = tx.objectStore("users");
    const user = tx.objectStore("user");
    const dashboard = tx.objectStore("dashboard");
    const dashboard_tabs = tx.objectStore("dashboard_tabs");
    const dashboard_panels = tx.objectStore("dashboard_panels");
    const inventories = tx.objectStore("inventories");
    const items = tx.objectStore("items");
    const machines = tx.objectStore("machines");
    const canvas = tx.objectStore("canvas");
    const workflows = tx.objectStore("workflows");
    const nodes = tx.objectStore("nodes");
    const sockets = tx.objectStore("sockets");
    const links = tx.objectStore("links");

    const itemsData = tx.objectStore("itemData");
    const tables = tx.objectStore("tables");

    if (users) data.users.forEach(([id, user]:[id:string, user:any]) => { 
        if (user) users.put(user);
    });

    if (dashboard_tabs) data.dashboard_tabs.forEach(([id, tab]:[id:string, tab:any]) => {
        if (tab) dashboard_tabs.put(tab);
    });

    if (dashboard_panels) data.dashboard_panels.forEach(([id, panel]:[id:string, panel:any]) => {
        if (panel) dashboard_panels.put(panel);
    });

    if (inventories) data.inventories.forEach(([id, inventory]:[id:string, inventory:any]) => { 
        if (inventory) inventories.put(inventory);
    });

    if (items) data.items.forEach(([id, item]:[id:string, item:any]) => { 
        if (item) items.put(item);
    });

    if (machines) data.machines.forEach(([id, machine]:[id:string, machine:any]) => {
        if (machine) machines.put(machine);
    });
    
    if (workflows) data.workflows.forEach(([id, workflow]:[id:string, workflow:any]) => { 
        if (workflow) workflows.put(workflow);
    });
    
    if (nodes) data.nodes.forEach(([id, node]:[id:string, node:any]) => { 
        if (node) nodes.put(node);
    });
    
    if (links && data.hasOwnProperty('links')) data.links.forEach(([id, link]:[id:string, link:any]) => { 
        if (link) links.put(link);
    });

    if (itemsData) data.itemsData.forEach(([id, itemData]:[id:string, itemData:ItemData]) => {
        if (itemData) itemsData.put(itemData);
    });

    if (tables) data.tables.forEach(([id, table]:[id:string, table:any]) => {
        if (table) tables.put(table);
    });

    if (sockets) data.sockets.forEach((socket:StoredSocket) => { if (socket) sockets.put(socket) });

    console.log('db populated!');

    await tx.done;
};