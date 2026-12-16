import { dbPut, dbDelete } from "./crud";
import { debounce } from "lodash-es";

import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";
import { defaults } from '@/types/node';

import { linkCreated, linkUpdated, linkUpdatedDebounced, linkDeleted, createField } from '@/state/signals';

import { useCanvasStore, useWorkflowsStore, useNodesStore, type StoredLink } from "@/state";
const { onLinkCreated, onLinkDeleted } = useWorkflowsStore.getState();
const { onLinkMade, onLinkRemoved, addField } = useNodesStore.getState();

// SERVER
import { enqueueCommand } from "@/sync/commandQueue";

// Debounced writer for high-frequency updates (dragging)
export function createDebouncedWriter(delay: number) {
  return debounce(async (id:string, link: StoredLink) => {
    await dbPut("links", link)

    enqueueCommand(id, { type: 'links', cmd: 'PATCH', payload:link, timestamp: Date.now() });
  }, delay)
};


export function persistLinks() {
  linkCreated.subscribe(async (id:string, link:StoredLink) => {
    const selectedWorkflow:string|null = useCanvasStore.getState().selectedWorkflow;
    if (selectedWorkflow) onLinkCreated(selectedWorkflow, id);

    onLinkMade(link);

    await dbPut("links", link);

    enqueueCommand(id, { type: 'links', cmd: 'POST', payload:link, timestamp: Date.now() })
  });

  linkUpdated.subscribe(async (id:string, link:StoredLink) => {
    await dbPut("links", link);

    enqueueCommand(id, { type: 'links', cmd: 'PATCH', payload:link, timestamp: Date.now() });
  });

  linkUpdatedDebounced.subscribe((id, link:StoredLink, options) => {
    const saveLinkDebounced = createDebouncedWriter(options?.delay ?? 100);

    saveLinkDebounced(id, link);
  });

  // Delete
  linkDeleted.subscribe(async (id:string, link:StoredLink) => {
    const selectedWorkflow:string|null = useCanvasStore.getState().selectedWorkflow;
    if (selectedWorkflow) onLinkDeleted(selectedWorkflow, id);

    onLinkRemoved(link);

    await dbDelete("links", id);

    enqueueCommand(id, { type: 'links', cmd: 'DELETE', payload:null, timestamp: Date.now() });
  });

  createField.subscribe(async (id:string, link:StoredLink, type:string, name?:string) => {
    if (!link || !link._id || !link.nodeFrom || !link.nodeTo) return;

    const currentGroupNode = useCanvasStore.getState().currentGroupNode;

    const reversedType:Record<string,string> = {
      'input': 'output',
      'output': 'input'
    };

    // need to flip inputs & outputs around
    if (currentGroupNode) { 
      const groupField:any = {
        name: name ?? defaults[link.socketTypeFrom ?? 'any'].name,
        socket: crypto.randomUUID(),
      };

      if (type==='input') {
        groupField.type = link.socketTypeTo
        groupField.value = defaults[link.socketTypeTo ?? 'any'].value
      } else if (type==='output') {
        groupField.type = link.socketTypeFrom
        groupField.value = defaults[link.socketTypeFrom ?? 'any'].value
      };

      addField(reversedType[type], currentGroupNode, groupField) 
    };
  });
};