import { memo } from "react";

import { Bars3Icon } from "@heroicons/react/24/outline";

import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

import { navbarStyling, navbarButton } from ".";

const OpenSidebarButton = memo(function OpenSidebarButton() {
    return (
        <div className={navbarStyling +navbarButton}
            onClick={(e:any) => {
                e.stopPropagation();
                const open:boolean|undefined = useUIStore.getState().sidebarPanel?.expanded;

                setProperty('sidebarPanel', { open:!open });
                setProperty('filebarPanel', { open:!open });
            }}
            onDoubleClick={(e:any) => { e.preventDefault(); }}
            onContextMenu={(e:any) => { e.preventDefault(); }}
        >
            <Bars3Icon className='icon flex w-full h-full' />
        </div>
    )
});

export default OpenSidebarButton;