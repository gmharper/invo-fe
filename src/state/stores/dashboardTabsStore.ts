import { create } from "zustand";

import { dashboardTabCreated, dashboardTabUpdated, dashboardTabDeleted } from "../signals";

import { type StoredDashboardTab, defaultDashboardTab } from "@/schema/dashboardTab/dashboardTabSchema";
export { type StoredDashboardTab };

interface TabsState {
    hydrated:boolean,

    tabs:Map<string, StoredDashboardTab>,
    tabIds:Set<string>,

    createEmptyTab: (tab:any) => void,
    addTab: (id:string, tab:any) => void,
    deleteTab: (id:string) => void,
    setTab: (id:string, tab:any) => void,
    onPanelCreated: (tabId:string, panelId:string) => void,
    onPanelDeleted: (tabId:string, panelId:string) => void,

    hydrateFromData: (data:any) => void
};

const initialState = {
    tabs: new Map(),
    tabIds: new Set([]),
};

export const useDashboardTabsStore = create<TabsState>() (
    (set, get) => ({
        hydrated: false,
        ...initialState,

        createEmptyTab: (tab) => {
            set(s => {
                if (!tab.hasOwnProperty("_id") || !tab._id) return s;
                if (!tab.hasOwnProperty("author") || !tab.author) return s;

                const next = new Map(s.tabs);
                const tabIds = new Set(s.tabIds);

                const newTab = { ...defaultDashboardTab, ...tab };
                
                const _id = newTab._id
                next.set(_id, newTab);
                tabIds.add(_id);

                dashboardTabCreated.emit(_id, newTab);

                return { tabs:next, tabIds };
            })
        },

        addTab: (id, tab) => {
            set(s => {
                if (!id || !tab) return s;

                const next = new Map(s.tabs);
                const tabIds = new Set(s.tabIds);

                next.set(id, tab);
                tabIds.add(id);

                dashboardTabCreated.emit(id, {...tab} );

                return { tabs:next, tabIds };
            })
        },

        deleteTab: (id) => {
            set(s => {
                if (!id) return s;

                const next = new Map(s.tabs);
                const tabIds = new Set(s.tabIds);

                next.delete(id);
                tabIds.delete(id);

                dashboardTabDeleted.emit(id, null);

                return { tabs:next, tabIds };
            })
        },

        setTab: (id, tab) =>
            set(s => {
                if (!id || !s.tabs.has(id) || !tab) return s;

                const next = new Map(s.tabs);

                const Tab = next.get(id);
                if (!Tab) return s;

                next.set(id, { ...Tab, ...tab});

                dashboardTabUpdated.emit(id, { ...tab });

                return { tabs:next };
            }),
        
        onPanelCreated: (tabId:string, panelId:string) =>
            set(s => {
                if (!tabId || !panelId || !s.tabs.has(tabId)) return s;

                const next = new Map(s.tabs);
                const Tab = { ...next.get(tabId) };
                if (!Tab) return s;

                const newPanels = new Set(Tab.panels);
                newPanels.add(panelId);
                const newTab = { ...Tab, panels:newPanels };

                next.set(tabId, newTab)

                // emit signal

                return { tabs:next };
            }),
        
        onPanelDeleted: (tabId:string, panelId:string) =>
            set(s => {
                if (!tabId || !panelId || !s.tabs.has(tabId)) return s;

                const next = new Map(s.tabs);
                const Tab = { ...next.get(tabId) };
                if (!Tab) return s;

                const newPanels = new Set(Tab.panels);
                newPanels.delete(panelId);
                const newTab = { ...Tab, panels:newPanels };

                next.set(tabId, newTab);

                // emit signal

                return { tabs:next };
            }),
        
        getDashboardTabs: () => {
            return { ...get().tabs }
        },

        hydrateFromData: (data) =>
            set(s => {
                if (!data) return s;

                return {
                    tabs: new Map(data.tabs) ?? s.tabs,
                    tabIds: new Set(data.tabIds) ?? s.tabIds,

                    hydrated:true
                }
            })
    })
);