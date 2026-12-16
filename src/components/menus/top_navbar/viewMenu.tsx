import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

const ViewMenu = memo(function ViewMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'topNavbarView'} menu={menu}>

        </Menu>
    )
});

export default ViewMenu;