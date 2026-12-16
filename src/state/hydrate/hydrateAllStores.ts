import { getDB } from '@/db/indexedDB';

import { type StoredNode, type StoredSocket } from '@/schema/workflow/nodeSchema';
import type { StoredLink } from '../nodeLinksStore';

import { 
    useUIStore, useUsersStore, useUserStore, 
    useDashboardStore, useDashboardTabsStore, useDashboardPanelsStore,
    useInventoriesStore, useItemsStore, useMachinesStore, 
    useItemsJsonStore, useTablesStore,
    useCanvasStore, useWorkflowsStore, useNodesStore, useLinksStore,
    type DashboardPanel,
} from '..';

import {
    hydrateUserStore,
    hydrateDashboardTabsStore,
    hydrateInventoriesStore,
    hydrateItemsStore,
    hydrateMachinesStore,
    hydrateInsightsStore,
    hydrateWorkflowsStore,
    hydrateItemDataStore,
    hydrateTablesStore
} from "./hydrateStore";

import { hydrateUiStore } from './hydrateUiStore';
import { hydrateDashboardStore } from './hydrateDashboardStore';
import { hydrateCanvasStore } from './hydrateCanvasStore';

// When we implement the server, we need to fetch from the server instead of using testdata
// On startup hydrate stores from server

// type: "user", "guest"

// On page reload hydrate stores from locally stored db
export async function hydrateStores() {
    const db = await getDB();
    if (!db) return

    const ui = await db.getAll('ui');

    const dashboard = await db.getAll('dashboard');
    const dashboardPanels = await db.getAll('dashboard_panels');
    const dashboardTabs = await db.getAll('dashboard_tabs');

    const user = await db.getAll('user');
    const inventories = await db.getAll('inventories');
    const slots = await db.getAll('slots');
    const items = await db.getAll('items');
    const machines = await db.getAll('machines');
    const insights = await db.getAll('insights');
    
    const canvas = await db.getAll('canvas'); 
    const workflows = await db.getAll('workflows');
    const nodes = await db.getAll('nodes');
    const sockets = await db.getAll('sockets');
    const links = await db.getAll('links');

    const itemData = await db.getAll('itemData');
    const tables = await db.getAll('tables');

    hydrateUiStore(ui);
    hydrateDashboardStore(dashboard);
    hydrateCanvasStore(canvas);

    /////////////////
    const userEntries:Record<string, any> = {};
    Object.entries(user).forEach(([idx, entry]:[idx:string, entry:any]) => {
        const key:string = entry.key;
        const value:any = entry.value;
        
        userEntries[key] = value;
    });
    
    ////////////////
    hydrateUserStore({ ...userEntries });
    hydrateDashboardTabsStore(dashboardTabs)
    hydrateInventoriesStore(inventories);
    hydrateItemsStore(items);
    hydrateMachinesStore(machines);
    hydrateInsightsStore(insights);
    hydrateWorkflowsStore(workflows);
    hydrateItemDataStore(itemData);
    hydrateTablesStore(tables);

    useDashboardPanelsStore.getState().hydrateFromData({
        panels: dashboardPanels.map((panel:DashboardPanel) => [panel._id, {...panel}]),
        panelIds: dashboardPanels.map((panel:DashboardPanel) => panel._id),
        panelPositions: dashboardPanels.map((panel:DashboardPanel) => [panel._id, {...panel.position}])
    })

    ////
    useNodesStore.getState().hydrateFromData({
        nodes: nodes.map((node:StoredNode) => [node._id, {...node}]),
        nodeIds: nodes.map((node:StoredNode) => node._id),
        nodePositions: nodes.map((node:StoredNode) => [node._id, { ...node.position }]),
        nodeDependencies: nodes.map((node:StoredNode) => [node._id, Array.from(node.deps ?? [])]),
        socketIds: sockets.map((socket:StoredSocket) => socket._id),
        sockets: sockets.map((socket:StoredSocket) => [socket._id, {...socket}])
    });

    useLinksStore.getState().hydrateFromData({
        links: links.map((link:StoredLink) => [link._id, {...link}]),
        linkIds: links.map((link:StoredLink) => link._id)
    });
};