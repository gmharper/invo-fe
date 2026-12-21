import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

import { defaultFavourites, type UserFavourites, StoredUserSchema, type StoredUser, defaultUser } from "@/schema/user/userSchema";
import { userUpdated, userUpdatedDebounced } from "../signals";
export { StoredUserSchema, type StoredUser }

type UserState = StoredUser & {
    hydrated: boolean,
    startup: boolean,

    setProperty: (key:keyof StoredUser, value:any) => void,
    addDashboardTab: (id:string) => void,
    deleteDashboardTab: (id:string) => void,

    setFavourites: (type:keyof UserFavourites, value:any) => void,
    getUser: () => StoredUser,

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

                    userUpdatedDebounced.emit('user', { _id:s._id, [key]:value });

                    return { [key]:value };
                })
            },

            addDashboardTab: (id) => {
                set(s => {
                    if (!id || !s.dashboardTabs) return s;
                    const next = new Set(s.dashboardTabs);

                    next.add(id);

                    userUpdated.emit('user', { _id:s._id, dashboardTabs:next });

                    return { dashboardTabs:next };
                })
            },

            deleteDashboardTab: (id) => {
                set(s => {
                    if (!id) return s;
                    const next = new Set(s.dashboardTabs)

                    next.delete(id);

                    userUpdated.emit('user', { _id:s._id, dashboardTabs:next });

                    return { dashboardTabs:next };
                })
            },

            setFavourites: (type, value) => {
                set(s => {
                    if (!s.favourites) return { favourites:defaultFavourites };

                    if (!type || !s.favourites.hasOwnProperty(type)) return s;

                    const next:UserFavourites = { ...s.favourites };
                    if (!next[type]) return s;
                    next[type] = new Set(next[type]);

                    if (next[type].has(value)) next[type].delete(value);
                    else next[type].add(value);

                    userUpdated.emit('user', { _id:s._id, favourites:next });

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

            getUser: () => {
                const user = { ...get() };

                return user;
            },

            reset: () => {
                    return { ...defaultUser, hydrated:false };
            }
        })
    )
);