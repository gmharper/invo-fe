import { Z } from "@/tools";

import { FloatingPortal } from "@floating-ui/react";

// STATE
import { useMenusStore } from "@/state";
const { closeAll } = useMenusStore.getState();

function MenusBackdrop() {
    const isAnyMenuOpen = useMenusStore(s => s.isAnyMenuOpen(s));

    return (
        <FloatingPortal>
            <div id='menus_backdrop'
                className='menu_backdrop'
                style={{
                    position: 'absolute',
                    inset: '0px',
                    backgroundColor: 'transparent',
                    visibility: isAnyMenuOpen? 'visible' : 'hidden',
                    zIndex: Z['menus_backdrop']
                }}
                onPointerDown={() => { 
                    closeAll()
                }}
                onContextMenu={(e:any) => {
                    e.preventDefault()
                    e.stopPropagation()
                    closeAll()
                }}
            />
        </FloatingPortal>
    )
};

export default MenusBackdrop;