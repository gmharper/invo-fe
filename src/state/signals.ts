import { z } from 'zod';
import { useEmitter } from "@/scripts/hooks/useEmitter";

import { 
    type StoredInventory, 
    type StoredItem,
    type StoredWorkflow,
    type StoredNode,
    type StoredSocket,
    type StoredLink 
} from '@/state';

interface UIState {

};

const CanvasStateSchema = z.object({
    selectedWorkflow: z.string().nullable().optional(),
    selectedNode: z.string().nullable().optional(),
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().gt(0).optional(),
    useGridSnap: z.boolean().optional()
});
export type CanvasState = z.infer<typeof CanvasStateSchema>;

export const uiUpdated = useEmitter<UIState>();
export const uiUpdatedDebounced = useEmitter<UIState>();

export const inventoryCreated = useEmitter<StoredInventory>();
export const inventoryUpdated = useEmitter<StoredInventory>();
export const inventoryUpdatedDebounced = useEmitter<StoredInventory>();
export const inventoryDeleted = useEmitter<null>();

export const itemCreated = useEmitter<StoredItem>();
export const itemUpdated = useEmitter<StoredItem>();
export const itemUpdatedDebounced = useEmitter<StoredItem>();
export const itemDeleted = useEmitter<null>();

export const canvasUpdated = useEmitter<CanvasState>();
export const canvasUpdatedDebounced = useEmitter<CanvasState>();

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