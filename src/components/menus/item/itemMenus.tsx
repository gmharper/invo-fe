import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";

import ItemSelectorMenu from "./itemSelectorMenu";
import ItemTypesMenu from "./itemTypesMenu";
import ItemOptionsMenu from "./itemOptionsMenu";
import ItemInfoModal from "./itemInfoModal";
import ItemByTypeMenu from "./itemByTypeMenu";

import ItemNewDataTabMenu from "./itemNewDataTabMenu";
import {
    ItemCreateDataMenu,
    ItemUploadDataMenu
} from "./itemCreateDataMenu";

const ItemMenus = memo(function ItemMenus() {
    const itemSelectorMenu = useMenu('bottom-start', 5);
    const itemTypesMenu = useMenu('bottom-start', 5);
    const itemOptionsMenu = useMenu('bottom-start', 5);
    const itemInfoModal = useMenu('bottom');
    const itemByTypeMenu = useMenu('bottom-start');

    const itemNewDataTabMenu = useMenu('bottom-start');
    const itemCreateDataMenu = useMenu('right-start');
    const itemUploadDataMenu = useMenu('right-start');

    return (
        <>
            <FloatingPortal>
                <ItemSelectorMenu menu={itemSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemTypesMenu menu={itemTypesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemOptionsMenu menu={itemOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemInfoModal menu={itemInfoModal} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemByTypeMenu menu={itemByTypeMenu} />
            </FloatingPortal>

            { /* ITEM DATA */ }
            <FloatingPortal>
                <ItemNewDataTabMenu menu={itemNewDataTabMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemCreateDataMenu menu={itemCreateDataMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemUploadDataMenu menu={itemUploadDataMenu} />
            </FloatingPortal>
        </>
    )
});

export default ItemMenus;