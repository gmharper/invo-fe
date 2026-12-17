import { useEmitter } from "@/scripts/hooks/useEmitter";

import { 
    type StoredUI,
    type StoredDashboard,
    type StoredUser,
    type StoredDashboardTab,
    type DashboardPanel,
    type StoredInventory, type StoredItem, type StoredMachine, type StoredWorkflow,
    type StoredCanvas, type StoredNode, type StoredSocket, type StoredLink,
    type StoredInsight,
    type StoredTable,
    type ItemJson, 
} from '@/state';

export const uiUpdated = useEmitter<StoredUI>();
export const uiUpdatedDebounced = useEmitter<StoredUI>();

export const userUpdated = useEmitter<StoredUser>();
export const userUpdatedDebounced = useEmitter<StoredUser>();

export const dashboardUpdated = useEmitter<StoredDashboard>();
export const dashboardUpdatedDebounced = useEmitter<StoredDashboard>();

export const dashboardTabCreated = useEmitter<StoredDashboardTab>();
export const dashboardTabUpdated = useEmitter<StoredDashboardTab>();
export const dashboardTabDeleted = useEmitter<null>();

export const panelCreated = useEmitter<DashboardPanel>();
export const panelUpdated = useEmitter<DashboardPanel>();
export const panelUpdatedDebounced = useEmitter<DashboardPanel>();
export const panelDeleted = useEmitter<null>();

export const inventoryCreated = useEmitter<StoredInventory>();
export const inventoryUpdated = useEmitter<StoredInventory>();
export const inventoryUpdatedDebounced = useEmitter<StoredInventory>();
export const inventoryDeleted = useEmitter<null>();

export const itemCreated = useEmitter<StoredItem>();
export const itemUpdated = useEmitter<StoredItem>();
export const itemUpdatedDebounced = useEmitter<StoredItem>();
export const itemDeleted = useEmitter<null>();

export const machineCreated = useEmitter<StoredMachine>();
export const machineUpdated = useEmitter<StoredMachine>();
export const machineUpdatedDebounced = useEmitter<StoredMachine>();
export const machineDeleted = useEmitter<null>();

export const insightCreated = useEmitter<StoredInsight>();
export const insightUpdated = useEmitter<StoredInsight>();
export const insightUpdatedDebounced = useEmitter<StoredInsight>();
export const insightDeleted = useEmitter<null>();

export const canvasUpdated = useEmitter<StoredCanvas>();
export const canvasUpdatedDebounced = useEmitter<StoredCanvas>();

export const workflowCreated = useEmitter<StoredWorkflow>();
export const workflowUpdated = useEmitter<StoredWorkflow>();
export const workflowUpdatedDebounced = useEmitter<StoredWorkflow>();
export const workflowDeleted = useEmitter<null>();

export const nodeCreated = useEmitter<StoredNode>();
export const nodeUpdated = useEmitter<StoredNode>();
export const nodeUpdatedDebounced = useEmitter<StoredNode>();
export const nodeDeleted = useEmitter<null>();

export const socketCreated = useEmitter<StoredSocket>();
export const socketDeleted = useEmitter<null>();

export const linkCreated = useEmitter<StoredLink>();
export const linkUpdated = useEmitter<StoredLink>();
export const linkUpdatedDebounced = useEmitter<StoredLink>();
export const linkDeleted = useEmitter<StoredLink>();
export const createField = useEmitter<StoredLink>();

export const itemDataCreated = useEmitter<ItemJson>();
export const itemDataUpdated = useEmitter<ItemJson>();
export const itemDataUpdatedDebounced = useEmitter<ItemJson>();
export const itemDataDeleted = useEmitter<null>();

export const tableCreated = useEmitter<StoredTable>();
export const tableUpdated = useEmitter<StoredTable>();
export const tableUpdatedDebounced = useEmitter<StoredTable>();
export const tableDeleted = useEmitter<null>();