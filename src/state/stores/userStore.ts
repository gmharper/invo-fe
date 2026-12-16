import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

import { defaultFavourites, StoredUserSchema, DashboardTabSchema, type StoredUser, defaultUser } from "@/schema/user/userSchema";
import { userUpdated } from "../signals";
import { generateId } from "@/schema/generateId";
export { StoredUserSchema, type StoredUser }

type UserState = StoredUser & {
    hydrated: boolean,
    startup: boolean,

    setProperty: (key:string, value:any) => void,
    addDashboardTab: (id:string) => void,
    deleteDashboardTab: (id:string) => void,

    setFavourites: (type:string, value:string) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

export const useUserStore = create<UserState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...defaultUser,
            hydrated: false,
            startup: false,

            setProperty: (key:string, value:any) => {
                set(s => {
                    if (!key || !s.hasOwnProperty(key)) return s;

                    return { [key]:value };
                })
            },

            addDashboardTab: (id) => {
                set(s => {
                    if (!id || !s.dashboardTabs) return;
                    const next = new Set(s.dashboardTabs);

                    next.add(id);

                    return { dashboardTabs:next };
                })
            },

            addBlankDashboardTab: () => {
                set(s => {
                    if (!s.dashboardTabs) return s;
                    const next = [...s.dashboardTabs];

                    const _id:string = generateId();
    
                    const lastIndex = next.length;
                    const newTab = {
                        _id,
                        name: `Tab ${lastIndex +1}`,
                        panels: [],
                        panelPositions: new Map(),
                        pan: { x:0, y:0 },
                        zoom: 1.0
                    }
                    next.push(newTab);

                    return { dashboardTabs:next };
                })
            },

            deleteDashboardTab: (id) => {
                set(s => {
                    if (!id) return s;
                    const next = new Set(s.dashboardTabs)

                    next.delete(id);

                    return { dashboardTabs:next };
                })
            },

            setFavourites: (type, value) => {
                set(s => {
                    if (!s.favourites) return { favourites:defaultFavourites };

                    if (!type || !s.favourites.hasOwnProperty(type)) return s;

                    const next:any = { ...s.favourites };
                    if (!next[type]) return s;
                    next[type] = new Set(next[type]);

                    if (next[type].has(value)) next[type].delete(value);
                    else next[type].add(value);

                    userUpdated.emit('user', { favourites:next });

                    return { favourites:next };
                })
            },

            hydrateFromData: (data) => {
                set(s => {
                    const dataParsed = StoredUserSchema.parse(data);

                    return { 
                        ...dataParsed, 
                        hydrated: true,
                        startup: true
                    };
                })
            },
            reset: () => {
                set(s => {
                    return { ...defaultUser, hydrated:false };
                })
            }
        })
    )
);