import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface pos {
    x:number,
    y:number
};

export type menu = {
    open:boolean;
    el:HTMLElement|null;
    isEmpty?:boolean
};

const menus:Record<string, menu> = {
    'inventoryOptions': { open:false, el:null },
    'slotOptions': { open:false, el:null, isEmpty:false },
    'itemOptions': { open:false, el:null },
    'canvasContext': { open:false, el:null },
    'nodeContext': {open:false, el:null },
    'addNode': { open:false, el:null },
    'addNodeSubmenu': { open:false, el:null },
    'mathNodes': { open:false, el:null },
    'workflowsManager': { open:false, el:null },
    'nodesManager': { open:false, el:null },
    'inventorySelector': { open:false, el:null },
    'itemSelector': { open:false, el:null }
};

interface MenusState {
    registry:Map<string, () => void>,

    menus:Record<string, menu>,

    openMenu: (menu:string, el:HTMLElement) => void,
    closeMenu: (menu:string) => void,
    toggleMenu: (menu:string, el:HTMLElement) => void,

    register: (id:string, closeFn: () => void) => void,
    unregister: (id:string) => void,

    closeAll: () => void,
    isAnyMenuOpen: (state:any) => boolean,

    reset: () => void
};

const initialState:any = {
    menus: menus,
    registry: new Map(),
};

export const useMenusStore = create<MenusState>() (
    (set, get) => ({
        ...initialState,

        openMenu: (menu, el) =>
            set(s => {
                if (!menu || !el) return s;
                if (!Object.keys(s.menus).includes(menu)) return s;

                s.menus[menu] = { open:true, el };

                return {};
            }),

        closeMenu: (menu) =>
            set(s => {
                if (!menu) return s;
                if (!Object.keys(s.menus).includes(menu)) return s;

                s.menus[menu] = { open:false, el:null };

                return {};
            }),

        toggleMenu: (menu, el) =>
            set(s => {
                if (!menu || !el) return s;

                const Menu = s.menus[menu];
                if (!Menu) return s;

                const Open:boolean = Menu.open;

                s.menus[menu] = { ...Menu, open:!Open, el };

                return {};
            }),
        
        register(id, closeFn) {
            set(s => { 
                const next = new Map(s.registry);
                next.set(id, closeFn);
                return { registry: next };
            });
        },
    
        unregister(id) {
            set(s => { 
                const next = new Map(s.registry);
                next.delete(id);
                return { registry: next };
            });
        },
    
        closeAll() {
            set(s => {
                Object.keys(s.menus).forEach((menu:string) => {
                    s.menus[menu] = { open:false, el:null };
                });
    
                for (const [id, close] of s.registry) {
                    close();
                    s.unregister(id)
                };
    
                return { };
            });
        },
    
        isAnyMenuOpen: (s) =>
            Object.keys(s.menus).some((menu:string) => {
                return s.menus[menu].open;
            }),
    
        reset: () => {
            set(initialState)
            useMenusStore.persist.clearStorage()  
        }
    })
);