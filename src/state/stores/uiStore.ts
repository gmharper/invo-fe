import z from 'zod';
import { create } from 'zustand';

import { uiUpdated, uiUpdatedDebounced } from "../signals";

const EntrySchema = z.object({
    id: z.string(),
    name: z.string(),
    type: z.string(),
    width: z.number(),
    minWidth: z.number(),
    defaultWidth: z.number()
});
export type Entry = z.infer<typeof EntrySchema>;

const CustomViewSchema = z.object({
    id: z.string(),
    name: z.string(),
    tabs: z.set(z.string())
});
export type CustomView = z.infer<typeof CustomViewSchema>;

// THEME
const ThemeSchema = z.object({
    type: z.string().optional(),
    country: z.string().optional(),
    ratings: z.object({
        very_high: z.string(),
        high: z.string(),
        medium: z.string(),
        low: z.string()
    }).optional()
});
export type Theme = z.infer<typeof ThemeSchema>;

export const defaultTheme = {
    type: 'dark',
    country: 'GB',
    ratings: {
        very_high: '#5596ff',
        high: '#b9f9ff',
        medium: '#beb65f',
        low: '#6a6a6a'
    }
};


// KEY BINDINGS
const KeyBindingsSchema = z.object({
    'openSidebar': z.string(),
    'openNodesPanel': z.string(),
    'openPropertiesPanel': z.string(),
    'recenterWindow': z.string(),
    'focusNode': z.string()
});
export type KeyBindings = z.infer<typeof KeyBindingsSchema>;
export const defaultKeyBindings = {
    'openSidebar': '[',
    'openNodesPanel': 'n',
    'openPropertiesPanel': 'p',
    'recenterWindow': 'c',
    'focusNode': 'f'
};


// SEARCH
const SearchPropsSchema = z.object({
    input: z.string().nullable().optional(),
    types: z.array(z.string()).optional()
});
export type SearchProps = z.infer<typeof SearchPropsSchema>;

export const defaultSearchProps:SearchProps = {
    input: null,
    types: []
};


// PAGE BROWSE
const PageBrowsePropsSchema = z.object({
    type: z.string().optional(),
    tags: z.set(z.string()).optional(),
    filters: z.set(z.string()).optional(),
    sort: z.string().optional(),
    sort_direction: z.string().optional(),
    page: z.number().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
});
export type PageBrowseProps = z.infer<typeof PageBrowsePropsSchema>;

export const defaultPageBrowseProps:PageBrowseProps = {
    type: 'inventories',
    tags: new Set(),
    filters: new Set(),
    sort: 'created_at',
    sort_direction: 'desc',
    page: 1,
    openFiles: new Map()
};

// PAGE INVENTORY
const PageInventoryPropsSchema = z.object({
    selectedInventory: z.string().nullable().optional(),
    selectedTab: z.string().optional(),
    gridType: z.string().optional(),
    selectedSlot: z.number().optional(),
    selectedItemTab: z.string().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
});
export type PageInventoryProps = z.infer<typeof PageInventoryPropsSchema>;
export const defaultPageInventoryProps:PageInventoryProps = {
    selectedInventory: 'gmharper_todo',
    selectedTab: 'items',
    gridType: 'grid',
    selectedSlot: 0,
    selectedItemTab: 'properties',
    openFiles: new Map()
};

// PAGE ITEM
const PageItemPropsSchema = z.object({
    selectedItem: z.string().nullable().optional(),
    selectedTab: z.string().optional(),
    propertiesExpanded: z.boolean().optional(),
    jsonView: z.string().optional(),
    showPath: z.boolean().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
})
export type PageItemProps = z.infer<typeof PageItemPropsSchema>;
export const defaultPageItemProps:PageItemProps = {
    selectedItem: null,
    selectedTab: 'data',
    propertiesExpanded: false,
    jsonView: 'entries',
    showPath: false,
    openFiles: new Map()
};

// PAGE AUTOMATION
const PageAutomationPropsSchema = z.object({
    selectedMachine: z.string().nullable().optional(),
    selectedTab: z.string().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
});
export type PageAutomationProps = z.infer<typeof PageAutomationPropsSchema>;
export const defaultPageAutomationProps:PageAutomationProps = {
    selectedMachine: null,
    selectedTab: 'data',
    openFiles: new Map()
};

// PAGE INSIGHTS
const PageInsightsPropsSchema = z.object({
    selectedInsight: z.string().nullable().optional(),
    view: z.number().min(0).max(1).optional()
});
export type PageInsightsProps = z.infer<typeof PageInsightsPropsSchema>;
export const defaultPageInsightsProps:PageInsightsProps = {
    selectedInsight: null,
    view: 0
};

// PAGE NODEGRAPH
const PageNodegraphPropsSchema = z.object({
    selectedWorkflow: z.string().nullable().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
});
export type PageNodegraphProps = z.infer<typeof PageNodegraphPropsSchema>;
export const defaultPageNodegraphProps:PageNodegraphProps = {
    selectedWorkflow: null,
    openFiles: new Map()
};


// DIRECTORIES PAGES
export const PageDirectoryPropsSchema = z.object({
    selected_directory: z.string().nullable().optional(),
    search: z.string().nullable().optional(),
    openFiles: z.map(z.string(), z.object({ name:z.string(), type:z.string() })).optional()
});
export type PageDirectoryProps = z.infer<typeof PageDirectoryPropsSchema>;
export const defaultPageDirectoryProps:PageDirectoryProps = {
    selected_directory: "inventories",
    search: null,
    openFiles: new Map()
};

export const DirectoryPropsSchema = z.object({
    sort: z.string().optional(),
    sort_direction: z.string().optional(),
    filtered: z.set(z.string()).optional(),
    selected: z.set(z.string()).optional(),
    view: z.string().optional(),
    customViews: z.array(CustomViewSchema).optional(),
    entries: z.array(EntrySchema).optional()
});
export type DirectoryProps = z.infer<typeof DirectoryPropsSchema>;

// PAGE INVENTORIES
const PageInventoriesPropsSchema = DirectoryPropsSchema.extend({
    filters: z.object({
        linkedType: z.string(),
        haveAccess: z.boolean(),
        permissions: z.string(),
        size: z.string()
    }).optional()
});
export type PageInventoriesProps = z.infer<typeof PageInventoriesPropsSchema>;
export const defaultPageInventoriesProps:PageInventoriesProps = {
    sort: 'name',
    sort_direction: 'ascending',
    filtered: new Set(),
    selected: new Set(),
    view: 'General',
    customViews: [],
    filters: { 
        linkedType:'both',
        haveAccess:true,
        permissions:'any',
        size:'any'
    },
    entries: [
        { id:'type', name:'Type', type:'string', width:40, minWidth:16, defaultWidth:40 },
        { id:'name', name:'Name', type:'string', width:200, minWidth:200, defaultWidth:200 },
        { id:'size', name:'Filled / Slots', type:'array', minWidth:16, width:80, defaultWidth:80 },
        { id:'permissions', name:'Permissions', type:'number', minWidth:16, width:80, defaultWidth:80 },
        { id:'author', name:'Author', type:'string', width:80, minWidth:16, defaultWidth:80 },
        { id:'options', name:'', type:'na', width:40, minWidth:40, defaultWidth:40 }
    ]
};

// PAGE ITEMS
const PageItemsPropsSchema = DirectoryPropsSchema.extend({
    filters: z.object({
        progress: z.string()
    }).optional(),
})
export type PageItemsProps = z.infer<typeof PageItemsPropsSchema>;
export const defaultPageItemsProps:PageItemsProps = {
    sort: 'name',
    sort_direction: 'ascending',
    filtered: new Set(),
    selected: new Set(),
    view: 'General',
    customViews: [],
    filters: {
        progress: 'any'
    },
    entries: [
        { id:'type', name:'Type', type:'string', width:40, minWidth:16, defaultWidth:40 },
        { id:'name', name:'Name', type:'string', width:200, minWidth:200, defaultWidth:200 },
        { id:'color', name:'Color', type:'string', width:40, minWidth:40, defaultWidth:40 },
        { id:'favourited', name:'Favourited', type:'boolean', width:80, minWidth:16, defaultWidth:80 },
        { id:'progress', name:'Progress', type:'string', width:80, minWidth:16, defaultWidth:80 },
        { id:'author', name:'Author', type:'string', width:80, minWidth:16, defaultWidth:80 },
        { id:'options', name:'', type:'na', width:40, minWidth:40, defaultWidth:40 }
    ]
};

// PAGE MACHINES
const PageMachinesPropsSchema = DirectoryPropsSchema.extend({
    filters: z.object({}).optional()
});
export type PageMachinesProps = z.infer<typeof PageMachinesPropsSchema>;
export const defaultPageMachinesProps:PageMachinesProps = {
    sort: 'name',
    sort_direction: 'ascending',
    filtered: new Set(),
    selected: new Set(),
    view: 'General',
    customViews: [],
    filters: {},
    entries: []
};

// PAGE WORKFLOWS
const PageWorkflowsPropsSchema = DirectoryPropsSchema.extend({
    filters: z.object({}).optional(),
});
export type PageWorkflowsProps = z.infer<typeof PageWorkflowsPropsSchema>;
export const defaultPageWorkflowsProps:PageWorkflowsProps = {
    sort: 'name',
    sort_direction: 'ascending',
    filtered: new Set(),
    selected: new Set(),
    view: 'General',
    customViews: [],
    filters: {},
    entries: [
        { id:'name', name:'Name', type:'string', width:200, minWidth:200, defaultWidth:200 },
        { id:'nodes', name:'Nodes', type:'number', width:80, minWidth:16, defaultWidth:80 },
        { id:'author', name:'Author', type:'string', width:80, minWidth:16, defaultWidth:80 },
        { id:'options', name:'', type:'na', width:40, minWidth:40, defaultWidth:40 }
    ]
};

// PAGE NODEGROUPS
const PageNodegroupsPropsSchema = DirectoryPropsSchema.extend({
    filters: z.object({}).optional()
})
export type PageNodegroupsProps = z.infer<typeof PageNodegroupsPropsSchema>;
export const defaultPageNodegroupsProps = {};

// PAGE FAVOURITES
const PageFavouritesPropsSchema = DirectoryPropsSchema.extend({
    directories: z.set(z.string()).optional(),
    filters: z.object({}).optional()
});
export type PageFavouritesProps = z.infer<typeof PageFavouritesPropsSchema>;
export const defaultPageFavouritesProps:PageFavouritesProps = {
    sort: 'name',
    sort_direction: 'ascending',
    filtered: new Set(),
    selected: new Set(),
    view: 'General',
    customViews: [],
    directories: new Set(['inventories', 'items', 'machines', 'workflows', 'nodegroups']),
    filters: {},
    entries: [
        { id:'type', name:'Type', type:'string', width:40, minWidth:16, defaultWidth:40 },
        { id:'name', name:'Name', type:'string', width:200, minWidth:200, defaultWidth:200 },
        { id:'author', name:'Author', type:'string', width:80, minWidth:16, defaultWidth:80 },
        { id:'options', name:'', type:'na', width:40, minWidth:40, defaultWidth:40 }
    ]
};

// PAGE TOOLS
const PageToolsPropsSchema = z.object({
    selectedTool: z.string().optional(),
    api_assistant: z.object({ selected:z.string().nullable(), search:z.string().nullable() }).optional()
})
export type PageToolsProps = z.infer<typeof PageToolsPropsSchema>;
export const defaultPageToolsProps = {
    selectedTool: 'api_assistant',
    api_assistant: { selected:null, search:null }
};

// PAGE SCHEDULER
const PageSchedulerPropsSchema = z.object({
    displayType: z.string().optional(),
    view: z.string().optional(),
    selectedDate: z.date().optional(),
    selectedDay: z.date().nullable().optional()
});
export type PageSchedulerProps = z.infer<typeof PageSchedulerPropsSchema>;
export const defaultPageSchedulerProps = {
    displayType: 'grid',
    view: 'General',
    selectedDate: new Date(2026, 7, 1),
    selectedDay: null
};


// SIDEBAR PANEL
const SidebarPanelSchema = z.object({
    expanded: z.boolean().optional(),
    width: z.number().optional(),
    selected: z.string().nullable().optional(),
    tools_open: z.boolean().optional(),
    directory_open: z.boolean().optional()
});
export type SidebarPanel = z.infer<typeof SidebarPanelSchema>;
export const defaultSidebarPanel = {
    expanded: true,
    width: 256,
    selected: null,
    tools_open: false,
    directory_open: true
};

const FilebarEntrySchema = z.object({
    displayType: z.string().optional(),
    search:z.string().nullable().optional(),
    selected:z.string().nullable().optional(), 
    sort:z.string().nullable().optional(), 
    sort_direction:z.string().nullable().optional()
})
const FilebarPanelSchema = z.object({
    open: z.boolean().optional(),
    width: z.number().optional(),
    selected: z.number().nullable().optional(),
    search: z.string().nullable().optional(),
    dashboardProps: FilebarEntrySchema.extend({ panelsSearch:z.string().nullable() }).optional(),
    inventoryProps: FilebarEntrySchema.optional(),
    itemProps: FilebarEntrySchema.optional(),
    insightsProps: FilebarEntrySchema.optional(),
    automationProps: FilebarEntrySchema.optional(),
    nodegraphProps: FilebarEntrySchema.extend({ nodesSearch:z.string().nullable() }).optional(),
    toolsProps: z.object({
        'api_assistant': FilebarEntrySchema
    }).optional(),
    schedulerProps: FilebarEntrySchema.optional(),
    browseProps: FilebarEntrySchema.optional(),
    accountProps: FilebarEntrySchema.optional(),
    documentationProps: FilebarEntrySchema.optional()
});
export type FilebarPanel = z.infer<typeof FilebarPanelSchema>;
export const defaultFilebarPanel = {
    open: true,
    width: 180,
    selected: null,
    search: null,
    dashboardProps: { search:null, selected:null, sort:"name", sort_direction:"ascending", panelsSearch:null },
    inventoryProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    itemProps: { displayType:"all", search:null, selected:null, sort:"name", sort_direction:"ascending" },
    insightsProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    automationProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    nodegraphProps: { search:null, selected:null, sort:"name", sort_direction:"ascending", nodesSearch:null },
    toolsProps: { 
        search:null,
        selected:null,
        'api_assistant': { search:null, selected:null, sort:"name", sort_direction:"ascending" } 
    },
    schedulerProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    browseProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    accountProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" },
    documentationProps: { search:null, selected:null, sort:"name", sort_direction:"ascending" }
};

// INVENTORIES PANEL
const InventoriesPanelSchema = z.object({
    open: z.boolean().optional(),
    width: z.number().optional()
});
export type InventoryPanel = z.infer<typeof InventoriesPanelSchema>;


export const StoredUISchema = z.object({
    hydrated: z.boolean().optional(),

    theme: ThemeSchema.optional(),
    keyBindings: KeyBindingsSchema.optional(),
    searchProps: SearchPropsSchema.optional(),
    openFiles: z.map(z.string(), z.object({ id:z.string(), type:z.string(), name:z.string(), pinned:z.boolean() })).optional(),
    sidebarPanel: SidebarPanelSchema.optional(),
    filebarPanel: FilebarPanelSchema.optional(),
    inventoriesPanel: InventoriesPanelSchema.optional(),    
    
    pageInventoryProps: PageInventoryPropsSchema.optional(),
    pageItemProps: PageItemPropsSchema.optional(),
    pageAutomationProps: PageAutomationPropsSchema.optional(),
    pageInsightsProps: PageInsightsPropsSchema.optional(),

    pageDirectoryProps: PageDirectoryPropsSchema.optional(),
    pageInventoriesProps: PageInventoriesPropsSchema.optional(),
    pageItemsProps: PageItemsPropsSchema.optional(),
    pageMachinesProps: PageMachinesPropsSchema.optional(),
    pageWorkflowsProps: PageWorkflowsPropsSchema.optional(),
    pageNodegroupsProps: PageNodegroupsPropsSchema.optional(),
    pageFavouritesProps: PageFavouritesPropsSchema.optional(),
    pageSchedulerProps: PageSchedulerPropsSchema.optional(),
    pageBrowseProps: PageBrowsePropsSchema.optional(),
    pageToolsProps: PageToolsPropsSchema.optional(),
    
    searchInput: z.string().nullable().optional(),
    selectedDashboardTab: z.number().nullable().optional(),
    holdingSlot: z.object({ _id:z.string(), idx:z.number(), item:z.string().nullable(), pos:z.object({ x:z.number(), y:z.number() }) }).nullable().optional(),
    holdingSlotTimer: z.boolean().optional(),
    itemClipboard: z.any().nullable().optional()
});
export type StoredUI = z.infer<typeof StoredUISchema>;

type UIState = StoredUI & {
    setPanel: (key:string, value:any) => void,
    togglePanel: (key:keyof StoredUI) => void,

    setTheme: (theme:any) => void,
    setProperty: (key:string, value:any) => void,

    getItemClipboard: () => any|null,
    setItemClipboard: (item:any) => void,
    clearItemClipboard: () => void,

    reset: () => void,
    hydrateFromData: (data:any) => void
};


export const defaultUI:Record<string, any> = {
    searchInput: null,
    selectedHomeTab: 'inventory',
    selectedAccountTab: 'profile',
    
    theme: defaultTheme,
    keyBindings: defaultKeyBindings,
    searchProps: defaultSearchProps,
    
    openFiles: new Map([]),
    sidebarPanel: defaultSidebarPanel,
    filebarPanel: defaultFilebarPanel,
    inventoriesPanel: { open:false, width:256 },
    
    pageInventoryProps: defaultPageInventoryProps,
    pageItemProps: defaultPageItemProps,
    pageAutomationProps: defaultPageAutomationProps,
    pageInsightsProps: defaultPageInsightsProps,

    pageDirectoryProps: defaultPageDirectoryProps,
    pageInventoriesProps: defaultPageInventoriesProps,
    pageItemsProps: defaultPageItemsProps,
    pageMachinesProps: defaultPageMachinesProps,
    pageWorkflowsProps: defaultPageWorkflowsProps,
    pageNodegroupsProps: {},
    pageFavouritesProps: defaultPageFavouritesProps,
    pageSchedulerProps: defaultPageSchedulerProps,
    pageBrowseProps: defaultPageBrowseProps,
    pageToolsProps: defaultPageToolsProps,
    
    selectedInventory: 'gmharper_todo',
    selectedSlotIdx: 1,
    selectedItem: 'custom_props',
    holdingSlot: null,
    itemClipboard: null,
};

export const useUIStore = create<UIState>() (
    (set, get) => ({
        ...defaultUI,
        hydrated: false,

        setPanel: (key, value) => set(
            s => {
                if (!key || !value) return s;

                switch (key) {
                    case 'sidebarPanel':
                    case 'filebarPanel':
                    case 'inventoriesPanel':
                        uiUpdated.emit('ui', { [key]: { ...s[key], ...value } });
                        return { [key]: { ...s[key], ...value } };
                };
    
                return s;
            }
        ),

        togglePanel: (key) => set(
            s => {
                if (!s[key]) return s;

                const updated = {
                    [key]: { ...s[key], open: !s[key].open }
                };

                uiUpdated.emit('ui', updated);
                return updated;
            }
        ),

        setTheme: (theme) => set(
            s => {
                const parsedTheme = ThemeSchema.parse(theme);
                
                uiUpdated.emit('ui', { theme: { ...s.theme, ...parsedTheme } });
                return { theme: { ...s.theme, ...parsedTheme } };
            }
        ),

        setProperty: (key, value) => set(
            s => {
                if (!key) return s;
                
                switch (key) {
                    case 'theme':
                        return { theme: value };
                    case 'searchInput':
                        if (typeof(value) !== 'string') return s;

                        uiUpdatedDebounced.emit("ui", { searchInput: value });
                        return { searchInput: value };

                    // NO DEBOUNCE
                    case 'openFiles':
                        uiUpdated.emit('ui', { 'openFiles': value });
                        return { 'openFiles': value };
                    case 'sidebarPanel':
                    case 'filebarPanel':
                    case 'inventoriesPanel':
                    case 'searchProps':
                    case 'pageInventoryProps':
                    case 'pageItemProps':
                    case 'pageAutomationProps':
                    case 'pageInsightsProps':
                    case 'pageDirectoryProps':
                    case 'pageInventoriesProps':
                    case 'pageItemsProps':
                    case 'pageMachinesProps':
                    case 'pageWorkflowsProps':
                    case 'pageNodegroupsProps':
                    case 'pageFavouritesProps':
                    case 'pageSchedulerProps':
                    case 'pageBrowseProps':
                    case 'pageToolsProps':
                        uiUpdated.emit('ui', { [key]: { ...s[key], ...value } });
                        return { [key]: { ...s[key], ...value } };
                    
                    case 'selectedHomeTab':
                    case 'selectedDashboardTab':
                    case 'selectedAccountTab':
                    case 'selectedInventory':
                    case 'selectedSlotIdx':
                    case 'selectedItem':
                    case 'holdingSlot':
                    case 'holdingSlotTimer':
                    case 'itemClipboard':
                        uiUpdated.emit('ui', { [key]: value });
                        return { [key]: value };
                };

                return s;
            }
        ),

        getItemClipboard: () => get().itemClipboard,
        setItemClipboard: (item) => set({ itemClipboard: item }),
        clearItemClipboard: () => set({ itemClipboard: null }),

        reset: () => { 
            set({ ...defaultUI }) 
        },

        hydrateFromData: (data) => 
            set(s => {
                if (!data) return s;
                const parsedData = StoredUISchema.parse(data);

                return {
                    theme: parsedData.theme ?? defaultTheme,
                    keyBindings: parsedData.keyBindings ?? defaultKeyBindings,
                    searchProps: parsedData.searchProps ?? defaultSearchProps,
                    
                    sidebarPanel: parsedData.sidebarPanel ?? defaultSidebarPanel,
                    filebarPanel: parsedData.filebarPanel ?? defaultFilebarPanel,
                    inventoriesPanel: parsedData.inventoriesPanel ?? { open:false, width:256 },
                    
                    openFiles: parsedData.openFiles ?? new Map([]),
                    pageInventoryProps: parsedData.pageInventoryProps ?? defaultPageInventoryProps,
                    pageItemProps: parsedData.pageItemProps ?? defaultPageItemProps,
                    pageAutomationProps: parsedData.pageAutomationProps ?? defaultPageAutomationProps,
                    pageInsightsProps: parsedData.pageInsightsProps ?? defaultPageInsightsProps,

                    pageDirectoryProps: parsedData.pageDirectoryProps ?? defaultPageDirectoryProps,
                    pageInventoriesProps: parsedData.pageInventoriesProps ?? defaultPageInventoriesProps,
                    pageItemsProps: parsedData.pageItemsProps ?? defaultPageItemsProps,
                    pageMachinesProps: parsedData.pageMachinesProps ?? defaultPageMachinesProps,
                    pageWorkflowsProps: parsedData.pageWorkflowsProps ?? defaultPageWorkflowsProps,
                    pageNodegroupsProps: parsedData.pageNodegroupsProps ?? {},
                    pageFavouritesProps: parsedData.pageFavouritesProps ?? defaultPageFavouritesProps,
                    pageSchedulerProps: parsedData.pageSchedulerProps ?? defaultPageSchedulerProps,
                    pageBrowseProps: parsedData.pageBrowseProps ?? defaultPageBrowseProps,
                    pageToolsProps: parsedData.pageToolsProps ?? defaultPageToolsProps,

                    searchInput: parsedData.searchInput ?? null,
                    holdingSlot: parsedData.holdingSlot ?? null,
                    itemClipboard: parsedData.itemClipboard ?? null,

                    hydrated: true
                };
            }),
    }),
);