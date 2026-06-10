import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import { linkCreated, linkUpdated, linkUpdatedDebounced, linkDeleted } from '@/state/signals';

import { useCanvasStore, useWorkflowsStore, useNodesStore, type StoredLink } from "@/state";
const { onLinkCreated, onLinkDeleted } = useWorkflowsStore.getState();
const { onLinkMade, onLinkRemoved } = useNodesStore.getState();

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, link: StoredLink) => {
    await dbPut("links", link)

    enqueueCommand(id, { type: 'links', cmd: 'set', timestamp: Date.now() });
  }, delay)
};


export function persistLinks() {
  linkCreated.subscribe(async (id, link:StoredLink) => {
    const selectedWorkflow:string|null = useCanvasStore.getState().selectedWorkflow;
    if (selectedWorkflow) onLinkCreated(selectedWorkflow, id);

    onLinkMade(link);

    await dbPut("links", link);

    enqueueCommand(id, { type: 'links', cmd: 'set', timestamp: Date.now() })
  });

  linkUpdated.subscribe(async (id, link:StoredLink) => {
    await dbPut("links", link);

    enqueueCommand(id, { type: 'links', cmd: 'set', timestamp: Date.now() });
  });

  linkUpdatedDebounced.subscribe((id, link:StoredLink, options) => {
    const saveLinkDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveLinkDebounced(id, link);
  });

  // Delete
  linkDeleted.subscribe(async (id, link:StoredLink) => {
    const selectedWorkflow:string|null = useCanvasStore.getState().selectedWorkflow;
    if (selectedWorkflow) onLinkDeleted(selectedWorkflow, id);

    onLinkRemoved(link);

    await dbDelete("links", id);

    enqueueCommand(id, { type: 'links', cmd: 'delete', timestamp: Date.now() });
  });
};