export type MenuProps = {
    id?: string|null|undefined,
    idx?: number,
    name?: string,
    type?: string,
    selected?: string|null,
    color?: string,
    position?: { x:number, y:number }|null,
    heading?: string,
    msg?: string
};

export type Menu = {
    open?: boolean;
    el?: HTMLElement|any|null;
    props?: MenuProps;
    entries?: Array<string>;
    onClick?: (props:any) => void;
    onHover?: (props:any) => void;
    id?: string|null|undefined;
    idx?: number;
    type?: string;
    isEmpty?: boolean;
    keepOpen?:boolean;
    readOnly?:boolean;
};

export const menus:Map<string, Menu> = new Map(Object.entries({
    // HOME
    'solutions':            { open:false, el:null },
    'support':              { open:false, el:null },
    'signIn':               { open:false, el:null },

    // TOP NAVBAR
    'topNavbarHelp':        { open:false, el:null },
    'topNavbarEdit':        { open:false, el:null },
    'topNavbarView':        { open:false, el:null },
    'topNavbarGo':          { open:false, el:null },
    
    'quickStart':           { open:false, el:null },
    'main':                 { open:false, el:null },
    'search':               { open:false, el:null },
    'navbarSettings':       { open:false, el:null },
    'notifications':        { open:false, el:null },
    'options':              { open:false, el:null },
    'confirm':              { open:false, el:null },
    'rename':               { open:false, el:null },
    
    // CREATE
    'create':               { open:false, el:null },
    'createInventory':      { open:false, el:null },
    'createItem':           { open:false, el:null },
    'createMachine':        { open:false, el:null },
    'createWorkflow':       { open:false, el:null },

    // DASHBOARD
    'dashboardTabOptions':      { open:false, el:null },
    'dashboardContext':         { open:false, el:null },
    'dashboardAddPanel':        { open:false, el:null },
    'dashboardAddDirectory':    { open:false, el:null },
    'dashboardPanelContext':    { open:false, el:null },
    'dashboardPanelTypes':      { open:false, el:null },
    'dashboardToast':           { open:false, el:null },

    // INVENTORY
    'inventories':          { open:false, el:null },
    'inventorySelector':    { open:false, el:null },
    'inventoryOptions':     { open:false, el:null },
    'inventorySortBy':      { open:false, el:null },
    'slotOptions':          { open:false, el:null, isEmpty:false },
    'inventoryInfo':        { type:'hover', open:false },
    
    // ITEM
    'itemSelector':         { open:false, el:null },
    'itemOptions':          { open:false, el:null },
    'itemInfo':             { type:'hover', open:false },
    'itemByType':           { open:false, el:null },
    'itemNewDataTab':       { open:false, el:null },
    'itemCreateData':       { open:false, el:null },
    'itemUploadData':       { open:false, el:null },

    // MACHINE
    'machineSelector':      { open:false, el:null },
    'machineOptions':       { open:false, el:null },
    'machineInfo':          { type:'hover', open:false, el:null },

    // WORKFLOW
    'workflowSelector':     { open:false, el:null },
    'workflowOptions':      { open:false, el:null },
    'workflowInfo':         { type:'hover', open:false, el:null },

    // TOOLS
    'savedUrlContext':     { open:false, el:null, props:{} },
    
    // OPEN FILES
    'openFiles':            { open:false, el:null, props:{} },
    'openFileContext':      { open:false, el:null, props:{} },
    
    // GENERAL USE
    'primitiveTypes':       { open:false, el:null },
    'languages':            { open:false, el:null },
    'countries':            { open:false, el:null },
    'months':               { open:false, el:null },
    'colorPicker':          { open:false, el:null },
    'fontSelector':         { open:false, el:null },
    'sizeSelector':         { open:false, el:null },
    'tags':                 { open:false, el:null },

    // FILE PROPERTIES
    'collaborators':        { open:false, el:null },
    'progresses':           { open:false, el:null },
    'priorities':           { open:false, el:null },
    'permissions':          { open:false, el:null },

    'customViews':          { open:false, el:null },
    'profileCardOptions':   { open:false, el:null },
    
    // PAGES
    'directoryViewSelector':      { open:false, el:null },
    'directoryViews':              { open:false, el:null },
    'directoryFilters':     { open:false, el:null },
    'directoryCreate':      { open:false, el:null },
    'directoryOptions':     { open:false, el:null },

    'inventoriesViews':     { open:false, el:null },
    'inventoriesFilters':   { open:false, el:null },
    'inventoriesOptions':   { open:false, el:null },
    
    'itemsViews':           { open:false, el:null },
    'itemsFilters':         { open:false, el:null },
    'itemsOptions':         { open:false, el:null },
    
    'workflowsViews':       { open:false, el:null },
    'workflowsFilters':     { open:false, el:null },
    'workflowsOptions':     { open:false, el:null },

    'favouritesViews':      { open:false, el:null },
    'favouritesFilters':    { open:false, el:null },

    // CANVAS
    'workflowsDropdown':    { open:false, el:null },
    'canvasContext':        { open:false, el:null },
    'nodeContext':          { open:false, el:null },
    'addNode':              { open:false, el:null },
    'addNodeSubmenu':       { open:false, el:null },
    'mathNodes':            { open:false, el:null },
    'workflowsManager':     { open:false, el:null },
    'nodesManager':         { open:false, el:null },
    'canvasInventorySelector':    { open:false, el:null },
    'canvasItemSelector':         { open:false, el:null },
    'canvasInputModal':     { open:false, el:null },
    'groupHistory':         { open:false, el:null },
    'nodegraphToast':       { open:false, el:null },

    // BROWSE
    'browseFilter':         { open:false, el:null },
    'browseOptions':        { open:false, el:null },

    // JSON
    'savedUrls':            { open:false, el:null },
    'jsonOptions':          { open:false, el:null },
    'jsonEntryOptions':     { open:false, el:null },

    // TABLE
    'columnContext':        { open:false, el:null },
    'rowContext':           { open:false, el:null },
    'cellContext':          { open:false, el:null },
    'cellComment':          { open:false, el:null },

    // BACKDROPS
    'blurBackdrop':         { open:false, el:null }
}));