import { useDomStore } from './stores/domStore';
import { useMenusStore } from './stores/menusStore';

import {
    useUIStore,
    type StoredUI, type Entry,
    type Theme, type Dashboard, type SearchProps, type KeyBindings,
    type PageBrowseProps, type PageInventoriesProps, type PageItemsProps, type PageWorkflowsProps,

    defaultTheme, defaultSearchProps, defaultKeyBindings, defaultSidebarPanel, defaultFilebarPanel,
    defaultPageInventoryProps, defaultPageItemProps, defaultPageAutomationProps, defaultPageSchedulerProps,
    defaultPageDirectoryProps, defaultPageInventoriesProps, defaultPageItemsProps, defaultPageMachinesProps, defaultPageWorkflowsProps, defaultPageNodegroupsProps, 
    defaultPageFavouritesProps,
    defaultPageBrowseProps, 
} from "./stores/uiStore";

import { useUsersStore } from './stores/usersStore';
import { useUserStore, type StoredUser } from './stores/userStore';
import { useDashboardStore, type StoredDashboard } from './stores/dashboardStore';
import { useDashboardTabsStore, type StoredDashboardTab } from './stores/dashboardTabsStore';
import { useDashboardPanelsStore, DashboardPanelSchema, type DashboardPanel } from './stores/dashboardPanelsStore';
import { useInventoriesStore, type StoredInventory } from './stores/inventoriesStore'
import { useItemsStore, type StoredItem } from './stores/itemsStore';
import { useMachinesStore, type StoredMachine } from './stores/machinesStore';
import { useInsightsStore, type StoredInsight, type InsightPanel } from './stores/insightsStore';
import { useCanvasStore, type StoredCanvas } from './stores/canvasStore';
import { useWorkflowsStore, type StoredWorkflow } from './stores/workflowsStore';
import { useNodesStore, type StoredNode, type StoredSocket } from './stores/nodesStore';
import { useLinksStore, type StoredLink } from './stores/nodeLinksStore';
import { useItemsJsonStore, ItemJsonSchema, type ItemJson } from './stores/itemsJsonStore';
import { useTablesStore, StoredTableSchema, type StoredTable } from './stores/tableStore';

import { linkRegistry } from './linkRegistry';

async function resetAll() {
    useDomStore.getState().reset();
    useMenusStore.getState().reset();
    useUsersStore.getState().reset();
    useUserStore.getState().reset();
    useUIStore.getState().reset();
    useInventoriesStore.getState().reset();
    useItemsStore.getState().reset();
    useMachinesStore.getState().reset();
    useInsightsStore.getState().reset();
    useCanvasStore.getState().reset();
    useWorkflowsStore.getState().reset();
    useNodesStore.getState().reset();
    useLinksStore.getState().reset();

    localStorage.clear();
    indexedDB.deleteDatabase("invo_user");
    indexedDB.deleteDatabase("invo_guest");

    window.location.reload();
};

export {
    useDomStore,
    useUIStore, 
    
    type StoredUI, type Entry,
    type Theme, type Dashboard, type SearchProps, type KeyBindings,
    type PageBrowseProps, type PageInventoriesProps, type PageItemsProps, type PageWorkflowsProps,

    // UI
    defaultTheme, defaultSearchProps, defaultKeyBindings, defaultSidebarPanel, defaultFilebarPanel,
    defaultPageInventoryProps, defaultPageItemProps, defaultPageAutomationProps, defaultPageSchedulerProps,
    defaultPageDirectoryProps, defaultPageInventoriesProps, defaultPageItemsProps, defaultPageMachinesProps, defaultPageWorkflowsProps, defaultPageNodegroupsProps, 
    defaultPageFavouritesProps,
    defaultPageBrowseProps, 

    useMenusStore,
    useUsersStore,
    useUserStore, type StoredUser,

    // DASHBOARD
    useDashboardStore, type StoredDashboard,
    useDashboardTabsStore, type StoredDashboardTab,
    useDashboardPanelsStore, DashboardPanelSchema, type DashboardPanel,

    useInventoriesStore, type StoredInventory,
    useItemsStore, type StoredItem,
    useMachinesStore, type StoredMachine,
    useInsightsStore, type StoredInsight, type InsightPanel,

    useCanvasStore, type StoredCanvas,
    useWorkflowsStore, type StoredWorkflow,
    useNodesStore, type StoredNode, type StoredSocket,
    useLinksStore, type StoredLink,

    useItemsJsonStore, ItemJsonSchema, type ItemJson,
    useTablesStore, StoredTableSchema, type StoredTable,

    linkRegistry,
    resetAll
};