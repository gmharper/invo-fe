import z from "zod";
import { create } from "zustand";
import { panelCreated, panelDeleted, panelUpdated } from "../signals";

interface pos {
    x:number,
    y:number
};

// to_do: replace this with the schema from the schema file.
export const DashboardPanelSchema = z.object({
    _id: z.string(),
    name: z.string().optional(),
    panel_type: z.string().optional(),
    position: z.object({ x:z.number(), y:z.number() }).optional(),
    width: z.number().optional(),
    height: z.number().optional()
});
export type DashboardPanel = z.infer<typeof DashboardPanelSchema>;

interface PanelsState {
    hydrated:boolean,

    panels:Map<string, DashboardPanel>,
    panelIds:Set<string>,
    panelPositions:Map<string, pos>,

    addPanel: (id:string, panel:any, pos:pos) => void,
    deletePanel: (id:string) => void,
    setPanel: (id:string, panel:any) => void,

    getPosition: (id:string) => pos|undefined,
    setPosition: (id:string, pos:pos) => void,

    hydrateFromData: (data:any) => void
};

const initialState = {
    panels: new Map(),
    panelIds: new Set([]),
    panelPositions: new Map(),
};

export const useDashboardPanelsStore = create<PanelsState>() (
    (set, get) => ({
        hydrated: false,
        ...initialState,

        addPanel: (id, panel, pos) => {
            set(s => {
                if (!id || !panel) return s;

                const next = new Map(s.panels);
                const panelIds = new Set(s.panelIds);
                const panelPositions = new Map(s.panelPositions);

                next.set(id, panel);
                panelIds.add(id);
                panelPositions.set(id, pos);

                panelCreated.emit(id, {...panel} );

                return { panels:next, panelIds, panelPositions };
            })
        },

        deletePanel: (id) => {
            set(s => {
                if (!id) return s;

                const next = new Map(s.panels);
                const panelIds = new Set(s.panelIds);
                const panelPositions = new Map(s.panelPositions);

                next.delete(id);
                panelIds.delete(id);
                panelPositions.delete(id);

                panelDeleted.emit(id, null);

                return { panels:next, panelIds };
            })
        },

        setPanel: (id, panel) =>
            set(s => {
                if (!id || !s.panels.has(id) || !panel) return s;

                const next = new Map(s.panels);

                const Panel = next.get(id);
                if (!Panel) return s;

                next.set(id, { ...Panel, ...panel});

                panelUpdated.emit(id, { ...panel });

                return { panels:next };
            }),

        getPosition: (id) => get().panelPositions.get(id),

        setPosition: (id, pos) =>
            set(s => {
                if (!id || !s.panels.has(id) || !pos) return s;

                const panelPositions = new Map(s.panelPositions);
                panelPositions.set(id, pos);

                return { panelPositions };
            }),

        hydrateFromData: (data) =>
            set(s => {
                if (!data) return s;

                return {
                    panels: new Map(data.panels) ?? s.panels,
                    panelIds: new Set(data.panelIds) ?? s.panelIds,
                    panelPositions: new Map(data.panelPositions) ?? s.panelPositions,

                    hydrated:true
                }
            })
    })
);