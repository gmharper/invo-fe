import { create } from 'zustand';
import { z } from 'zod';

import { type Socket } from '@/classes/ClassNode';

import { linkCreated, linkUpdated, linkUpdatedDebounced, linkDeleted } from './signals';

const StoredLinkSchema = z.object({
    id: z.string(),
    nodeFrom: z.string().nullable(),
    nodeTo: z.string().nullable(),
    idxFrom: z.number().min(0).nullable(),
    idxTo: z.number().nullable(),
    socketFrom: z.string().nullable(),
    socketTo: z.string().nullable(),
    socketTypeFrom: z.string().nullable(),
    socketTypeTo: z.string().nullable()
});
export type StoredLink = z.infer<typeof StoredLinkSchema>;

const LinkingOutcomeSchema = z.object({
    outcome: z.string(),
    reason: z.string().optional(),
    id: z.string(),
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

                console.log(nodeId, idx, socketId, inputType, socketType)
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

                console.log('starting new link');

                return { 
                    linking: true, linkProps: { 
                    nodeFrom:nodeId, idxFrom:idx, socketFrom:socketId, inputTypeFrom:inputType, socketTypeFrom:socketType, 
                    nodeTo:null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null
                }};
            }),

        endLink: () => {
            set((s) => {
                return { 
                    linking: false, linkProps: { 
                    nodeFrom:null, idxFrom:null, socketFrom:null, inputTypeFrom:null, socketTypeFrom:null,
                    nodeTo: null, idxTo:null, socketTo:null, inputTypeTo:null, socketTypeTo:null 
                }}
            })
        },

        commitLink: () => {
            const linkId:string = String(crypto.randomUUID());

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

            if (!nodeFrom || !socketFrom || inputTypeFrom===null || !socketTypeFrom) return { outcome:'fail', reason: 'missing linkProps: socketFrom' };
            if (!nodeTo || !socketTo || inputTypeTo===null || !socketTypeTo) return { outcome:'fail', reason: 'missing linkProps: socketTo' };

            if (nodeFrom === nodeTo) return { outcome: 'fail', reason:"Cannot link to the same node."};
            if (socketFrom === socketTo) return { outcome:'fail', reason:"Cannot link to the same socket." };
            if (inputTypeFrom === 0) return { outcome:'fail', reason:"From socket is not an output."};
            if (inputTypeTo === 1) return { outcome:'fail', reason:"To socket is not an input." };
            if (socketTypeFrom !== socketTypeTo && (socketTypeTo !== 'any')) return { outcome:'fail', reason:"Sockets do not share a common type." };
            // need to check if link with the same two connecting sockets already exists somehow

            const newLink:StoredLink = { id:linkId, 
                nodeFrom, idxFrom, socketFrom, socketTypeFrom,
                nodeTo, idxTo, socketTo, socketTypeTo
            };
            
            set((s) => {
                const linkIds = new Set(s.linkIds);

                s.links.set(linkId, newLink);
                linkIds.add(linkId);
                
                return { linkIds };
            });

            console.log('link created!')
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

                console.log('link deleted');
                if (link) linkDeleted.emit(id, {...link});

                return { linkIds };
            }),

        hydrateFromData: (data:any) => 
            set(s => {
                return {
                    initialLoad: true,
                    links: new Map(data.links),
                    linkIds: new Set(data.linkIds)
                };
            }),

        reset: () => {
            set(initialState);
        }
    }), 
);