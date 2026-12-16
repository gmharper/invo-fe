import { memo } from "react";
import { Z } from "@/tools";
import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";
import { BrowseFilterMenu, BrowseOptionsMenu } from "./menus";

// STATE
import { useMenusStore } from "@/state";
const { closeAll } = useMenusStore.getState();

const BrowseMenus = memo(function BrowseMenus() {
    const filterMenu = useMenu('bottom-end', 5);
    const optionsMenu = useMenu('bottom-end', 5);
    
    return (
        <div
            id='browse_menus'
            style={{
                position: 'absolute',
                backgroundColor: 'transparent',
                pointerEvents: 'none',
                zIndex: Z['menus_layer']
            }}
        >
            <FloatingPortal>
                <BrowseFilterMenu menu={filterMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <BrowseOptionsMenu menu={optionsMenu} />
            </FloatingPortal>
        </div>
    )
});

export default BrowseMenus;