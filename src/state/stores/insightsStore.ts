import { create } from "zustand";
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';
import { insightCreated } from "../signals";
import { ObjectIdSchema } from "@/schema/z";
import { generateId } from "@/schema/generateId";

const InsightPanelSchema = z.object({
    selectedItem: z.string().nullable().optional(),
    path: z.array(z.string()).optional(),
    graphType: z.string().nullable().optional()
});
export type InsightPanel = z.infer<typeof InsightPanelSchema>;

const defaultInsightPanel = {
    selectedItem: null,
    path: [],
    graphType: null
};

const StoredInsightSchema = z.object({
    _id: ObjectIdSchema.optional(),
    view: z.number().min(0).max(1).optional(),
    panels: z.array(InsightPanelSchema).optional()
});
export type StoredInsight = z.infer<typeof StoredInsightSchema>;

export const defaultInsight = {
    _id: generateId(),
    view: 0,
    panels: []
};

type InsightsState = {
    hydrated: boolean,
    insights: Map<string, StoredInsight>,
    insightsIds: Set<string>,

    createEmptyInsight: (insight?:any) => void,
    addInsight: (id:string, insight:any) => void,
    deleteInsight: (id:string) => void,
    setInsight: (id:string, value:any) => void,
    setPanel: (id:string, idx:number, panel:any) => void,
    clearPanel: (id:string, idx:number) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};


export const defaultInsightsState = {
    insights: new Map(),
    insightsIds: new Set([]),
};

export const useInsightsStore = create<InsightsState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...defaultInsightsState,
            hydrated: false,

            createEmptyInsight: (insight) => {
                set(s => {
                    if (!insight.hasOwnProperty("_id") || !insight._id) return s;
                    const useInsight = insight ?? {};

                    const next = new Map(s.insights);
                    const insightsIds = new Set(s.insightsIds);

                    const newInsight = { ...defaultInsight, ...useInsight };

                    const _id:string = insight._id;
                    next.set(_id, newInsight);
                    insightsIds.add(_id);

                    insightCreated.emit(_id, newInsight);

                    return { workflows:next, insightsIds };
                })
            },

            addInsight: (id, insight) =>
                set(s => {
                    if (!id || !insight) return s;

                    const next = new Map(s.insights);
                    const ids = new Set(s.insightsIds);

                    const parsed = StoredInsightSchema.parse(insight);

                    next.set(id, parsed);
                    ids.add(id);

                    insightCreated.emit(id, insight);

                    return { insights:next, insightsIds:ids };
                }),
            
            deleteInsight: (id) =>
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.insights);
                    const ids = new Set(s.insightsIds);

                    next.delete(id);
                    ids.delete(id);

                    return { insights:next, insightsIds:ids };
                }),

            setInsight: (id, value) =>
                set(s => {
                    if (!id || !value) return s;
                    if (!s.insights.has(id)) return s;

                    const next = new Map(s.insights);

                    const Insight = { ...next.get(id) };
                    if (!Insight) return s;

                    next.set(id, { ...Insight, ...value });

                    return { insights:next };
                }),
            
            setPanel: (id, idx, value) =>
                set(s => {
                    if (!id || idx < 0 || idx===null || idx===undefined || !value) return s;
                    if (!s.insights.has(id)) return s;

                    const next = new Map(s.insights);

                    const Insight = { ...next.get(id) };
                    if (!Insight || !Insight.panels) return s;
                    if (idx >= Insight.panels.length) return s;

                    const Panel = Insight.panels[idx];
                    Insight.panels[idx] = { ...Panel, ...value };
                    next.set(id, Insight);

                    return { insights:next };
                }),
            
            clearPanel: (id, idx) =>
                set(s => {
                    if (!id || idx < 0 || idx===null || idx===undefined) return s;
                    if (!s.insights.has(id)) return s;

                    const next = new Map(s.insights);

                    const Insight = { ...next.get(id) };
                    if (!Insight || !Insight.panels) return s;
                    if (idx >= Insight.panels.length) return s;

                    Insight.panels[idx] = { ...defaultInsightPanel };
                    next.set(id, Insight);

                    return { insights:next };
                }),

            hydrateFromData: (data) => 
                set({
                    insights: new Map(data.insights ?? []),
                    insightsIds: new Set(data.insightsIds ?? []),

                    hydrated: true
                }),

            reset: () => {
                set(defaultInsightsState);
            }
        })
    )
);