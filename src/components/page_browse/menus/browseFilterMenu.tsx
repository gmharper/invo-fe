import { memo } from "react";

import { Menu } from "@/components/style";

const BrowseFilterMenu = memo(function BrowseFilterMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'browseFilter'} menu={menu}>
            <div className='flex flex-col w-50 h-60' >
                
            </div>
        </Menu>
    )
});

export default BrowseFilterMenu;