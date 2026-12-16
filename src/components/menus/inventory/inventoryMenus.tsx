import { memo } from "react";

import { FloatingPortal } from "@floating-ui/react";

import InventorySelectorMenu from "./inventorySelectorMenu";
import InventoryTypesMenu from "./inventoryTypesMenu";
import InventoryOptionsMenu from "./inventoryOptionsMenu";
import InventorySortByMenu from "./inventorySortByMenu";
import InventoryInfoModal from "./inventoryInfoModal";
import SlotOptionsMenu from "./slotOptionsMenu";

import { useMenu } from "@/scripts/hooks";

const InventoryMenus = memo(function InventoryMenus() {
    const inventorySelectorMenu = useMenu('bottom-start', 5);
    const inventoryTypesMenu = useMenu('bottom-start', 5);
    const inventoryOptionsMenu = useMenu('bottom-start', 5);
    const inventoryInfoModal = useMenu('bottom');
    const inventorySortByMenu = useMenu('bottom-start', 5);
    const slotOptionsMenu = useMenu('bottom-start', 5);

    return (
        <>
            <FloatingPortal>
                <InventorySelectorMenu menu={inventorySelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventoryTypesMenu menu={inventoryTypesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventoryOptionsMenu menu={inventoryOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventorySortByMenu menu={inventorySortByMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventoryInfoModal menu={inventoryInfoModal} />
            </FloatingPortal>

            <FloatingPortal>
                <SlotOptionsMenu menu={slotOptionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default InventoryMenus;