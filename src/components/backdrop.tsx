import { FloatingPortal } from "@floating-ui/react";
import { memo } from "react";

import { Z } from "@/tools";
import { useMenusStore } from "@/state";

const { closeAll } = useMenusStore.getState();

const Backdrop = memo(function Backdrop() {
    const isAnyMenuOpen:boolean = useMenusStore(s => s.isAnyMenuOpen(s));
    console.log('isAnyMenuOpen ->', isAnyMenuOpen);

    return (
        <FloatingPortal>
            <div id='backdrop'
                className='backdrop '
                style={{
                    position: 'absolute',
                    inset: '0px',
                    backgroundColor: 'transparent',
                    visibility: isAnyMenuOpen? 'visible' : 'hidden',
                    zIndex: Z['backdrop']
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
});

export default Backdrop;