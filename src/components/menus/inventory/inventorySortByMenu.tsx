import { memo } from "react";

import { Menu } from "@/components/style";

const InventorySortByMenu = memo(function InventorySortByMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'inventorySortBy'} menu={menu} >

        </Menu>
    )
});

export default InventorySortByMenu;