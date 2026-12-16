import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

const GoMenu = memo(function GoMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'topNavbarGo'} menu={menu}>

        </Menu>
    )
});

export default GoMenu;