import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

const MainMenu = memo(function MainMenu({ menu }:{ menu:any }) {
    const entries = {

    };

    return (
        <Menu id={'main'} menu={menu}>
            <MenuBasic entries={entries} width={'w-100 '} height={'min-h-200'} />
        </Menu>
    )
});

export default MainMenu;