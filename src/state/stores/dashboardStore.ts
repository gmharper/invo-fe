import z from "zod";
import { create } from "zustand";
import { dashboardUpdated } from "../signals";

const StoredDashboardSchema = z.object({
    selectedTab: z.string().nullable(),
    selectedPanel: z.string().nullable().optional(),
    tabs: z.set(z.string()).optional(),
    pan: z.object({ x:z.number(), y:z.number() }).optional(),
    zoom: z.number().optional(),
    useGridSnap: z.boolean().optional(),
    addingPanel: z.object({
        e:z.any(), type:z.string(), name:z.string().nullable()
    }).nullable().optional(),
    holdingPanel: z.string().nullable().optional()
});
export type StoredDashboard = z.infer<typeof StoredDashboardSchema>;

interface DashboardState extends StoredDashboard {
    hydrated:boolean,

    setProperty: (key:string, value:any) => void,

    hydrateFromData: (data:any) => void
};

export const defaultDashboard = {
    selectedTab:null,
    selectedPanel:null,
    pan:{ x:0, y:0 },
    zoom:1.0,
    useGridSnap:true,
    addingPanel:null,
    holdingPanel:null
};

export const useDashboardStore = create<DashboardState>() (
    (set, get) => ({
        hydrated: true,
        ...defaultDashboard,

        setProperty: (key, value) =>
            set(s => {
                if (!key || !s.hasOwnProperty(key)) return s;

                if (value !== null && (typeof(value)==='object')) {
                    if (Array.isArray(value)) return { [key]: [...value] }
                    else return { [key]: { ...value } }
                };

                dashboardUpdated.emit('dashboard', { selectedTab:s.selectedTab, [key]:value });

                return { [key]: value };
            }),

        getDashboard: () => {
            return { ...get() };
        },

        hydrateFromData: (data) =>
            set(s => {
                if (!data) return s;

                return {
                    selectedTab: data.selectedTab ?? null,
                    selectedPanel: data.selectedPanel ?? null,
                    addingPanel: null,
                    pan: data.pan ?? { x:0, y:0 },
                    zoom: 1.0,
                    useGridSnap: data.useGridSnap ?? true,

                    hydrated:true
                }
            })
    })
);