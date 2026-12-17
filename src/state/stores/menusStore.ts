import { create } from 'zustand';

import { type Menu, menus } from "../menus";

const hoverable_menus = new Map(Object.entries({
    'calendar':             { open:false, el:null },
    'miniInventory':        { open:false, el:null },
}));

interface MenusState {
    hydrated:boolean,

    registry:Map<string, () => void>,

    menus:Map<string, Menu>,
    hoverableMenus:Map<string, Menu>,

    openMenu: (menuId:string, menu:Menu) => void,
    closeMenu: (menuId:string) => void,
    toggleMenu: (menuId:string, menu:Menu) => void,

    register: (id:string, closeFn: () => void) => void,
    unregister: (id:string) => void,

    closeAll: () => void,
    isAnyMenuOpen: (state:any) => boolean,

    getMenus: () => Map<string, Menu>,

    reset: () => void
};

const initialState:any = {
    menus: menus,
    hoverableMenus: hoverable_menus,
    registry: new Map(),
};

export const useMenusStore = create<MenusState>() (
    (set, get) => ({
        ...initialState,
        hydrated: false,

        openMenu: (menuId, menu) =>
            set(s => {
                if (!menuId || !menu) return s;

                if (s.menus.has(menuId)) {
                    const next = new Map(s.menus);
    
                    const Menu = s.menus.get(menuId);
                    next.set(menuId, { ...Menu, ...menu })
    
                    return { menus:next };
                }

                else if (s.hoverableMenus.has(menuId)) {
                    const next = new Map(s.hoverableMenus);
                    
                    const Menu = s.hoverableMenus.get(menuId);
                    next.set(menuId, { ...Menu, ...menu });

                    return { hoverableMenus:next };
                };

                return {};
            }),

        closeMenu: (menuId) =>
            set(s => {
                if (!menuId) return s;

                if (Object.keys(s.menus).includes(menuId)) {
                    const next = new Map(s.menus);

                    const Menu = s.menus.get(menuId);
                    s.menus.set(menuId, { ...Menu, open:false, el:null, id:null });

                    return { menus:next };
                }

                else if (Object.keys(s.hoverableMenus).includes(menuId)) {
                    const next = new Map(s.hoverableMenus);

                    const Menu = s.hoverableMenus.get(menuId);
                    s.hoverableMenus.set(menuId, { ...Menu, open:false, el:null, id:null });

                    return { hoverableMenus:next };
                };

                return {};
            }),

        toggleMenu: (menuId, menu) =>
            set(s => {
                if (!menuId) return s;

                if (s.menus.has(menuId)) {
                    const next = new Map(s.menus);
                    
                    const Menu = next.get(menuId);
                    if (!Menu) return s;
    
                    next.set(menuId, { ...Menu, ...menu, open:!Menu.open });

                    return { menus:next };
                }

                else if (Object.keys(s.hoverableMenus).includes(menuId)) {
                    const next = new Map(s.hoverableMenus);

                    const Menu = next.get(menuId);
                    if (!Menu) return s;
    
                    next.set(menuId, { ...Menu, ...menu, open:!Menu.open });

                    return { hoverableMenus:next };
                };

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
                const nextMenus = new Map(s.menus);
                const nextHoverables = new Map(s.hoverableMenus);

                [...nextMenus].forEach(([key, _menu]) => {
                    const Menu = s.menus.get(key);

                    nextMenus.set(key, { ...Menu, open:false, el:null });
                });

                [...s.hoverableMenus].forEach(([key, _menu]) => {
                    const Menu = s.hoverableMenus.get(key);

                    nextMenus.set(key, { ...Menu, open:false, el:null });
                });
    
                for (const [id, close] of s.registry) {
                    close();
                    s.unregister(id)
                };
    
                return { menus:nextMenus, hoverableMenus:nextHoverables };
            });
        },
    
        isAnyMenuOpen: (s) =>
            [...s.menus].some(([_key, menu]) => {
                return Boolean(menu.open && (menu.type !== 'hover') && (!menu.keepOpen));
            }),
        
        getMenus: () => {
            return get().menus;
        },
    
        reset: () => {
            set(initialState);
        }
    })
);