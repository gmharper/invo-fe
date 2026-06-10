import { memo } from "react";
import { useMenu } from '@/scripts/hooks';
import { Z } from "@/tools";

// COMPONENTS
import { 
    InventoryOptionsMenu, 
    SlotOptionsMenu, 
    SortByMenu, 
    ItemOptionsMenu 
} from './menus';

import { FloatingPortal } from "@floating-ui/react";

const InventoryMenus = memo(function InventoryMenus():React.JSX.Element {
    const inventoryOptionsMenu = useMenu('bottom-start');
    const slotOptionsMenu = useMenu('bottom-start');
    const sortByMenu = useMenu('right-start');
    const itemOptionsMenu = useMenu('bottom-end');

    return (
        <div
            id='inventory_menus'
            style={{
                position: 'absolute',
                backgroundColor: 'transparent',
                pointerEvents: 'none',
                zIndex: Z['menus_layer']
            }}
        >
            { /* MENUS */ }
            <FloatingPortal>
                <InventoryOptionsMenu menu={inventoryOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <SlotOptionsMenu menu={slotOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <SortByMenu menu={sortByMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemOptionsMenu menu={itemOptionsMenu} />
            </FloatingPortal>
        </div>
    )
});

export default InventoryMenus;