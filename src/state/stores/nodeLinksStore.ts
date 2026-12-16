import { create } from 'zustand';
import { z } from 'zod';

import { generateId } from '@/schema/generateId';
import { linkCreated, linkDeleted, createField } from "../signals";

const StoredLinkSchema = z.object({
    _id: z.string(),
    nodeFrom: z.string().nullable(),
    nodeTo: z.string().nullable(),
    idxFrom: z.number().min(0).nullable(),
    idxTo: z.number().min(0).nullable(),
    socketFrom: z.string().nullable(),
    socketTo: z.string().nullable(),
    socketTypeFrom: z.string().nullable(),
    socketTypeTo: z.string().nullable()
});
export type StoredLink = z.infer<typeof StoredLinkSchema>;

const LinkingOutcomeSchema = z.object({
    outcome: z.string(),
    reason: z.string().optional(),
    id: z.string().optional(),
    nodeFrom: z.string().nullable().optional(),
    nodeTo: z.string().nullable().optional(),
    socketFrom: z.string().nullable().optional(),
    socketTo: z.string().nullable().optional()
});
export type LinkingOutcome = z.infer<typeof LinkingOutcomeSchema>;

const LinkPropsSchema = z.object({
    nodeFrom:z.string().nullable(), idxFrom:z.number().nullable(), socketFrom:z.string().nullable(), inputTypeFrom:z.number().nullable(), socketTypeFrom:z.string().nullable(),
    nodeTo:z.string().nullable(), idxTo:z.number().nullable(), socketTo:z.string().nullable(), inputTypeTo:z.number().nullable(), socketTypeTo:z.string().nullable()
});
type LinkProps = z.infer<typeof LinkPropsSchema>;

export interface LinksState {
    initialLoad: boolean,
    hydrated: boolean,

    links: Map<string, StoredLink>, // Link type needs to be persisted
    linkIds: Set<string>,
    linking: boolean,
    linkProps: LinkProps,

    hasLink: (id:string) => boolean,
    getLink: (id:string) => StoredLink|null|undefined,
    socketOver: (nodeId:string, idx:number, socketId:string, inputType:number, socketType:string) => void,
    socketOut: () => void,
    startLink: (nodeId:string, idx:number, socketId:string, inputType:number, socketType:string) => void,
    endLink: () => void,
    commitLink: () => LinkingOutcome,
    deleteLink: (id:string) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    links: new Map<string, StoredLink>([]),
    linkIds: new Set<string>(),
    linking: false,
    linkProps: {
        nodeFrom:null, idxFrom:null, socketFrom:null, inputTypeFrom:null, socketTypeFrom:null,
        nodeTo:null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null
    }
};

export const useLinksStore = create<LinksState>() (
    (set, get) => ({
        ...initialState,
        hydrated: false,

        hasLink: (id) => {
            if (!id || !get().links.has(id)) return false;
            return Boolean(get().links.has(id));
        },
        
        getLink: (id) => {
            if (!id || !get().links.has(id)) return null;
            return get().links.get(id);
        },

        socketOver: (nodeId, idx, socketId, inputType, socketType) => 
            set((s) => { 
                if (!nodeId || idx===null || !socketId || inputType===null || !socketType) return s;

                return { 
                    linkProps: { 
                        ...s.linkProps, 
                        nodeTo:nodeId, idxTo:idx, socketTo:socketId, inputTypeTo:inputType, socketTypeTo:socketType 
                    }
                };
            }),

        socketOut: () =>
            set((s) => {
                return {
                    linkProps: { ...s.linkProps,
                        nodeTo:null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null 
                    }
                }
            }),

        startLink: (nodeId, idx, socketId, inputType, socketType) =>
            set((s) => { 
                if (!nodeId || idx===null || !socketId || inputType===null || !socketType) return s;

                return { 
                    linking: true, linkProps: { 
                    nodeFrom:nodeId, idxFrom:idx, socketFrom:socketId, inputTypeFrom:inputType, socketTypeFrom:socketType, 
                    nodeTo:null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null
                }};
            }),

        endLink: () => {
            return { 
                    linking: false, linkProps: { 
                    nodeFrom:null, idxFrom:null, socketFrom:null, inputTypeFrom:null, socketTypeFrom:null,
                    nodeTo: null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null 
                }
            }
        },

        commitLink: () => {
            const linkId:string = generateId();

            if (!get().linkProps) return { outcome: 'fail', reason:'linkProps broken'};
            const linkProps = get().linkProps;

            const linkPropsParse = LinkPropsSchema.safeParse(linkProps);
            if (!linkPropsParse.success) return { outcome: 'fail', reason: 'linkProps broken' };

            const { 
                nodeFrom, idxFrom, socketFrom, inputTypeFrom, socketTypeFrom,
                nodeTo, idxTo, socketTo, inputTypeTo, socketTypeTo
            }:LinkProps = linkProps;

            set(() => ({
                linking: false,
                linkProps: {
                    nodeFrom:null, idxFrom:null, socketFrom:null, inputTypeFrom:null, socketTypeFrom:null,
                    nodeTo:null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null
                }
            }));

            if (!nodeFrom || !socketFrom || inputTypeFrom===null || !socketTypeFrom || !idxFrom===null) return { outcome:'fail', reason: 'missing linkProps: socketFrom' };
            if (!nodeTo || !socketTo || inputTypeTo===null || !socketTypeTo || !idxTo===null) return { outcome:'fail', reason: 'missing linkProps: socketTo' };

            if (nodeFrom === nodeTo) return { outcome: 'fail', reason:"Cannot link to the same node."};
            if (socketFrom === socketTo) return { outcome:'fail', reason:"Cannot link to the same socket." };
            if (inputTypeFrom === 0) return { outcome:'fail', reason:"From socket is not an output."};
            if (inputTypeTo === 1) return { outcome:'fail', reason:"To socket is not an input." };

            const newLink:StoredLink = { 
                _id:linkId, 
                nodeFrom, idxFrom, socketFrom, socketTypeFrom,
                nodeTo, idxTo, socketTo, socketTypeTo
            };
            
            // Need to create a new field
            if (socketTypeFrom==='blank') {
                if (socketTypeTo==='blank') return { outcome:'fail', reason:"Can't link two blank sockets" };
                if (newLink.idxFrom === null) return { outcome:'fail', reason:"No idxFrom" };

                newLink.idxFrom = newLink.idxFrom + 1;
                // instead of incrementing index we need to get the last index
                newLink.socketTypeFrom = socketTypeTo;
                newLink.socketFrom = crypto.randomUUID();
                createField.emit(linkId, newLink, 'output');
            };
            
            // Need to create a new field
            if (socketTypeTo==='blank') {
                if (socketTypeFrom==='blank') return { outcome:'fail', reason:"Can't link two blank sockets" };
                if (newLink.idxTo===null) return { outcome:'fail', reason:"No idxTo" };

                newLink.idxTo = newLink.idxTo + 1;
                // instead of incrementing index we need to get the last index
                newLink.socketTypeTo = socketTypeFrom;
                newLink.socketTo = crypto.randomUUID();
                createField.emit(linkId, newLink, 'input');
            };
            
            if (newLink.socketTypeFrom !== newLink.socketTypeTo && (newLink.socketTypeTo !== 'any') && (newLink.socketTypeFrom !=='any')) return { outcome:'fail', reason:"Sockets do not share a common type." };
            // need to check if link with the same two connecting sockets already exists somehow
            
            set((s) => {
                const linkIds = new Set(s.linkIds);

                s.links.set(linkId, newLink);
                linkIds.add(linkId);
                
                return { linkIds };
            });

            linkCreated.emit(linkId, newLink);

            return { outcome:'success', id:linkId, nodeFrom, nodeTo, socketFrom, socketTo };
        },

        deleteLink: (id) =>
            set(s => {
                if (!id || !s.links.has(id)) return s;

                const link = s.links.get(id);
                const linkIds = new Set(s.linkIds);

                s.links.delete(id);
                linkIds.delete(id)

                if (link) linkDeleted.emit(id, {...link});

                return { linkIds };
            }),

        hydrateFromData: (data:any) => 
            {
                return {
                    initialLoad: true,
                    links: new Map(data.links),
                    linkIds: new Set(data.linkIds),

                    hydrated: true
                };
            },

        reset: () => {
            set(initialState);
        }
    }), 
);