import { memo, useEffect } from "react";
import { Z } from "@/tools";

import { useMenusStore } from "@/state";

const bodyStyling = 'panel2 flex flex-row space-x-1 shadow-md shadow-black ';

const Menu = memo(function Menu({ id, menu, children=<></>, hoverable=false, isFloating=false, pointerEvents=true, styling='rounded-sm ring-1 ring-zinc-800' }:{ 
    id: string,
    menu: any,
    children?: React.JSX.Element,
    hoverable?: boolean,
    isFloating?:boolean,
    pointerEvents?:boolean
    styling?:string
}):React.JSX.Element {
    let menuState;

    if (hoverable) menuState = useMenusStore(s => s.hoverableMenus.get(id));
    else menuState = useMenusStore(s => s.menus.get(id));

    useEffect(() => {
        if (menuState && menu) {
            if (menuState.open) menu.openMenu(menuState.el);
            else menu.closeMenu(); 
        };
    }, [menuState?.open, menuState?.el]);

    if (!menu || !menuState) return <></>;

    return (
        <>
        { isFloating?
            <div className={bodyStyling +styling}
                style={{ 
                    visibility: 'hidden',
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: Z['canvas_menus'],
                    pointerEvents: hoverable? 'none' : pointerEvents? 'auto' : 'none'
                }}
                ref={menu.refs.setFloating}
                { ...menu.getFloatingProps() }
                onPointerDown={(e:any) => {
                    e.stopPropagation();
                }}
            >
                { children }
            </div>
            :
            <div className={bodyStyling +styling}
                style={{
                    visibility: 'hidden',
                    zIndex: Z['menus'],
                    pointerEvents: hoverable? 'none' : pointerEvents? 'auto' : 'none',
                    ...menu.floatingStyles
                }}
                ref={menu.refs.setFloating}
                { ...menu.getFloatingProps() }
                onPointerDown={(e:any) => {
                    e.stopPropagation();
                }}
            >
                { children }
            </div>
        }
        </>
    )
});

export default Menu;