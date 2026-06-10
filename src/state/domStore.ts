import { create } from "zustand";
import { persist, subscribeWithSelector } from "zustand/middleware";


// THIS STORE IS ONLY USED TO STORE ELEMENT REFERENCES
// AS THESE CANNOT BE PERSISTED EASILY THEY ARE NOT WRITTEN TO INDEXEDDB
// EACH ELEMENT IS REGISTERED WHEN ITS COMPONENT FIRST MOUNTS
type DomState = {
    nodes: Map<string, Element|null>,
    sockets: Map<string, Element|null>,
    links: Map<string, Element|null>,

    registerNode: (id:string, el:HTMLElement|null) => void,
    registerSocket: (id:string, el:HTMLElement|null) => void,
    registerLink: (id:string, el:SVGPathElement|null) => void,

    getNode: (id:string) => Element|null,
    getSocket: (id:string) => Element|null,
    getLink: (id:string) => Element|null,

    reset: () => void
};

export const useDomStore = create<DomState>() (
    subscribeWithSelector(
        (set, get) => ({
            nodes: new Map([]),
            sockets: new Map([]),
            links: new Map([]),

            registerNode: (id, el) =>
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.nodes);
                    if (!next) return s;

                    if (!el) next.delete(id);
                    else next.set(id, el);

                    return { nodes: next };
                }),

            registerSocket: (id, el) =>
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.sockets);
                    if (!next) return s;

                    if (!el) next.delete(id);
                    else next.set(id, el);

                    return { sockets: next };
                }),

            registerLink: (id, el) =>
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.links);

                    if (!el) next.delete(id);
                    else next.set(id, el);

                    return { links: next };
                }),

            getNode: id => get().nodes.get(id) ?? null,

            getSocket: id => get().sockets.get(id) ?? null,

            getLink: id => get().sockets.get(id) ?? null,

            reset: () => {}
        })
    )
);