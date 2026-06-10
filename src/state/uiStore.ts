import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { Node as NodeClass } from '../classes';

interface pos {
    x:number,
    y:number
};

interface nodeClipboard {
    node:NodeClass,
    position:pos
};

type UIState = {
    selectedInventory:string|null,
    selectedSlotIdx:number|null,
    selectedItem:string|null,
    itemClipboard:any|null,
    
    setSelectedInventory: (id:string|null) => void,
    setSelectedSlotIdx: (idx:number|null) => void,
    setSelectedItem: (id:string|null) => void,

    getItemClipboard: () => any|null,
    setItemClipboard: (item:any) => void,
    clearItemClipboard: () => void,

    setSelectedWorkflow: (id:string) => void,
    setWorkflowsDropdownOpen: (open:boolean) => void,

    reset: () => void
};


const initialState = {
    selectedInventory: 'gmharper_todo',
    selectedSlotIdx: 1,
    selectedItem: 'custom_props',
    itemClipboard: null,
    selectedWorkflow: 'workflow1',
    workflowsDropdownOpen: false,
};

export const useUIStore = create<UIState>() (
    (set, get) => ({
        ...initialState,

        setSelectedInventory: (id) => set({ selectedInventory: id }),
        setSelectedSlotIdx: (idx) => set({ selectedSlotIdx: idx }),
        setSelectedItem: (id) => set({ selectedItem:id }),

        getItemClipboard: () => get().itemClipboard,
        setItemClipboard: (item) => set({ itemClipboard: item }),
        clearItemClipboard: () => set({ itemClipboard: null }),

        setSelectedWorkflow: (id) => set({ selectedWorkflow: id }),
        setWorkflowsDropdownOpen: (open) => set({ workflowsDropdownOpen: open }),

        reset: () => { 
            set(initialState) 
        }
    }),
);