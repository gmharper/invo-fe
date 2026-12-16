import { type Dispatch, type SetStateAction } from "react";

import { 
  getDashboardTabs, 
  getInventories, 
  getItems, 
  getMachines, 
  getInsights, 
  getWorkflows,
  getItemsData,
  getTables
} from "./scripts/api/get";

import { populateIndexedDBStore } from "./db/indexedDB";

import { 
  hydrateDashboardTabsStore,
  hydrateInventoriesStore, 
  hydrateItemsStore, 
  hydrateMachinesStore, 
  hydrateInsightsStore,
  hydrateWorkflowsStore, 
  hydrateItemDataStore,
  hydrateTablesStore
} from "./state/hydrate/hydrateStore";

import { formatItem } from "./schema/item/itemSchema";

export async function firstLoadBootstrap(
  _id:string, 
  status:{ state:string, msg:string }|null, 
  setStatus:Dispatch<SetStateAction<{ state:string, msg:string }|null>>
) {
  setStatus(null);

  // DASHBOARD TABS
  setStatus({ state:"loading", msg:"Fetching from server: dashboard tabs" });
  const dashboardTabsResponse = await getDashboardTabs({ author:_id });

  if (dashboardTabsResponse && dashboardTabsResponse.data && dashboardTabsResponse.data.dashboardTabs) {
    const dashboardTabs = dashboardTabsResponse.data.dashboardTabs;

    await populateIndexedDBStore("dashboard_tabs", dashboardTabs);
    hydrateDashboardTabsStore(dashboardTabs);
  };


  // INVENTORIES
  setStatus({ state:"loading", msg:"Fetching from server: inventories" });
  const inventoriesResponse = await getInventories({ author:_id });

  if (inventoriesResponse && inventoriesResponse.data && inventoriesResponse.data.inventories) {
    const inventories = [...inventoriesResponse.data.inventories];
  
    await populateIndexedDBStore("inventories", inventories);
    hydrateInventoriesStore(inventories);
  };


  // ITEMS
  setStatus({ state:"loading", msg:"Fetching from server: items" });
  const itemsResponse = await getItems({ author:_id });

  if (itemsResponse && itemsResponse.data && itemsResponse.data.items) {
    const items = [...itemsResponse.data.items];
  
    const formattedItems = items.map((item:any) => {
      return formatItem(item);
    });
  
    console.log(formattedItems)
  
    await populateIndexedDBStore("items", formattedItems);
    hydrateItemsStore(formattedItems);
  };


  // MACHINES
  setStatus({ state:"loading", msg:"Fetching from server: machines" });
  const machinesResponse = await getMachines({ author:_id });

  if (machinesResponse && machinesResponse.data && machinesResponse.data.machines) {
    const machines = machinesResponse.data.machines;
  
    await populateIndexedDBStore("machines", machines);
    hydrateMachinesStore(machines);
  };


  // INSIGHTS
  setStatus({ state:"loading", msg:"Fetching from server: insights" });
  const insightsResponse = await getInsights({ author:_id });

  if (insightsResponse && insightsResponse.data && insightsResponse.data.insights) {
    const insights = insightsResponse.data.insights;

    await populateIndexedDBStore("insights", insights);
    hydrateInsightsStore(insights);
  };


  // WORKFLOWS
  setStatus({ state:"loading", msg:"Fetching from server: workflows" });
  const workflowsResponse = await getWorkflows({ author:_id });

  if (workflowsResponse && workflowsResponse.data && workflowsResponse.data.workflows) {
    const workflows = workflowsResponse.data.workflows;
  
    await populateIndexedDBStore("workflows", workflows);
    hydrateWorkflowsStore(workflows);
  };

  
  // JSON
  setStatus({ state:"loading", msg:"Fetching from server: json" });
  const jsonResponse = await getItemsData({ author:_id });
  
  if (jsonResponse && jsonResponse.data && jsonResponse.data.itemsData) {
    const itemsData = jsonResponse.data.itemsData;
    
    await populateIndexedDBStore("itemData", itemsData);
    hydrateItemDataStore(itemsData);
  };


  // TABLE
  setStatus({ state:"loading", msg:"Fetching from server: tables" });
  const tablesResponse = await getTables({ author:_id });

  if (tablesResponse && tablesResponse.data && tablesResponse.data.tables) {
    const tables = tablesResponse.data.tables;

    await populateIndexedDBStore("tables", tables);
    hydrateTablesStore(tables);
  };

  setStatus(null);
};