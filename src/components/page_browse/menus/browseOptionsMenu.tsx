import { memo } from "react";

import { Menu } from "@/components/style";

const BrowseOptionsMenu = memo(function BrowseOptionsMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'browseOptions'} menu={menu} >
            <div className='flex flex-col w-50 h-60'>

            </div>
        </Menu>
    )
});

export default BrowseOptionsMenu;