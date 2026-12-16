import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

import { type StoredUser } from '@/schema/user/userSchema';

type UsersState = {
    hydrated: boolean,
    startup: boolean,

    users:Map<string, StoredUser>
    userIds:Set<string>,

    addUser:(id:string, user:StoredUser) => void,
    setUser:(id:string, user:any) => void,
    deleteUser:(id:string) => void,

    setUserFavourites:(id:string, type:string, value:string) => void,

    getFilteredUsers:(search:string) => Array<[string, any]>,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

// IDEALLY ONLY THE USER PARTIALS WILL BE STORED BECAUSE WE DON'T WANT TO STORE PRIVATE/UNECCESSARY INFO LOCALLY
// BUT WILL STORE THE WHOLE USERS OBJECT TEMPORARILY
const initialState = {
    users: new Map(),
    userIds: new Set<string>([]),
};

export const useUsersStore = create<UsersState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,
            startup: false,

            addUser: (id, user) => {
                set(s => {
                    if (!id || !user) return s;

                    const next = new Map(s.users);
                    if (!next) return s;

                    const ids = new Set(s.userIds);

                    next.set(id, user);
                    ids.add(id);

                    return { users:next, userIds:ids };
                })
            },

            setUser: (id, user) => {
                set(s => {
                    console.log(id, user)
                    if (!id || !user) return s;
                    
                    const next = new Map(s.users);
                    if (!next || !next.has(id)) return s;
                    
                    next.set(id, { ...next.get(id), ...user });

                    return { users:next };
                })
            },

            deleteUser: (id) => {
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.users);
                    if (!next || !next.has(id)) return s;

                    const ids = new Set(s.userIds);

                    next.delete(id);
                    ids.delete(id);

                    return { users:next, userIds:ids };
                })
            },

            setUserFavourites: (id, type, value) => {
                set(s => {
                    if (!id || !type || !value) return s;

                    const next = new Map(s.users);
                    if (!next || !next.has(id)) return s;

                    const user = next.get(id);
                    if (!user) return s;
                    console.log(user);

                    const favourites:Record<string, Set<string>> = { ...user.favourites };
                    if (!favourites.hasOwnProperty(type)) return s;

                    if (favourites[type].has(value)) favourites[type].delete(value);
                    else favourites[type].add(value);

                    user.favourites = favourites;
                    
                    return { users:next };
                })
            },

            getFilteredUsers: (search) => {
                const users = [...get().users];

                return users.filter(([key, value]) => {
                    return (value.name?.includes(search));
                })
            },

            hydrateFromData: (data) => set({
                users: new Map(data.users),
                userIds: new Set(data.userIds),

                hydrated: true,
                startup: true
            }),
            reset: () => {
                set(initialState);
            }
        })
    )
);