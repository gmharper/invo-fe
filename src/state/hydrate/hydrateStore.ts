
import { useUserStore } from "../stores/userStore";
import { useDashboardTabsStore } from "../stores/dashboardTabsStore";
import { useInventoriesStore } from "../stores/inventoriesStore";
import { useItemsStore } from "../stores/itemsStore";
import { useMachinesStore } from "../stores/machinesStore";
import { useWorkflowsStore } from "../stores/workflowsStore";
import { useInsightsStore } from "../stores/insightsStore";
import { useItemsJsonStore } from "../stores/itemsJsonStore";
import { useTablesStore } from "../stores/tableStore";

export function hydrateUserStore(user:any) {
    useUserStore.getState().hydrateFromData({
        ...user,
        hydrated: true,
        startup: true
    });
};



export function hydrateDashboardTabsStore(dashboardTabs:Array<any>) {
    if (!dashboardTabs) return;

    const dashboardTabsMap = dashboardTabs.map((dashboardTab:any) => {
        return [dashboardTab._id, dashboardTab];
    });

    const ids = dashboardTabs.map((dashboardTab:any) => {
        return dashboardTab._id;
    });

    useDashboardTabsStore.getState().hydrateFromData({
        tabs: dashboardTabsMap,
        tabIds: ids,
        hydrated: true
    });
};


export function hydrateInventoriesStore(inventories:Array<any>) {
    if (!inventories) return;

    const inventoriesMap = inventories.map((inventory:any) => {
        return [inventory._id, inventory];
    });

    const ids = inventories.map((inventory:any) => {
        return inventory._id;
    });

    useInventoriesStore.getState().hydrateFromData({
        inventories: inventoriesMap,
        inventoryIds: ids,
        hydrated: true
    });
};


export function hydrateItemsStore(items:Array<any>) {
    if (!items) return;

    const itemsMap = items.map((item:any) => {
        return [item._id, item];
    });

    const ids = items.map((item:any) => {
        return item._id;
    });

    useItemsStore.getState().hydrateFromData({
        items: itemsMap,
        itemIds: ids,
        hydrated: true
    });
};


export function hydrateMachinesStore(machines:Array<any>) {
    if (!machines) return;

    const machinesMap = machines.map((machine:any) => {
        return [machine._id, machine];
    });

    const ids = machines.map((machine:any) => {
        return machine._id;
    });

    useMachinesStore.getState().hydrateFromData({
        machines: machinesMap,
        machineIds: ids,
        hydrated: true
    });
};


export function hydrateInsightsStore(insights:Array<any>) {
    if (!insights) return;

    const insightsMap = insights.map((insight:any) => {
        return [insight._id, insight];
    });

    const ids = insights.map((insights:any) => insights._id)

    useInsightsStore.getState().hydrateFromData({
        insights: insightsMap,
        insightIds: ids,
        hydrated: true
    });
};


export function hydrateWorkflowsStore(workflows:Array<any>) {
    if (!workflows) return;

    const workflowsMap = workflows.map((workflow:any) => {
        return [workflow._id, workflow];
    });

    const ids = workflows.map((workflow:any) => {
        return workflow._id;
    });

    useWorkflowsStore.getState().hydrateFromData({
        hydrated: true,
        workflows: workflowsMap,
        workflowIds: ids
    });
};


export function hydrateItemDataStore(itemData:Array<any>) {
    if (!itemData) return;

    const itemDataMap = itemData.map((itemData:any) => [itemData._id, itemData]);
    const ids = itemData.map((itemData:any) => itemData._id);

    useItemsJsonStore.getState().hydrateFromData({
        hydrated: true,
        itemData: itemDataMap,
        itemDataIds: ids
    });
};


export function hydrateTablesStore(tables:Array<any>) {
    if (!tables) return;

    const tablesMap = tables.map((table:any) => [table._id, table]);
    const ids = tables.map((table:any) => table._id);

    useTablesStore.getState().hydrateFromData({
        hydrated: true,
        tables: tablesMap,
        tableIds: ids
    });
};