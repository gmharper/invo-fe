import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

type UserState = {
    username:string,
    name:string,
    email:string|null,
    phone:string|null

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    username:'gmharper',
    name:'gmharper',
    email:'georgemichaelharper@gmail.com',
    phone: null
};

export const useUserStore = create<UserState>() (
    subscribeWithSelector(
        persist((set, get) => ({
            ...initialState,

            hydrateFromData: () => {},
            reset: () => {
                set(initialState)
                useUserStore.persist.clearStorage()
            }
        }), 
            { name: 'user-store' }
        )
    )
);